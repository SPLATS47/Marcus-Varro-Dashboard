(()=>{
const root=document.getElementById('forge62').attachShadow({mode:'open'})
root.innerHTML=`<style>
dialog{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;box-sizing:border-box;padding:0;margin:0;background:#080607;border:0;overflow:auto;overscroll-behavior:contain;color:#ecd1a3}
dialog[open]{display:flex}dialog::backdrop{background:#070608}
button{color:inherit;border:0;background:none;cursor:pointer;touch-action:manipulation}
#plate{position:relative;display:block;margin:auto;flex:none;width:min(94vw,60dvh,950px);aspect-ratio:1122/1402;padding:0;cursor:zoom-in}
.large #plate{width:max(145vw,690px);cursor:zoom-out;margin:54px auto}
#plate img,#fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#plate img{border-radius:3%;box-shadow:0 12px 32px #000b}
#fx{mix-blend-mode:screen}
#sky{position:fixed;inset:0;background:radial-gradient(ellipse at 50% 34%,#9fbdd7,#29394f 38%,#080607 75%);opacity:0}
svg{position:absolute;width:64%;left:18%;bottom:87%;opacity:0;filter:blur(1px)}
#exit{position:fixed;top:max(env(safe-area-inset-top),8px);right:10px;font-size:26px;background:#1a1412;border:1px solid #866341;width:42px;height:42px;border-radius:50%}
</style><dialog aria-label="Ernennung zum Herold"><div id="sky"></div><button id="plate" aria-label="Heroldstafel vergrößern oder verkleinern">
<svg viewBox="0 0 640 280" aria-hidden="true"><path fill="#060911" d="M5 280Q24 225 114 207L89 202L195 164L175 159L238 139L222 129L267 119L247 113L283 85L269 31L315 58L342 47L365 20L363 50L390 53L404 49L421 58L477 75L467 96L449 102L439 114L437 103L402 107L426 121L456 120L449 133L398 142L373 139L391 155L364 152L435 180L414 184L537 208L512 214Q610 234 638 280Z"/><path fill="#eda44c" d="M365 74L389 72L381 79L371 79Z"/></svg>
<img alt="Die Gefährten ehren Kodlaks letzten Wunsch und ernennen Marcus Varro zum Herold."><canvas id="vision" width="1122" height="1402" style="position:absolute;inset:0;width:100%;height:100%;border-radius:3%;pointer-events:none"></canvas><canvas id="fx" width="1122" height="1402"></canvas></button><button id="exit" aria-label="Schließen" autofocus>×</button></dialog>`
const q=x=>root.querySelector(x),d=q('dialog'),plate=q('#plate'),im=q('img'),sky=q('#sky'),wolf=q('svg'),ctx=q('canvas').getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)')
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
let state,frame,closing=false,busy=false
function glow(x,y,w,h,col,a){
 if(a<=0)return
 ctx.save();ctx.translate(x,y);ctx.scale(w,h);ctx.globalAlpha=Math.min(1,a)
 const l=ctx.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,col);l.addColorStop(1,'transparent')
 ctx.fillStyle=l;ctx.fillRect(-1,-1,2,2);ctx.restore()
}
const sparks=Array.from({length:92},(_,i)=>({x:i%2?1080-Math.random()*66:42+Math.random()*66,y:1400-Math.random()*360,t:Math.random()*3,r:240+Math.random()*700}))
const beast=new Image(),v=q('#vision').getContext('2d')
function vision(t){
 v.clearRect(0,0,1122,1402)
 if(t<2.32||t>=6.15||!beast.naturalWidth)return
 const alpha=1-smooth((t-5.05)/1.1)
 v.save();v.globalAlpha=alpha
 if(t<3.36){
  v.save();v.translate(561,701);v.rotate(.56)
  v.beginPath()
  for(let k=-1;k<=1;k++){
   const age=t-2.32-(k+1)*.065,reach=smooth(age/.32),width=10+3100*smooth((age-.24)/.64)
   if(age<=0)continue;const x=k*175,y=-1300+2600*reach
   v.moveTo(x,-1300);v.lineTo(x+width/2,-440);v.lineTo(x+width*.28,y-145);v.lineTo(x,y);v.lineTo(x-width*.28,y-145);v.lineTo(x-width/2,-440);v.closePath()
  }
  v.restore();v.clip('nonzero')
 }
 v.drawImage(beast,0,0,1122,1402)
 v.restore()
 const pulse=smooth((t-3.32)/.44)*(1-smooth((t-4.9)/.45))*(.8+.18*Math.sin(t*5))
 for(const x of [509,628]){glow(x,343,44,32,'#ff6300',pulse*.73);glow(x,343,12,10,'#ffda48',pulse)}
 for(let i=0;i<38;i++){
  const p=(t*.53+i*.177)%1
  glow(560+495*Math.sin(i*42)+48*Math.sin(6*p+i),1402-p*645,3,6,'#ff9635',pulse*Math.sin(Math.PI*p))
 }
}
function scene(t){
 const active=state==='active',cured=state==='cured'
 const cold=active?smooth((t-1.6)/1.1)*(1-smooth((t-5.6)/1.35)):cured?smooth(t/.85)*(1-smooth((t-1.6)/2.4)):0
 const eyes=active?smooth((t-2.25)/.55)*(1-smooth((t-3.05)/.3)):cured?smooth(t/.6)*(1-smooth((t-1.1)/1.3)):0
 const shade=0
 sky.style.opacity=.86*cold;wolf.style.opacity=shade
 wolf.style.transform='translateY('+((1-shade)*27)+'%)'
 plate.style.opacity=smooth(t/1.1)
 im.style.filter=cold>0?'saturate('+(1-.84*cold)+') brightness('+(1-.19*cold)+')':'none'
 ctx.clearRect(0,0,1122,1402)
 if(active)vision(t)
 else v.clearRect(0,0,1122,1402)
 const flame=(1-cold)*(1-smooth((t-(active?7.3:4.7))/1.5))*(.48+.07*Math.sin(13*t)+.06*Math.sin(21*t))
 glow(120,1330,1000,1180,'#ff630d',flame);glow(1070,1230,600,880,'#eb5012',flame*.7)
 glow(560,70,900,1440,'#72bfff',cold*.57);glow(560,95,206,191,'#cbeaff',cold*.43)
 for(const x of [227,895]){glow(x,116,43,32,'#ff6800',eyes);glow(x,116,11,7,'#ffda56',eyes)}
 for(let i=0;i<13;i++)for(const x of [61,1061])glow(x,1180-i*75,36,64,'#ff961c',.83*Math.max(0,1-Math.abs(t-.76-i*.1)/.4))
 for(const p of sparks){
 const u=(t-p.t)/2.5;if(u<=0||u>=1)continue
 const x=p.x+Math.sin(p.t*37+u*7)*24,y=p.y-u*p.r
 const a=Math.sin(u*Math.PI)*(1-cold)
 glow(x,y,7,12,'#ff6a13',a);glow(x,y,2,5,'#fff0ab',a)
 }
}
async function show(trigger){
 if(busy||d.open)return
 const demo=null
 if(!demo&&!heraldReady(s?.factions[3]))return
 state=demo||s.lycanthropy||'none'
 busy=true
 try{
 if(!im.src)im.src='../assets/documents/factions/gefaehrten.png'
 if(state==='active'&&!reduced.matches){
  if(!beast.src)beast.src='../assets/documents/factions/bestienblut.png'
  await beast.decode()
 }
 await im.decode()
 if(!trigger.isConnected||(!demo&&!heraldReady(s?.factions[3])))return
 closing=false;d.classList.remove('large');d.style.opacity=1;d.showModal();document.body.classList.add('reading41');d.scrollTo(0,0)
 const start=performance.now()
 function tick(now){const t=reduced.matches?10:(now-start)/1000;scene(t);if(t<(state==="active"?8.9:6.25))frame=requestAnimationFrame(tick)}
 tick(start)
 }catch{alert('Die Heroldstafel konnte nicht geladen werden.')}finally{busy=false}
}
function close(){
 if(closing)return
 closing=true;cancelAnimationFrame(frame)
 if(reduced.matches||!plate.animate){d.close();return}
 const a=plate.animate([{filter:'brightness(1)'},{filter:'brightness(.52) sepia(.7)',offset:.52},{filter:'brightness(0)'}],{duration:880,easing:'ease-in'})
 sky.style.opacity=0
 a.onfinish=()=>d.close()
}
document.addEventListener('click',e=>{const el=e.target.closest('.herald62');if(el)show(el)})
d.oncancel=e=>{e.preventDefault();close()};q('#exit').onclick=close
d.onclick=e=>{if(e.target===sky||e.target===d)close()}
d.onclose=()=>{document.body.classList.remove('reading41');cancelAnimationFrame(frame)}
plate.onclick=()=>{if(!closing){d.classList.toggle('large');d.scrollTo((d.scrollWidth-d.clientWidth)/2,0)}}
})()
