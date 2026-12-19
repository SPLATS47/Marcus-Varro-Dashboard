(()=>{
const root=document.querySelector('#pact60').attachShadow({mode:'open'})
root.innerHTML=`<style>
dialog{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;box-sizing:border-box;padding:52px 0;margin:0;background:transparent;border:0;color:#e3cff9;overflow:auto;overscroll-behavior:contain}
dialog[open]{display:flex}
dialog::backdrop{background:#040209eb;backdrop-filter:blur(5px)}
button{cursor:pointer;background:none;color:inherit;padding:0;border:none}
#page{display:block;position:relative;margin:auto;flex:none;width:min(92vw,calc(79dvh - 84px),1122px);aspect-ratio:1122/1402;cursor:zoom-in}
.large #page{width:max(145vw,690px);cursor:zoom-out}
img,canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
canvas{mix-blend-mode:screen}
#gem{position:absolute;top:91.9%;left:50%;width:14%;aspect-ratio:1;transform:translate(-50%,-50%);background:radial-gradient(#ffeaff 0%,#bb56ff96 16%,#9f36ff33 43%,transparent 68%);mix-blend-mode:screen;opacity:0}
.awake #gem{animation:pulse 3.6s ease-in-out infinite}
@keyframes pulse{0%,100%{opacity:.18}50%{opacity:.92}}
#exit{position:fixed;right:10px;top:6px;border-radius:50%;width:42px;height:42px;background:#1a1025;border:1px solid #9777ac;font-size:26px}
@media(prefers-reduced-motion:reduce){.awake #gem{animation:none}}
</style><dialog aria-label="Seelenpakt mit Nocturnal"><button id="page" aria-label="Seelenpakt vergrößern oder verkleinern"><img alt="Marcus Varro legt vor Nocturnal den Eid der Nachtigallen ab. Nach seinem Tod übernimmt sein Schatten die Wacht am Zwielichtgrab."><canvas width="560" height="700"></canvas><span id="gem"></span></button><button id="exit" aria-label="Schließen" autofocus>×</button></dialog>`
const q=x=>root.querySelector(x),d=q('dialog'),page=q('#page'),img=q('img'),canvas=q('canvas'),ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let time=0,dir=1,frame=0,last=0,mist,busy=false
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
function smoke(){
 const c=document.createElement('canvas');c.width=c.height=192
 const g=c.getContext('2d'),data=g.createImageData(192,192),a=data.data
 const noise=Float32Array.from({length:65536},()=>Math.random())
 function n(x,y){
  let i=Math.floor(x)+256*Math.floor(y),u=ease(x%1),v=ease(y%1)
  return (noise[i]*(1-u)+noise[i+1]*u)*(1-v)+(noise[i+256]*(1-u)+noise[i+257]*u)*v
 }
 for(let y=0;y<192;y++)for(let x=0;x<192;x++){
  const i=4*(192*y+x),r=Math.hypot(x-96,y-96)/96
  let f=0,u=x/39+1.6*n(x/63,y/63),v=y/36+1.4*n(x/48,y/48)
  for(let k=0;k<6;k++)f+=n(u*2**k,v*2**k)*.53**k
  a[i]=146+45*f;a[i+1]=65+56*f;a[i+2]=255;a[i+3]=255*ease(1-r)*clamp((f-.52)*1.25)
 }
 g.putImageData(data,0,0);return c
}
function draw(t){
 ctx.clearRect(0,0,560,700)
 const reveal=ease((t-.085)/.52)
 img.style.opacity=ease((t-.08)/.25)
 img.style.clipPath=t>=.605?'none':'inset(0 0 '+(100-100*reveal)+'% 0)'
 const haze=ease(t/.18)*(1-ease((t-.48)/.48))
 if(haze>0){
  mist??=smoke()
  for(let i=0;i<14;i++){
   const k=i%7,sign=i<7?-1:1
   ctx.save();ctx.globalAlpha=haze*.64
   ctx.translate(280+sign*(345-235*ease(t/.36)+96*Math.sin(i*2+t*5)),98+k*75+55*Math.cos(i+t*6))
   ctx.rotate(sign*(t*2.7+i));ctx.drawImage(mist,-215,-135,430,270);ctx.restore()
  }
 }
 ctx.globalAlpha=1
}
function tick(now){
 time=clamp(time+dir*Math.min(65,now-last)/(dir>0?3200:1750));last=now
 if(reduce.matches)time=dir>0?1:0
 draw(time)
 if(dir<0&&time===0){d.close();return}
 if(dir>0&&time===1){canvas.hidden=true;page.classList.add('awake');return}
 frame=requestAnimationFrame(tick)
}
function run(direction){
 cancelAnimationFrame(frame);dir=direction;last=performance.now();canvas.hidden=false;page.classList.remove('awake');frame=requestAnimationFrame(tick)
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('.night60')
 if(!b||busy||d.open||!nightReady(s?.factions[1]))return
 busy=true
 try{
 if(!img.src)img.src='../assets/documents/factions/nachtigallen.png'
 await img.decode()
 if(!b.isConnected||!nightReady(s?.factions[1]))return
 time=reduce.matches?1:0;draw(time);d.showModal();document.body.classList.add('reading41');run(1)
 }catch{alert('Der Seelenpakt konnte nicht geladen werden. Bitte erneut versuchen.')}finally{busy=false}
})
function close(){if(dir<0)return;d.classList.remove('large');d.scrollTo(0,0);run(-1)}
q('#exit').onclick=close;d.oncancel=e=>{e.preventDefault();close()};d.onclick=e=>{if(e.target===d)close()}
d.onclose=()=>{cancelAnimationFrame(frame);document.body.classList.remove('reading41')}
page.onclick=()=>{if(dir>0){d.classList.toggle('large');d.scrollTo((d.scrollWidth-d.clientWidth)/2,0)}}
})()
