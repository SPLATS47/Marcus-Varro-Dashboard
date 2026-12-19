(()=>{
const root=document.getElementById('guildHost59').attachShadow({mode:'open'})
root.innerHTML=`<style>
dialog{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;box-sizing:border-box;padding:52px 0;margin:0;background:transparent;border:0;color:#ebcf99;overflow:auto;overscroll-behavior:contain}
dialog[open]{display:flex}
dialog::backdrop{background:#090706eb;backdrop-filter:blur(4px)}
button{cursor:pointer;background:none;color:inherit;padding:0;border:none}
#letter{flex:none;display:block;margin:auto;width:min(92vw,calc(79dvh - 84px),1122px);aspect-ratio:1122/1402;position:relative;perspective:1600px;cursor:zoom-in}
.large #letter{width:max(145vw,690px);cursor:zoom-out}
.part{position:absolute;left:0;width:100%;background-image:var(--art);background-repeat:no-repeat;background-size:100% var(--scale);transform-style:preserve-3d}
#mid{top:26.8%;height:34%;--scale:294.118%;background-position:center 40.606%}
#upper{top:0;height:26.9%;--scale:371.747%;background-position:top;transform-origin:bottom}
#lower{bottom:0;height:39.3%;--scale:254.453%;background-position:bottom;transform-origin:top}
#upper:before,#lower:before{content:'';position:absolute;inset:0;transform:rotateX(180deg);backface-visibility:hidden;background:linear-gradient(115deg,#161412,#423628,#1b1715);border:3px double #937244}
#shine{position:absolute;left:36%;top:80%;width:17%;height:14%;border-radius:50%;background:linear-gradient(115deg,transparent 42%,#ffe8a6aa 50%,transparent 58%) 100% 0/400% 100%;opacity:0;pointer-events:none}
#close{position:fixed;right:10px;top:6px;border-radius:50%;width:42px;height:42px;background:#231e1a;border:1px solid #846536;font-size:26px}
</style><dialog aria-label="Gildenbeschluss von Riften"><button id="letter" aria-label="Gildenbeschluss vergrößern oder verkleinern. Marcus Varro wurde einstimmig zum Gildenmeister gewählt."><span class="part" id="mid"></span><span class="part" id="lower"></span><span class="part" id="upper"></span><span id="shine"></span></button><button id="close" aria-label="Schließen" autofocus>×</button></dialog>`
const get=k=>root.getElementById(k),modal=root.querySelector('dialog'),letter=get('letter'),img=new Image()
let busy=false,closing=false,animations=[]
function fold(reverse){
 animations.forEach(a=>a.cancel());animations=[]
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!letter.animate){if(reverse)modal.close();return}
 const play=(el,keyframes)=>animations.push(el.animate(keyframes,{duration:reverse?1000:1900,direction:reverse?'reverse':'normal',fill:'both'}))
 for(const [id,angle,start,end] of [['upper',-179,0,.39],['lower',179,.32,.76]]){
 const folded={transform:'rotateX('+angle+'deg)'},flat={transform:'rotateX(0deg)'}
 play(get(id),[folded,{...folded,offset:start,easing:'ease-in-out'},{...flat,offset:end},flat])
 }
 play(letter,[{opacity:0},{opacity:1,offset:.12},{opacity:1}])
 if(reverse)animations[2].onfinish=()=>modal.close()
 else play(get('shine'),[{opacity:0},{opacity:0,offset:.73,backgroundPosition:'100% 0'},{opacity:.85,offset:.86},{opacity:0,backgroundPosition:'0% 0'}])
}
document.addEventListener('click',async e=>{
 const trigger=e.target.closest('.guild59')
 if(!trigger||busy||modal.open||!guildReady(s?.factions[0]))return
 busy=true
 try{
 img.src='../assets/documents/factions/diebesgilde.png'
 await img.decode()
 if(!trigger.isConnected||!guildReady(s?.factions[0]))return
 letter.style.setProperty('--art','url("'+img.src+'")')
 closing=false;modal.showModal();document.body.classList.add('reading41');fold(false)
 }catch{alert('Der Gildenbeschluss konnte nicht geladen werden. Bitte erneut versuchen.')}finally{busy=false}
})
function close(){
 if(closing)return
 closing=true;modal.classList.remove('large');modal.scrollTo(0,0)
 if(animations[0]?.playState==='running'){animations[3]?.cancel();animations[2].onfinish=()=>modal.close();animations.slice(0,3).forEach(a=>a.reverse())}else fold(true)
}
get('close').onclick=close
modal.oncancel=e=>{e.preventDefault();close()}
modal.onclick=e=>{if(e.target===modal)close()}
modal.onclose=()=>document.body.classList.remove('reading41')
letter.onclick=()=>{if(!closing){modal.classList.toggle('large');modal.scrollTo((modal.scrollWidth-modal.clientWidth)/2,0)}}
})()
