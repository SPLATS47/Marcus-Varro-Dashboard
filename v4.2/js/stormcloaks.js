(()=>{const root=document.getElementById('stormcloaksHost').attachShadow({mode:'open'});root.innerHTML="<style>\n*{box-sizing:border-box}body{margin:0;display:grid;place-items:center;min-height:100svh;background:radial-gradient(ellipse at 50% 35%,#263d5a,#070f19 75%);color:#e9e6d9;text-align:center;font:15px system-ui}\nbutton{color:inherit;cursor:pointer;background:none;padding:0;border:none;touch-action:manipulation}\nsmall{letter-spacing:.28em;color:#dbb978}#go{display:block;font:36px Georgia;margin:20px auto}#go img{display:block;margin:0 auto 20px;width:132px;filter:drop-shadow(0 6px 16px #89c5ff44)}p{color:#bac9d8}\ndialog{background:radial-gradient(ellipse at top,#34465b,#050913);margin:0;padding:0;max-width:none;max-height:none;width:100vw;height:100dvh;border:none;color:white;overflow:auto;overscroll-behavior:contain}\ndialog[open]{display:flex}dialog::backdrop{background:#050913}\n#letter{position:relative;display:block;margin:auto;flex:none;width:min(92vw,calc(79dvh - 82px),1122px);aspect-ratio:1122/1402;cursor:zoom-in;perspective:1600px}\n.zoom #letter{width:max(145vw,690px);margin:56px auto;cursor:zoom-out}\n#paper{width:100%;height:auto;display:block}\n#letter.folding #paper{clip-path:inset(29.85% 0 39.85%)}\n.part{display:none;position:absolute;left:0;width:100%;transform-style:preserve-3d;pointer-events:none}\n.folding .part{display:block}\n.part img{position:absolute;left:0;width:100%;height:auto;display:block}\n.front,.back{position:absolute;inset:0;overflow:hidden;-webkit-backface-visibility:hidden;backface-visibility:hidden}\n.front{transform:translateZ(.2px)}\n#upper{top:0;height:30%;transform-origin:bottom}\n#upper img{top:0}\n#lower{bottom:0;height:40%;transform-origin:top}\n#lower img{bottom:0}\n.back{transform:rotateX(180deg);background:repeating-linear-gradient(45deg,#ffffff06 0 1px,transparent 1px 3px),linear-gradient(120deg,#122035,#34557c,#12243a);border:4px double #b2bfcd;box-shadow:inset 0 0 22px #0007}\n#pin{position:absolute;left:41%;width:18%;top:38%;opacity:0}\n#spark{position:absolute;left:44%;width:12%;height:10%;top:64%;border-radius:50%;background:linear-gradient(114deg,transparent 42%,#daf5ffbb 50%,transparent 58%) 100% 0/400% 100%;opacity:0;mix-blend-mode:screen}\n#close{position:fixed;right:10px;top:8px;width:42px;height:42px;border-radius:50%;font:26px Georgia;background:#111e33;border:1px solid #9aafca}\ncanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}\n</style><dialog aria-label=\"Ulfrics Feldbrief\"><button id=\"letter\" aria-label=\"Feldbrief an Marcus Varro vergrößern oder verkleinern\"><img id=\"paper\" data-src=\"../assets/documents/factions/stormcloaks.png\" alt=\"Ulfric Sturmmantel verleiht Marcus Varro den Namen Sturmklinge.\"><span class=\"part\" id=\"lower\"><span class=\"front\"></span><span class=\"back\"></span></span><span class=\"part\" id=\"upper\"><span class=\"front\"></span><span class=\"back\"></span></span><img id=\"pin\" src=\"../assets/documents/details/stormcloaks-pin.png\" alt=\"\"><span id=\"spark\"></span></button><canvas></canvas><button id=\"close\" aria-label=\"Schließen\" autofocus>×</button></dialog>\n";
const q=x=>root.querySelector(x),d=q('dialog'),letter=q('#letter'),c=q('canvas'),g=c.getContext('2d'),im=q('#paper'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
const pages=[im];
for(const side of root.querySelectorAll('.front')){
 const copy=im.cloneNode(false);copy.removeAttribute('id');copy.alt='';side.append(copy);pages.push(copy)
}
let fallbackTimer
function flat(){
 clearTimeout(fallbackTimer);letter.classList.remove('folding')
 for(const a of anims){a.onfinish=null;a.cancel()}
 anims=[]
}
let frame,closing=false,anims=[],start
const snow=Array.from({length:220},()=>({x:Math.random(),y:Math.random(),r:.5+Math.random()*1.7}))
function drift(now){
 const t=(now-start)/1000,w=innerWidth,h=innerHeight
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 g.clearRect(0,0,w,h);g.fillStyle='#e7f7ff'
 const edge=letter.getBoundingClientRect()
 for(const f of snow){
 const x=((f.x+t*.06*f.r)%1)*w+Math.sin(t+f.y*56)*9,y=((f.y+t*.09*f.r)%1)*h
 const inside=x>edge.left&&x<edge.right&&y>edge.top&&y<edge.bottom
 if(inside&&t>=2&&!closing)continue
 g.globalAlpha=f.r*.32*(inside&&!closing?Math.min(1,2-t):1)
 g.beginPath();g.arc(x,y,f.r,0,Math.PI*2);g.fill()
 }
 frame=requestAnimationFrame(drift)
}
function unfold(){
 flat();g?.clearRect(0,0,c.width,c.height)
 if(reduce.matches||!letter.animate||!pages.every(x=>x.naturalWidth))return
 letter.classList.add('folding')
 const play=(el,keyframes)=>anims.push(el.animate(keyframes,{duration:3000,fill:'both'}))
 play(letter,[{opacity:0,transform:'translateY(12%) rotate(-5deg)'},{opacity:1,transform:'none',offset:.22},{opacity:1}])
 play(q('#pin'),[{opacity:1},{opacity:1,offset:.21},{opacity:0,transform:'translateY(-28%)',offset:.32},{opacity:0}])
 for(const [id,angle,a,b] of [['#upper',-179,.29,.58],['#lower',179,.51,.81]]){
 const folded={transform:'rotateX('+angle+'deg)'},flat={transform:'rotateX(0deg)'}
 play(q(id),[folded,{...folded,offset:a,easing:'ease-in-out'},{...flat,offset:b},flat])
 }
 play(q('#spark'),[{opacity:0},{opacity:0,backgroundPosition:'100% 0',offset:.8},{opacity:.8,offset:.9},{opacity:0,backgroundPosition:'0% 0'}])
 anims[0].onfinish=flat
 fallbackTimer=setTimeout(flat,3300)
 start=performance.now();if(g)frame=requestAnimationFrame(drift)
}
let busy=false
document.addEventListener('click',async e=>{
 const trigger=e.target.closest('.storm65')
 if(!trigger||busy||d.open||!stormReady(s?.factions[6]))return
 busy=true
 try{
 for(const p of pages)if(!p.src)p.src=p.dataset.src;
 await Promise.all(pages.map(p=>p.decode().catch(()=>{})))
 if(!im.naturalWidth){alert('Der Feldbrief konnte nicht geladen werden.');return}
 if(!trigger.isConnected||!stormReady(s?.factions[6]))return
 closing=false;d.showModal();document.body.classList.add('reading41')
 try{unfold()}catch{flat()}
 }finally{busy=false}
})
d.addEventListener('close',()=>document.body.classList.remove('reading41'))
function shut(){
 if(closing)return
 closing=true;d.classList.remove('zoom');d.scrollTo(0,0)
 if(reduce.matches||!letter.animate){d.close();return}
 try{
 const at=anims.length?Math.min(2430,anims[0].currentTime||0):2430
 if(at<20){d.close();return}
 if(!anims.length){cancelAnimationFrame(frame);unfold()}
 clearTimeout(fallbackTimer)
 fallbackTimer=setTimeout(()=>{if(d.open)d.close()},1850)
 anims[0].onfinish=()=>d.close()
 for(const a of anims){a.currentTime=at;a.playbackRate=-1.52;a.play()}
 }catch{d.close()}
}
d.onclose=()=>{cancelAnimationFrame(frame);flat()};d.oncancel=e=>{e.preventDefault();shut()};d.onclick=e=>{if(e.target===d)shut()};q('#close').onclick=shut
letter.onclick=()=>{if(!closing){d.classList.toggle('zoom');d.scrollTo((d.scrollWidth-d.clientWidth)/2,0)}}

})()
