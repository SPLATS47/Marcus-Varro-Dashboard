const totalWealth=({safe,cash})=>safe+cash;
const today=()=>comparison.now.date;

function calculatePropertyIncome(item,date,time){
  const elapsed=item.start?date-dateNumber(item.start)-(time<(item.startTime||'00:00')?1:0):-1;
  const active=elapsed>=0;
  const days=Math.max(0,elapsed);
  const daily=active?item.income:0;
  const revenue=days*daily;
  return {cost:item.cost,left:Math.max(0,item.cost-revenue),pct:item.cost?Math.min(100,Math.floor(revenue/item.cost*1000)/10):0,days,daily,revenue,profit:Math.max(0,revenue-item.cost)};
}
let incomeRise=false
function finance(w,books){
 const daily=comparison.now.daily
 const pct=(n,total)=>total?100*n/total:0
 const fmt=n=>n.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' %'
 const sum=(n,old)=>`<span class="amt43"><span data-amount="${n}">${gold(n)}</span>${formatChange(n,old,' S')}</span>`
 const p=previousSave,share=n=>Number(n.toFixed(2))
 const ratio=k=>p?formatChange(share(pct(s[k],w)),share(pct(p[k],p.wealth)),' %',2):'' 
 const bar=(n,total,i)=>`<div class="distribution" role="img" aria-label="Anteil ${fmt(pct(n,total))}"><div style="width:${pct(n,total)}%;animation-delay:${i*110}ms"></div></div>`
 return `<div class="fin32"><div class="finHeading">Vermögen${sum(w,p?.wealth)}</div>
 <div class="balances">Tresor<small>${fmt(pct(s.safe,w))}${ratio('safe')}</small>${sum(s.safe,p?.safe)}
 Bargeld<small>${fmt(pct(s.cash,w))}${ratio('cash')}</small>${sum(s.cash,p?.cash)}</div>
 ${bar(s.safe,w,0)}
 <div class="finHeading passive">Passives Einkommen pro Tag${sum(daily,p?.daily)}</div>
 ${books.map(({daily:n},i)=>`<div class="source32 ${n?'':'inactive'}"><img width="27" height="27" src="${estateImages[i]}" alt="">${properties[i]}${sum(n,p?.books?.[i]?.daily)}${bar(n,daily,i+1)}</div>`).join('')}</div>`
}
function financeProgress(ms){return 1-(1-Math.min(1,Math.max(0,ms/850)))**3}
function openFinance(){
 const section=id('section2')
 if(!section.open)return
 const rise=incomeRise;incomeRise=false
 if(!overviewMotion||typeof requestAnimationFrame!=='function')return
 const values=Array.from(section.querySelectorAll('[data-amount]'))
 if(rise)section.querySelector('.passive span').animate?.([{backgroundColor:'#62a47b00'},{backgroundColor:'#62a47b66',color:'#dcffe1',offset:.35},{backgroundColor:'#62a47b00'}],{duration:1350})
 const start=performance.now()
 function tick(t){
  if(!section.open||!section.isConnected||section.count32!==tick)return
  const p=financeProgress(t-start)
  for(const el of values)el.textContent=gold(Math.round(Number(el.dataset.amount)*p))
  if(p<1)requestAnimationFrame(tick)
 }
 section.count32=tick;tick(start)
}
const medalArt=["../assets/medals/septim-millionaire.webp", "../assets/medals/my-era.webp", "../assets/medals/all-time.webp"];
const medalTargets=[['Septim-Millionär',1000000],['Meine Ära',800001],['All-Time',5000001]];
const pendingMedals=new Set();
const medalOptions={light:'Lichtreflex',aura:'Goldschimmer',ruby:'Rubine',particles:'Goldpartikel',spin:'Drehung',bars:'Balken'};
const medalPrefs=Object.fromEntries(Object.keys(medalOptions).map(k=>[k,!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches]));

function spin(face){if(medalPrefs.spin)face.animate([{transform:'rotateY(0)'},{transform:'rotateY(360deg)'}],{duration:1100,easing:'ease-in-out'})}
function burst(el){if(!medalPrefs.particles)return;
for(let i=0;i<20;i++){let p=document.createElement('span');p.className='dust';p.style.left=10+Math.random()*80+'%';p.style.top=20+Math.random()*70+'%';el.append(p);let x=Math.random()*80-40;p.animate([{opacity:0},{opacity:1,offset:.24},{opacity:0,transform:'translate('+x+'px,-80px)'}],{duration:1100+Math.random()*600,delay:Math.random()*300,fill:'both'}).onfinish=()=>p.remove()}}

function showAwards(){
 if(!id('section3').open)return;
 for(const i of pendingMedals){
  const btn=id('award'+i);
  if(!btn?.querySelector)continue;
  pendingMedals.delete(i);
  if(!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
   btn.querySelector('.face').animate([{filter:'grayscale(1) brightness(.53)'},{filter:'grayscale(0) brightness(1)'}],{duration:1100});
  burst(btn);
 }
}
function goals(w){
 const cards=medalTargets.map(([name,t],i)=>{
 const won=s.wealthPeak>=t,pct=w>=t?100:Math.min(99.99,Math.round(w/t*10000)/100);
 return `<article class="${won?'won':''}"><button type="button" class="coin" id="award${i}" aria-label="${name} drehen" onclick="spin(this.firstElementChild)"><span class="face"><img alt="" src="${medalArt[i]}"><span class="shine"></span></span></button><div>${row(name,f(pct)+' %'+formatChange(pct,previousSave?Math.min(previousSave.wealth>=t?100:99.99,Math.round(previousSave.wealth/t*10000)/100):null,' %',2))}<i><em style="width:${pct}%"></em></i><small>${(won?'Verdient':'Gesperrt')+(previousSave?.peak!=null&&won!==(previousSave.peak>=t)?changeLabel(won?'Neu':'Gesperrt'):'')} · Ziel ${gold(t)}</small>${row('Fehlbetrag',gold(Math.max(0,t-w)))}</div></article>`
 }).join('');

 return `<div id="awardList" class="medals ${Object.keys(medalPrefs).filter(k=>medalPrefs[k]).join(' ')}">${cards}</div>`+
    '<details id="rankings"><summary>Ranglisten</summary>'+['Meine Ära','All-Time'].map((name,i)=>
    `<div class="cap38"><b>${name}</b><button onclick="centerRanking(${i})">Platz ${rankPosition(i,w)}${previousSave?formatChange(rankPosition(i,w),rankPosition(i,previousSave.wealth),'',0,true):''} · Marcus Varro</button></div><div class="list38" id="list38${i}" tabindex="0" aria-label="${name}">`+
    ranks(i,w).map(x=>`<div class="r38 ${x.n==='Marcus Varro'?'own38':''}"><span>${x.r}</span><span>${escapeText(x.n)}</span><span>${gold(x.v)}${x.n==='Marcus Varro'?formatChange(w,previousSave?.wealth,' S'):''}</span></div>`).join('')+'</div>').join('')+'</details>';

}
