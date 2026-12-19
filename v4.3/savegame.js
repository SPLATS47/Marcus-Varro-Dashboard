function requireValue(ok, message='Ungültige Spielstandsdaten'){
  if(!ok) throw Error(message);
}
function numberCheck(value,max=1e12,min=0){
  requireValue(Number.isSafeInteger(value)&&value>=min&&value<=max,'Zahlenbereich prüfen.');
}
function dateNumber(value){
  const parts = /^(\d{1,2})\.(\d{1,2})\.(\d{1,4})$/.exec(value);
  requireValue(parts,'Datum als TT.MM.JJJ eingeben.');
  const [,day,month,year]=parts.map(Number);
  requireValue(day>=1 && day<=[31,28,31,30,31,30,31,31,30,31,30,31][month-1],'Ungültiges Ingame-Datum.');
  return serial(year,month-1,day);
}
const factionStates=['Nicht begonnen','Aktiv','Abgeschlossen','Dauerhaft ausgeschlossen','Vorübergehend nicht verfügbar']
function resolveFactionChoices(v){
 for(const [a,b] of [[5,6],[7,8]]){
 const sides=[a,b].filter(i=>v.factions[i].choiceFinal===true)
 requireValue(sides.length<2,'Widersprüchliche Fraktionswahl.')
 if(sides.length){
 const winner=sides[0],other=winner===a?b:a
 requireValue([1,2].includes(v.factions[winner].state),'Endgültige Wahl benötigt eine aktive oder abgeschlossene Fraktion.')
 v.factions[other].state=3
 }
 }
 return v
}
const lock72='<svg aria-hidden="true" class="lock72" viewBox="0 0 28 30" fill="#571d24" stroke="#f1aba0" stroke-width="1.7"><path d="M7 14V9a7 7 0 0 1 14 0v5" fill="none" stroke-width="3"/><rect x="3" y="12" width="22" height="16" rx="3"/><path d="M14 18v5" stroke-linecap="round" stroke-width="3"/></svg>'
const thaneDocuments=[['weisslauf'],['haafingar'],['ostmarsch-ulfric','ostmarsch-brunwulf'],['rift-laila','rift-maven'],['reach-igmund','reach-thongvor'],['falkenring-siddgeir','falkenring-dengeir'],['hjaalmarsch-idgrod','hjaalmarsch-sorli'],['pale-skald','pale-brina'],['winterfeste-korir','winterfeste-kraldar']]
function thaneDocument(item,i){
 if(!item||item.state===3||item.documentIssued===false||!(item.state===2||item.documentIssued===true))return ''
 const options=thaneDocuments[i]
 return options?.[item.variant??0]||''
}
function propertyDocumentAvailable(x){return !!x&&x.documentIssued!==false&&(x.stage===2||x.documentIssued===true)}
function canIssueDocument(x,rank){
 return !!x&&x.state!==3&&x.state!==4&&x.documentIssued!==false&&(x.documentIssued===true||(x.state===2&&(!rank||x.rank.trim()===rank)))
}
function validateSave(data){
  requireValue(data && typeof data==='object' && !Array.isArray(data) && data.version===4,
    'Bitte einen vollständigen V4-Spielstand laden.');
  const v=normalizeSave(data);
  for(const key of ['safe','cash','perks']) numberCheck(v[key]);
  numberCheck(v.level,10000,1);
  numberCheck(v.month,11);
  numberCheck(v.day,31,1);
  numberCheck(v.year,9999);
  dateNumber(v.day+'.'+(v.month+1)+'.'+v.year);
  requireValue(typeof v.time==='string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v.time),'Uhrzeit prüfen.');
  for(const [key,count] of Object.entries({attributes:3,skills:18,estates:3,factions:10,holds:9,children:6})){
    requireValue(Array.isArray(v[key]) && v[key].length===count, 'Unvollständiger V4-Spielstand: '+key+'.');
  }
  if(v.legendaryHistory===undefined)v.legendaryHistory=names.map(()=>[])
  requireValue(Array.isArray(v.legendaryHistory)&&v.legendaryHistory.length===names.length)
  for(const history of v.legendaryHistory){
   requireValue(Array.isArray(history))
   history.forEach((entry,k)=>{requireValue(entry?.rank===k+1);numberCheck(entry.refundedPerks)})
  }
  v.skills.forEach((x,i)=>{if(v.partialSkills&&i>=10&&x===null)return;requireValue(Number.isInteger(x)&&x>=0&&x<=100,'Fertigkeit prüfen: '+names[i])});
  v.attributes.forEach(x=>numberCheck(x,100000));
  for(const item of v.estates){
    numberCheck(item.stage,2);

    requireValue(!item.total||item.done<=item.total,'Ausbauzahl prüfen.');
    requireValue(typeof item.start==='string');
    if(item.start) dateNumber(item.start);
    if(item.startTime!=null&&item.startTime!=='')requireValue(typeof item.startTime==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(item.startTime),'Produktionsbeginn prüfen.');
  }
  for(const item of v.holds) numberCheck(item.state,3);
  for(const item of v.factions) numberCheck(item.state,4);
  for(const x of [...v.estates,...v.holds,...v.factions])requireValue(x.documentIssued==null||typeof x.documentIssued==='boolean','Dokumentenstatus prüfen.')
  v.holds.forEach((x,i)=>numberCheck(x.variant??0,thaneDocuments[i].length-1))
  requireValue(['none','active','cured','lord'].includes(v.vampirism??'none')&&['none','active','cured'].includes(v.lycanthropy??'none'),'Verwandlungsstatus prüfen.')
  v.homes??=[];
  requireValue(Array.isArray(v.homes),'Hausliste prüfen.');
  const houseIDs=new Set();
  let totalCost=0;
  for(const h of v.homes){
    requireValue([h?.id,h?.name,h?.location].every(x=>typeof x==='string'&&x.trim().length>0)&&!houseIDs.has(h.id),'Hausangaben prüfen.');
    houseIDs.add(h.id);
    requireValue(h.documentIssued===undefined||typeof h.documentIssued==='boolean','Ausstellung prüfen.');numberCheck(h.hold,9);numberCheck(h.cost);
    totalCost+=h.cost;requireValue(Number.isSafeInteger(totalCost));
  }
  resolveFactionChoices(v);
  for(const item of v.factions) requireValue(typeof item.rank==='string');
  requireValue(v.marcus && v.spouse && typeof v.spouse.date==='string', 'Familienangaben fehlen.');
  const asOf=serial(v.year,v.month,v.day);
  requireValue(dateNumber(v.spouse.date)<=asOf,'Hochzeitstag liegt in der Zukunft.');
  for(const person of [v.marcus,v.spouse,...v.children]){
    if(person.portrait)requireValue(person.image===portraitPath(person.portrait));else requireValue(typeof person.image==='string' && (!person.image || /^data:image\/webp;base64,[a-zA-Z0-9+/=]+$/.test(person.image)));
  }
  for(const child of v.children){
    requireValue(typeof child.name==='string'&&typeof child.date==='string');
    if(child.date)requireValue(dateNumber(child.date)<=asOf,'Adoptionsdatum liegt in der Zukunft.');
  }
  delete v.roadmap;
  requireValue(v.wealthPeak===undefined||(Number.isSafeInteger(v.wealthPeak)&&v.wealthPeak>=0));
  v.wealthPeak=Math.max(v.wealthPeak??0,totalWealth(v));
  return v;
}
function applySave(data){
  const next=validateSave(data), first=!s;
  if(s){
    pendingMedals.clear();legendPending.clear();newChildren.clear();crestQueue.clear();
    for(let i=0;i<2;i++){
     const delta=rankPosition(i,comparison.now.wealth)-rankPosition(i,totalWealth(next))
     movements[i]=delta>0?'#285837':delta<0?'#772c30':''
    }
    medalTargets.forEach(([,t],i)=>{if(s.wealthPeak<t&&next.wealthPeak>=t)pendingMedals.add(i)});
    if(crestMotion)for(const group of Object.keys(crestGroups)){
     next[group].forEach((item,i)=>{
      const old=s[group][i];
      if((old.stage??old.state)!==(item.stage??item.state))crestQueue.add('shield-'+group+'-'+i);
     });
    }
    next.children.forEach((c,i)=>{
      if(!c.name.trim())newChildren.delete(i);
      else if(!s.children[i].name.trim()&&familyEffects)newChildren.add(i)
    });
    next.legendaryHistory.forEach((h,i)=>{if(h.length>s.legendaryHistory[i].length)legendPending.add(i)});
  }
  compareSavegames(next);s=next;
  render();
  try{localStorage.setItem(storageKey,JSON.stringify(comparison))}catch{}
  if(first){
    document.querySelectorAll('[data-save-only]').forEach(node=>{node.hidden=false});
    id('dashboardTitle').focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  const notes=saveWarnings(comparison.now,previousSave)
  id('status').textContent=notes.length?'Spielstand geladen. Bitte prüfen: '+notes.join(' · '):''
}

let loadSequence=0;
async function importSave(input){
  if(!input.files[0])return;
  const ticket=++loadSequence;
  try{
    const file=input.files[0];
    if(!file)return;
    const data=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
    if(ticket===loadSequence)applySave(data);
  }catch(error){if(ticket===loadSequence)id('status').textContent=(error instanceof SyntaxError?'Ungültige JSON-Datei.':'Import fehlgeschlagen · '+error.message)+(s?' Bisheriger Spielstand bleibt geöffnet.':'')}
  finally{if(ticket===loadSequence)input.value=''}
}
