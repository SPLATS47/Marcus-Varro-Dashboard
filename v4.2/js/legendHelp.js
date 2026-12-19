(()=>{
 const tip=document.getElementById('legendHelp41')
 let active=null,pinned=false,timer
 function hide(){
  clearTimeout(timer)
  active?.setAttribute('aria-expanded','false')
  active?.removeAttribute('aria-describedby')
  active=null;pinned=false;tip.hidden=true
 }
 function show(el,keep=false){
  hide();active=el;pinned=keep
  tip.querySelector('strong').textContent='Legendär '+el.textContent.trim()
  el.setAttribute('aria-expanded','true');el.setAttribute('aria-describedby',tip.id)
  tip.hidden=false
  const r=el.getBoundingClientRect()
  tip.style.left=Math.max(12,Math.min(innerWidth-tip.offsetWidth-12,r.left+r.width/2-tip.offsetWidth/2))+'px'
  tip.style.top=(r.top>tip.offsetHeight+20?r.top-tip.offsetHeight-6:r.bottom+6)+'px'
 }
 const badge=e=>e.target.closest?.('.rankDragon')
 document.addEventListener('pointerover',e=>{
  const el=badge(e)
  if(e.pointerType==='mouse'&&el&&!pinned){clearTimeout(timer);if(el!==active)show(el)}
 })
 function leave(){if(!pinned)timer=setTimeout(hide,180)}
 document.addEventListener('pointerout',e=>{if(active&&badge(e)===active&&!active.contains(e.relatedTarget))leave()})
 tip.onpointerenter=()=>clearTimeout(timer);tip.onpointerleave=leave
 document.addEventListener('click',e=>{
  const el=badge(e)
  if(el){if(el===active&&pinned)hide();else show(el,true)}
  else if(!tip.contains(e.target))hide()
 })
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')hide()
  if(badge(e)&&['Enter',' '].includes(e.key)){e.preventDefault();badge(e).click()}
 })
 document.addEventListener('focusout',e=>{if(active&&e.target===active)hide()})
 window.addEventListener('scroll',hide,true);window.addEventListener('resize',hide)
})()
