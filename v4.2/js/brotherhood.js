(()=>{
const root=document.getElementById('listenerHost61').attachShadow({mode:'open'})
root.innerHTML=`<style>*{box-sizing:border-box}button{font:inherit;color:inherit;cursor:pointer;border:none;touch-action:manipulation}button:focus-visible{outline:2px solid #dcb875}dialog{border:none;margin:0;padding:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:#000;color:#f8dfbf;overflow:hidden}dialog[open]{display:grid;place-items:center}dialog::backdrop{background:black}canvas{width:min(99vw,72dvh,930px);height:auto;display:block}#exit{position:absolute;top:max(env(safe-area-inset-top),10px);right:12px;border:1px solid #855b40;border-radius:50%;background:#170d0c;width:42px;height:42px;font:26px Georgia}#seal{position:absolute;pointer-events:none;background:radial-gradient(ellipse,#ff643238,#bf0c071a 47%,transparent 72%);opacity:0;mix-blend-mode:screen}dialog.done #seal{animation:glow 4s ease-in-out infinite}@keyframes glow{0%,100%{opacity:.33}50%{opacity:1}}
@media(prefers-reduced-motion:reduce){dialog.done #seal{animation:none}}
</style><dialog aria-label="Ernennung von Marcus Varro zum Zuhörer"><canvas width="1234" height="1542" aria-label="Die Mutter der Nacht ernennt Marcus Varro zum Zuhörer der Dunklen Bruderschaft."></canvas><div id="seal"></div><button id="exit" autofocus aria-label="Schließen">×</button></dialog>
`

const $=q=>root.querySelector(q),d=$('dialog'),canvas=$('canvas'),g=canvas.getContext('2d'),im=new Image(),slow=matchMedia('(prefers-reduced-motion: reduce)')

const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
function layer(w,h){let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d')}
const mark=layer(290,320),mask=layer(281,351),map=mask.createImageData(281,351),field=new Float32Array(281*351),burn=layer(1122,1402)
let initialized=false,frame=0,mode='idle',start=0,elapsed=0,particles=[]
function prepare(){
 if(initialized)return
 mark.drawImage(im,410,19,290,320,0,0,290,320)
 const pix=mark.getImageData(0,0,290,320),a=pix.data
 for(let i=0;i<a.length;i+=4){a[i+3]=255*smooth((153-a[i])/95);a[i]=a[i+1]=a[i+2]=2}
 mark.putImageData(pix,0,0)
 const r=Float32Array.from({length:65536},()=>Math.random())
 function noise(x,y){let i=Math.floor(x)+256*Math.floor(y),u=smooth(x%1),v=smooth(y%1);return (r[i]*(1-u)+r[i+1]*u)*(1-v)+(r[i+256]*(1-u)+r[i+257]*u)*v}
 for(let y=0;y<351;y++)for(let x=0;x<281;x++){
 const i=y*281+x,dist=Math.min(x/140,(280-x)/140,y/175,(350-y)/175)
 field[i]=dist*.52+.21*noise(x/32,y/32)+.14*noise(x/10,y/10)+.08*noise(x/2,y/2)+.05*Math.random()
 }
 initialized=true
}
function light(x,y,w,h,opacity,color){
 if(opacity<=0)return
 g.save();g.translate(x,y);g.scale(w,h);g.globalAlpha=opacity;let l=g.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,color);l.addColorStop(1,'rgba(90,0,0,0)');g.fillStyle=l;g.fillRect(-1,-1,2,2);g.restore()
}
function sheet(t){
 const p=smooth((t-.75)/1.8)
 g.globalAlpha=p;g.drawImage(im,0,0);g.globalAlpha=1
 if(t<2.55){light(555,179,340,330,smooth(t/.65)*(1-p),'#b92216')
 g.globalAlpha=smooth((t-.13)/.65)*(1-p);g.drawImage(mark.canvas,410,19);g.globalAlpha=1}
 light(548,1050,158,150,.36*smooth((t-2.15)/.48)*(1-smooth((t-2.8)/.8)),'#ff401d')
}
function ashes(t){
 const cut=t*1.12-.07,a=map.data
 for(let i=0,j=0;i<field.length;i++,j+=4){
 const diff=field[i]-cut
 a[j]=255;a[j+1]=96;a[j+2]=18;a[j+3]=255*clamp(diff*15)
 }
 mask.putImageData(map,0,0)
 burn.globalCompositeOperation='source-over';burn.clearRect(0,0,1122,1402);burn.drawImage(im,0,0)
 burn.globalCompositeOperation='destination-in';burn.drawImage(mask.canvas,0,0,1122,1402)
 g.drawImage(burn.canvas,0,0)
}
function flecks(t,ash){
 for(const f of particles){
 if(f.ash!==ash)continue
 let u=(t-f.delay)/f.life;if(u<0||u>1)continue
 const x=f.x+f.v*u+Math.sin(7*u+f.a)*19,y=f.y-u*f.r
 g.save();g.translate(x,y);g.rotate(f.a+u*5);g.globalAlpha=clamp(u*10)*(1-u)
 if(f.hot){g.fillStyle='#ff5a182f';g.fillRect(-f.size*2,-f.size*2,f.size*4,f.size*4)}
 g.fillStyle=f.hot?'#ffb154':f.c;g.fillRect(-f.size/2,-f.size,f.size,2*f.size);g.restore()
 }
}
function seeds(){
 particles=[]
 for(let i=0;i<1040;i++){
 const ash=i>=72,x=ash?Math.random()*1118:(i%2?1098:24)+Math.random()*20-10,y=Math.random()*1398
 const delay=ash?(field[Math.floor(y/4)*281+Math.floor(x/4)]+.03)/1.12:1.04+Math.random()*2.2
 particles.push({x,y,ash,delay,life:ash?.13+Math.random()*.23:.6+Math.random()*1.25,hot:!ash||Math.random()<.14,c:['#a69383','#73645b','#433c37'][i%3],v:Math.random()*190-75,a:Math.random()*6,r:55+Math.random()*245,size:1.3+Math.random()*3})
 }
}
function align(){
 const rect=canvas.getBoundingClientRect()
 Object.assign($('#seal').style,{left:rect.left+rect.width*.368+'px',top:rect.top+rect.height*.63+'px',width:rect.width*.243+'px',height:rect.height*.19+'px'})
}
function tick(now){
 const t=(now-start)/1000
 g.setTransform(1,0,0,1,56,70);g.clearRect(-56,-70,1234,1542)
 if(mode==='close'){
 if(slow.matches||t>=2.12){mode='idle';d.close();return}
 if(elapsed<2.55)sheet(elapsed*(1-smooth(t/.6)))
 else{if(t<1.7)ashes(t/1.7);flecks(t/1.7,true)}
 if(elapsed<2.55&&t>=.6){mode='idle';d.close();return}
 }else{
 elapsed=slow.matches?6:t;sheet(elapsed)
 if(!slow.matches)flecks(t,false)
 if(elapsed>=2.55)d.classList.add('done')
 if(elapsed>=5.2){mode='shown';return}
 }
 frame=requestAnimationFrame(tick)
}
async function openLetter(trigger){
 if(mode!=='idle')return
 mode='loading';if(!im.src)im.src='../assets/documents/factions/dunkle-bruderschaft.png'
 try{await im.decode();if(!trigger.isConnected||!listenerReady(s?.factions[2])){mode="idle";return}prepare();seeds();d.showModal();align();mode='open';elapsed=0;start=performance.now();frame=requestAnimationFrame(tick);document.body.classList.add('reading41')}
 catch{mode='idle';alert('Die Ernennung konnte nicht geladen werden. Bitte erneut versuchen.')}
}
function closeLetter(){
 if(mode!=='open'&&mode!=='shown')return
 cancelAnimationFrame(frame);mode='close';d.classList.remove('done');start=performance.now();frame=requestAnimationFrame(tick)
}
document.addEventListener('click',e=>{const trigger=e.target.closest('.listener61');if(trigger&&listenerReady(s?.factions[2]))openLetter(trigger)})
d.onclose=()=>document.body.classList.remove('reading41')
$('#exit').onclick=closeLetter;d.oncancel=e=>{e.preventDefault();closeLetter()};d.onclick=e=>{if(e.target===d)closeLetter()};window.addEventListener('resize',align)

})()
