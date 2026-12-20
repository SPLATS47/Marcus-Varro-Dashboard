{
 const seal=document.querySelector('.header-seal')
 const enable=()=>{
  if(!s)return
  seal.tabIndex=0
  seal.setAttribute('role','button')
  seal.setAttribute('aria-label','Testament des Hauses Varro öffnen')
  seal.style.cursor='pointer'
 }
 function openWill(){
  if(!s)return
  const d=document.createElement('dialog')
  d.className='deedWindow'
  d.innerHTML='<button class="dismiss" aria-label="Schließen">×</button><iframe title="Testament" src="v4.3/testament.html" style="width:min(98vw,620px);height:calc(100dvh - 100px)"></iframe>'
  const frame=d.querySelector('iframe')
  frame.onload=()=>{if(d.open)frame.contentWindow.start({
   wealth:s.safe+s.cash,children:s.children.filter(c=>c.name.trim()).map(c=>c.name.trim().split(/\s+/)[0]),
   homes:ownedHomes().map(h=>h.name),estates:properties.filter((_,i)=>s.estates[i].stage===2),
   vampire:['active','lord'].includes(s.vampirism)
  })}
  d.onclick=e=>{if(e.target===d||e.target.closest('.dismiss'))d.close()}
  d.onclose=()=>d.remove()
  document.body.append(d);d.showModal()
 }
 seal.addEventListener('click',openWill)
 seal.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openWill()}})
 new MutationObserver(enable).observe(document.querySelector('#status'),{childList:true})
 new MutationObserver(enable).observe(document.querySelector('#section4')||document.querySelector('main'),{childList:true,subtree:true})
}
