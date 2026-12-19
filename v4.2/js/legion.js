(()=>{
const root=document.getElementById('legHost64').attachShadow({mode:'open'})
root.innerHTML=`<style>
*{box-sizing:border-box}body{margin:0;min-height:100svh;display:grid;place-items:center;text-align:center;background:radial-gradient(ellipse,#43141b,#0d090a 70%);color:#eec685;font:15px system-ui}
button{color:inherit;background:none;border:0;cursor:pointer;padding:0;touch-action:manipulation}
small{letter-spacing:.24em}#go{display:block;margin:20px auto;color:#f6e8ca;font:36px Georgia}#go img{display:block;margin:0 auto 20px;width:134px;filter:drop-shadow(0 6px 20px #ec832533)}p{color:#d2bca4}
dialog{background:radial-gradient(#301413,#090605);color:#efd599;border:0;max-width:none;max-height:none;width:100vw;height:100dvh;margin:0;padding:0;overflow:auto;overscroll-behavior:contain}
dialog[open]{display:flex}dialog::backdrop{background:#0b0605}
#folio{position:relative;width:min(90vw,calc(79dvh - 82px),1122px);aspect-ratio:1122/1402;margin:auto;flex:none;perspective:1700px;cursor:zoom-in;box-shadow:0 12px 50px #000b}
.zoom #folio{width:max(145vw,690px);margin:54px auto;cursor:zoom-out}
#paper,.lid,.shade{position:absolute;inset:0;width:100%;height:100%;border-radius:1.6%}
.lid{background:radial-gradient(ellipse at 42% 34%,#9f2931,#5e1118 65%,#31090e);border:4px double #c49a50;box-shadow:inset 0 0 40px #220307,inset 0 0 0 9px #530c0c;transform:rotateY(-122deg);transform-origin:left center;backface-visibility:hidden}
.lid:before{content:"";position:absolute;inset:5%;border:3px double #d6a559;border-radius:4px;box-shadow:0 0 0 4px #4f0e10,0 0 0 5px #b58b47}
.lid:after{content:"KAISERLICHE LEGION";position:absolute;left:0;right:0;top:69%;letter-spacing:.2em;color:#e6c174;font:clamp(11px,1.8vh,19px) Georgia;letter-spacing:.16em}
.strap{position:absolute;left:50%;right:-2%;height:10%;top:45%;background:linear-gradient(#9b5b28,#511017 6%,#81232a 50%,#45090e 94%,#c68f3c);border-block:1px solid #dcb15e;box-shadow:0 5px 8px #0007;transform-origin:right;opacity:0}
.strap img{position:absolute;top:50%;left:0;width:55%;transform:translate(-50%,-50%);filter:drop-shadow(0 6px 4px #200606aa)}
.shade{background:linear-gradient(90deg,#140400ec,#1d020300);opacity:0}
.glint{position:absolute;left:40%;top:75%;width:18%;height:14.5%;border-radius:50%;opacity:0;mix-blend-mode:screen;background:linear-gradient(112deg,transparent 41%,#ffe8a6bf 50%,transparent 59%) 100% 0/400% 100%}
#close{position:fixed;right:10px;top:9px;border-radius:50%;width:42px;height:42px;font-size:26px;border:1px solid #ac803e;background:#220e0e}
</style><dialog aria-label="Legatenpatent"><button id="folio" aria-label="Ernennung von Marcus Varro zum Legaten vergrößern oder verkleinern"><img id="paper"  alt=""><span class="glint"></span><span class="shade"></span><span class="lid"></span><span class="strap"><img src="../assets/documents/details/legion-strap.png" alt=""></span></button><button id="close" aria-label="Schließen" autofocus>×</button></dialog>
`

const q=x=>root.querySelector(x),d=q('dialog'),folio=q('#folio'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let closing=false,anims=[]
function unfold(){
 anims.forEach(a=>a.cancel());anims=[]
 if(reduce.matches||!folio.animate)return
 function play(selector,frames){anims.push(q(selector).animate(frames,{duration:2800,fill:'both'}))}
 play('.strap',[{opacity:1,transform:'rotateY(0)'},{opacity:1,transform:'rotateY(0)',offset:.13,easing:'ease-in'},{opacity:1,transform:'rotateY(68deg)',offset:.32},{opacity:0,transform:'rotateY(90deg)',offset:.36},{opacity:0,transform:'rotateY(90deg)'}])
 play('.lid',[{transform:'rotateY(0)'},{transform:'rotateY(0)',offset:.34,easing:'cubic-bezier(.45,0,.4,1)'},{transform:'rotateY(-122deg)',offset:.81},{transform:'rotateY(-122deg)'}])
 play('.shade',[{opacity:1},{opacity:1,offset:.36},{opacity:0,offset:.78},{opacity:0}])
 play('.glint',[{opacity:0},{opacity:0,backgroundPosition:'100% 0',offset:.76},{opacity:.83,offset:.88},{opacity:0,backgroundPosition:'0% 0'}])
}
let busy=false
document.addEventListener('click',async e=>{
 const trigger=e.target.closest('.leg64')
 if(!trigger||busy||d.open||!legateReady(s?.factions[5]))return
 busy=true
 try{
 if(!q('#paper').src)q('#paper').src='../assets/documents/factions/legion.png'
 await q('#paper').decode()
 if(!trigger.isConnected||!legateReady(s?.factions[5]))return
 closing=false;d.showModal();document.body.classList.add('reading41');unfold()
 }catch{alert('Das Legatenpatent konnte nicht geladen werden.')}finally{busy=false}
})
d.onclose=()=>document.body.classList.remove('reading41')
function shut(){
 if(closing)return
 closing=true;d.classList.remove('zoom');d.scrollTo(0,0)
 if(!anims.length||reduce.matches||!anims[0].currentTime){d.close();return}
 anims[0].onfinish=()=>d.close()
 for(const a of anims){a.currentTime=Math.min(2160,a.currentTime);a.playbackRate=-1.55;a.play()}
}
d.oncancel=e=>{e.preventDefault();shut()};d.onclick=e=>{if(e.target===d)shut()};q('#close').onclick=shut
folio.onclick=()=>{if(!closing){d.classList.toggle('zoom');d.scrollTo((d.scrollWidth-d.clientWidth)/2,0)}}

})()
