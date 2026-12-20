let previousSave=null, comparison=null
const storageKey='MarcusVarro.v4.3.preview.lastTwo'+(globalThis.name==='dashboardTest'?'.test':'')
function statusDetails(v){
 const out={}
 for(const group of ['holds','estates','factions']){
  if(!Array.isArray(v[group]))continue
  out[group]=v[group].map(item=>item&&JSON.stringify(Object.entries(item).filter(([k])=>!['state','rank','stage','revenue','profit','amortization','totalIncome','productionDays'].includes(k)).sort(([a],[b])=>a.localeCompare(b))))
 }
 return out
}
function snapshot(v){
 const {level,perks,safe,cash,year,month,day,time,skills,attributes}=v
 const date=serial(year,month,day),wealth=totalWealth(v)
 const books=v.estates?.map(x=>calculatePropertyIncome(x,date,time))
 return {level,perks,safe,cash,year,month,day,time,skills,attributes,date,wealth,
  age:year-173-Number(month<11||day<14),daily:books?.reduce((n,b)=>n+b.daily,0),books,
  stages:v.estates?.map(x=>x.stage),leg:v.legendaryHistory?.map(h=>h.length),
  factions:v.factions?.map(x=>[x.state,x.rank]),holds:v.holds?.map(x=>x.state),
  family:v.children&&[null,v.spouse,...v.children].map(c=>c&&[c.name||'',c.date]),
  homeIDs:Array.isArray(v.homes)?v.homes.filter(h=>h?.owned!==false).map(h=>h.id):[],peak:v.wealthPeak,statusDetails:statusDetails(v),vampirism:v.vampirism||(v.factions?.[8]?.rank==='Vampirfürst'?'active':'none'),lycanthropy:v.lycanthropy||'none'}
}
function compareSavegames(v){
 const now=snapshot(v)
 let before=null
 if(v.previous){
   const p=v.previous
   requireValue([p.year,p.month,p.day,p.level,p.safe,p.cash,p.perks].every(Number.isSafeInteger)
      && typeof p.time==='string' && Array.isArray(p.skills) && Array.isArray(p.attributes),
      'Vergleichsspielstand unvollständig.')
   before=snapshot(p)
   requireValue(before.date<=now.date,'Vergleichsdatum liegt in der Zukunft.')
 }else{
   try{comparison=JSON.parse(localStorage.getItem(storageKey))||comparison}catch{}
   const last=comparison?.now
   before=JSON.stringify(last)===JSON.stringify(now)?comparison.before:last
   if(before&&(before.date>now.date||before.date===now.date&&before.time>now.time))before=null
 }
 previousSave=before||null
 comparison={now,before:previousSave}
}

function changeLabel(str,kind='note'){return '<span class="change43 '+kind+'">'+escapeText(str)+'</span>'}
function formatChange(value,old,unit='',places=0,reverse=false){
 if(!Number.isFinite(value)||!Number.isFinite(old))return ''
 const d=Number(((value-old)*(reverse?-1:1)).toFixed(places))
 return d?changeLabel((d>0?'+':'−')+f(Math.abs(d))+unit,d>0?'up':'down'):''
}
function updateHeaderChanges(w,daily){
 const p=previousSave
 const parts={level:s.level,perks:s.perks,wealth:w,daily}
 const labels={level:'lvl',perks:'pts',wealth:'money',daily:'daily'}
 const set=(key,html)=>{
  const el=id(key)
  el.parentElement?.querySelector('.change43')?.remove()
  if(html)el.insertAdjacentHTML('afterend',html)
 }
 for(const k in parts)set(labels[k],formatChange(parts[k],p?.[k],['daily','wealth'].includes(k)?' S':''))
 s.attributes.forEach((v,i)=>set('attr33'+i,formatChange(v,p?.attributes?.[i])))
 const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3))
 const n=p?(today()-p.date)*1440+minutes(s.time)-minutes(p.time):0,a=Math.abs(n)
 set('currentDate',n?changeLabel((n>0?'+':'−')+[Math.floor(a/1440)+' T',Math.floor(a%1440/60)+' Std',a%60+' Min'].filter(x=>!x.startsWith('0 ')).join(' '),n>0?'up':'down'):'')
}
