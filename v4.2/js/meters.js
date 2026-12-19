let meterMotion=!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches,meterShine=true;
const meterValues=new Map(),meterPending=new Map();

function skillTrack(i,p){
 return `<div class="track" data-meter="skill${i}" data-p="${p}" role="progressbar" aria-label="${names[i]}" aria-valuenow="${p}"><i style="transform:scaleX(${p/100})"></i><em></em></div>`
}

function rememberMeters(){
 function track(key,v){
  const old=meterValues.get(key);
  if(v<100)meterPending.delete(key);
  else if(old<100&&meterMotion&&meterShine)meterPending.set(key,old);
  meterValues.set(key,v)
 }
 s.skills.forEach((v,i)=>v!=null&&track('skill'+i,v));

}
function runMeters(section){
 if(!section.open)return;
 section.querySelectorAll('[data-meter]').forEach(el=>{
  const key=el.dataset.meter,old=meterPending.get(key);
  paintMeter(el,Number(el.dataset.p),old??0,old===undefined);
  meterPending.delete(key);if(key.startsWith('skill')&&legendPending.delete(+key.slice(5)))celebrateLegend(+key.slice(5))
 })
}
function paintMeter(el,p,old,reopen=false,drag=false){
 const ink=el.querySelector('i'),ray=el.querySelector('em')
 const frame=x=>({transform:'scaleX('+x/100+')'})
 const duration=drag?140:reopen?1100:680
 el.classList.toggle('full',p===100)
 for(const target of [ink,ray])(target.getAnimations?.()||[]).forEach(a=>a.cancel())
 Object.assign(ink.style,frame(p))
 if(!meterMotion||!ink.animate)return
 ink.animate([frame(reopen?0:old),frame(p)],{duration,easing:'cubic-bezier(.22,.7,.27,1)'})
 if(!reopen&&meterShine&&p===100&&old<100){
 const step=v=>({transform:'translateX('+v+'%)'})
 ray.animate([{...step(-100),opacity:0},{opacity:1,offset:.22},{opacity:1,offset:.78},{...step(100),opacity:0}],{duration:900,delay:duration})
 }
}
