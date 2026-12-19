(()=>{
const root=document.getElementById('mageHost63').attachShadow({mode:'open'})
root.innerHTML=`<style>
body{margin:0;background:radial-gradient(ellipse at 50% 40%,#132c4e,#040711 72%);color:#e1eaff;text-align:center;min-height:100svh;display:grid;place-items:center;font:15px system-ui}
button{color:inherit;cursor:pointer;background:none;border:0;touch-action:manipulation}
small{letter-spacing:.21em;color:#dcba7b}#start{display:block;font:clamp(23px,6vw,36px) Georgia;margin:auto;padding:20px 0}#start img{display:block;width:135px;margin:0 auto 24px;filter:drop-shadow(0 0 22px #168cff66)}p{margin:0;color:#a6bad2}
dialog{background:#020611;color:#dbeaff;width:100vw;height:100dvh;max-height:none;max-width:none;padding:0;border:none;overflow:auto}dialog[open]{display:flex}dialog::backdrop{background:#020611}
#sheet{flex:none;display:block;position:relative;width:min(94vw,calc(79dvh - 82px),1122px);aspect-ratio:1122/1402;margin:auto;padding:0;cursor:zoom-in}
#sheet img,canvas{position:absolute;inset:0;width:100%;height:100%}#sheet img{opacity:0}
.zoom #sheet{width:max(145vw,690px);margin:56px auto;cursor:zoom-out}
#close{position:fixed;right:10px;top:8px;font-size:26px;background:#0b1528;border:1px solid #6b8ebd;border-radius:50%;width:43px;height:43px}
</style><dialog aria-label="Ernennung zum Erzmagier"><button id="sheet" aria-label="Urkunde vergrößern oder verkleinern"><img alt="Tolfdir überträgt Marcus Varro das Amt des Erzmagiers."><canvas width="898" height="1122"></canvas></button><button id="close" aria-label="Schließen" autofocus>×</button></dialog>
`

const q=x=>root.querySelector(x),d=q('dialog'),sheet=q('#sheet'),img=q('#sheet img'),c=q('canvas').getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)')

const smooth=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)},tau=2*Math.PI
let phase=0,frame,last,dir,busy=false
const motes=Array.from({length:850},()=>{let x=Math.random()*896-448,y=Math.random()*1120-560;return{x,y,r:Math.hypot(x,y),a:Math.atan2(y,x),n:Math.random(),k:Math.random()}})
function glow(x,y,r,a){
 if(a<=0)return
 c.save();c.globalAlpha=Math.min(1,a);const l=c.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,'#cef7ff');l.addColorStop(.21,'#2ba6ff');l.addColorStop(1,'#0645ff00');c.fillStyle=l;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
}
function orbit(t){
 c.save();c.scale(t,t);c.rotate(t*1.1);c.lineWidth=1.6;c.strokeStyle='#8cdbff';c.shadowBlur=10;c.shadowColor='#287aff'
 for(const r of [385,372,310,299,148]){c.beginPath();c.arc(0,0,r,0,tau);c.stroke()}
 for(let j=0;j<3;j++){c.rotate(tau/12);c.strokeRect(-210,-210,420,420)}
 c.rotate(-t*2.7);c.font='30px Georgia';c.fillStyle='#ddf7ff';c.textAlign='center'
 for(let i=0;i<32;i++){c.rotate(tau/32);c.fillText('✧☽⊕♆☿♢✴☉'[i%8],0,-330)}
 c.restore()
}
function render(t){
 c.clearRect(0,0,898,1122);c.save();c.translate(449,561)
 const p=phase,appear=smooth((p-.27)/.64),ring=smooth(p/.2)*(1-smooth((p-.31)/.36))
 if(p<1){
  if(appear>0){
   c.save();c.drawImage(img,-449,-561,898,1122);c.globalCompositeOperation='destination-in'
   const r=appear*930,l=c.createRadialGradient(0,0,0,0,0,r);l.addColorStop(0,'#fff');l.addColorStop(.78,'#fff');l.addColorStop(1,'#fff0');c.fillStyle=l;c.fillRect(-449,-561,898,1122);c.restore()
  }
  if(ring>0){c.globalAlpha=ring;orbit(.65+.35*smooth(p/.32));c.globalAlpha=1}
  glow(0,0,320,ring*.66)
  for(const f of motes){
   let u=smooth((p-.025-f.n*.12)/.3),v=smooth((p-.31-f.n*.16)/.5)
   let a=f.a+(1-u)*2.5,r=f.r*(1-u)+v*f.r
   c.globalAlpha=smooth(p/.14)*(1-v);c.fillStyle=f.k>.65?'#eaffff':'#55b6ff'
   c.fillRect(Math.cos(a)*r,Math.sin(a)*r,1+3*f.k,1+3*f.k)
  }
  c.globalAlpha=1
 }
 c.restore()
 img.style.opacity=p>=1?1:0
 if(p>.7){
  const k=smooth((p-.7)/.3);c.globalCompositeOperation='lighter'
  glow(448,916,85,k*(.42+.24*Math.sin(t*1.85)))
  for(const x of [34,864])for(let i=0;i<3;i++)glow(x,461+i*46+6*Math.sin(t+i),26,k*(.28+.24*Math.cos(2*t-i*1.4)))
  c.globalCompositeOperation='source-over'
 }
}
function tick(now){
 const dt=Math.min(64,now-last);last=now
 phase=reduce.matches?(dir>0?1:0):Math.min(1,Math.max(0,phase+dir*dt/(dir>0?3300:1950)))
 render(now/1000)
 if(dir<0&&phase===0){d.close();return}
 if(!reduce.matches)frame=requestAnimationFrame(tick)
}
function run(direction){cancelAnimationFrame(frame);dir=direction;last=performance.now();frame=requestAnimationFrame(tick)}
document.addEventListener('click',async e=>{
 const trigger=e.target.closest('.mage63')
 if(!trigger||busy||d.open||!mageReady(s?.factions[4]))return
 busy=true
 try{
 if(!img.src)img.src='../assets/documents/factions/akademie.png'
 await img.decode()
 if(!trigger.isConnected||!mageReady(s?.factions[4]))return
 phase=0;d.showModal();document.body.classList.add('reading41');run(1)
 }catch{alert('Die Ernennungsurkunde konnte nicht geladen werden.')}finally{busy=false}
})
d.onclose=()=>{cancelAnimationFrame(frame);document.body.classList.remove('reading41')}
function dismiss(){if(dir<0)return;d.classList.remove('zoom');d.scrollTo(0,0);run(-1)}
q('#close').onclick=dismiss;d.oncancel=e=>{e.preventDefault();dismiss()};d.onclick=e=>{if(e.target===d)dismiss()}
sheet.onclick=()=>{if(dir>0){d.classList.toggle('zoom');d.scrollTo((d.scrollWidth-d.clientWidth)/2,0)}}

})()
