const factionImages=["../assets/crests/factions/guild.webp?v=129244fb", "../assets/crests/factions/nightingales.webp?v=f2ce55b7", "../assets/crests/factions/brotherhood.webp?v=fe375eef", "../assets/crests/factions/companions.webp?v=b7cc54df", "../assets/crests/factions/academy.webp?v=9547e61f", "../assets/crests/factions/legion.webp?v=7ecd9adc", "../assets/crests/factions/stormcloaks.webp?v=62d45ead", "../assets/crests/factions/dawnguard.webp?v=21dc8fac", "../assets/crests/factions/volkihar.webp?v=e419118e", "../assets/crests/factions/bards.webp?v=a7674b24"];
const holdImages=["../assets/crests/holds/weisslauf.webp?v=cl047", "../assets/crests/holds/haafingar.webp?v=cl048", "../assets/crests/holds/ostmarsch.webp?v=cl049", "../assets/crests/holds/rift.webp?v=cl050", "../assets/crests/holds/reach.webp?v=cl051", "../assets/crests/holds/falkenring.webp?v=cl052", "../assets/crests/holds/hjaalmarsch.webp?v=cl053", "../assets/crests/holds/pale.webp?v=cl054", "../assets/crests/holds/winterfeste.webp?v=cl055"];
function guildReady(item){return canIssueDocument(item,'Gildenmeister')}
function nightReady(item){return canIssueDocument(item,'Nachtigall')}
function listenerReady(item){return canIssueDocument(item,'Zuhörer')}
function heraldReady(item){return canIssueDocument(item,'Herold')}
function mageReady(item){return canIssueDocument(item,'Erzmagier')}
function legateReady(item){return canIssueDocument(item,'Legat')}
function stormReady(item){return canIssueDocument(item,'Sturmklinge')}
function bardDocumentAvailable(item){return canIssueDocument(item)}
function vampirePactState(data){
 const item=data?.factions?.[8]
 if(!item||item.state===3||item.state===4||item.documentIssued===false)return ''
 if(item.documentIssued!==true&&item.state!==2&&!['Vampirfürst','Vampirfürstin'].includes(item.rank))return ''
 if(data.vampirism==='cured')return 'cured'
 return data.vampirism==='active'||data.vampirism==='lord'||(!data.vampirism&&item.rank==='Vampirfürst')?'active':''
}
function dawnReady(item){return canIssueDocument(item)}
function badges(group,labels){
  if(group==='holds')return '<div class="cards crestGrid holdOnly '+(crestMotion?'crestMotion':'')+'">'+labels.map((label,i)=>{
   const state=s.holds[i].state,tip=label+' · '+(state===2?'Thane':states[state]);
   const ready=thaneDocument(s.holds[i],i)
   const emblem=shield('holds',i,state,holdImages[i])
   const action=ready?`<button type="button" class="thaneSeal" data-scroll41="${i}" aria-haspopup="dialog" aria-label="Ernennungsurkunde von ${label} öffnen">${emblem}</button>`:emblem
   return `<div class="badgeCard" title="${tip}">${action}<span class="holdName">${label}</span>${state===2?'<small class="holdTitle">Thane</small>':''}</div>`
  }).join('')+'</div>';
  const images=factionImages;
  return crestGrid(labels.map((label,i)=>{
    const item=s[group][i],status=factionStates[item.state]
    const icon=shield(group,i,item.state,images[i])
    const crest=item.state===3?'<span class="locked72">'+icon+lock72+'</span>':item.state===4?icon:i===9&&group==='factions'&&bardDocumentAvailable(item)?'<button type="button" class="bard68" aria-label="Aufnahmeurkunde öffnen" aria-haspopup="dialog">'+icon+'</button>':i===8&&group==='factions'&&vampirePactState(s)?'<button type="button" class="pact67" aria-label="Blutpakt öffnen" aria-haspopup="dialog">'+icon+'</button>':i===7&&group==='factions'&&dawnReady(item)?'<button type="button" class="dawn66" aria-label="Jagdauftrag öffnen" aria-haspopup="dialog">'+icon+'</button>':i===6&&group==='factions'&&stormReady(item)?'<button type="button" class="storm65" aria-label="Ulfrics Feldbrief öffnen" aria-haspopup="dialog">'+icon+'</button>':i===5&&group==='factions'&&legateReady(item)?'<button type="button" class="leg64" aria-label="Legatenpatent öffnen" aria-haspopup="dialog">'+icon+'</button>':i===4&&group==='factions'&&mageReady(item)?'<button type="button" class="mage63" aria-label="Ernennung zum Erzmagier öffnen" aria-haspopup="dialog">'+icon+'</button>':i===3&&group==='factions'&&heraldReady(item)?'<button type="button" class="herald62" aria-label="Ernennung zum Herold öffnen" aria-haspopup="dialog">'+icon+'</button>':i===2&&group==='factions'&&listenerReady(item)?'<button type="button" class="listener61" aria-label="Ernennung zum Zuhörer öffnen" aria-haspopup="dialog">'+icon+'</button>':i===1&&group==='factions'&&nightReady(item)?'<button type="button" class="night60" aria-label="Seelenpakt mit Nocturnal öffnen" aria-haspopup="dialog">'+icon+'</button>':i===0&&group==='factions'&&guildReady(item)?'<button type="button" class="guild59" aria-label="Gildenbeschluss der Diebesgilde öffnen" aria-haspopup="dialog">'+icon+'</button>':icon
    return '<div class="badgeCard f72 f72-'+item.state+'" title="'+status+'">'+crest+'<span>'+label+'</span>'+(item.rank&&item.state!==3?'<small class="rank72">'+escapeText(item.rank)+'</small>':'')+'<small class="status72">'+status+'</small></div>';
  }).join(''));
}
