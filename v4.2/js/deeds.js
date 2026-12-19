(()=>{
const root=document.getElementById('documents41').attachShadow({mode:'open'})
root.append(document.getElementById('docsTpl41').content.cloneNode(true))

const $=id=>root.getElementById(id),d=$('doc'),p=$('paper'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let closing=false,anims=[];
function roll(back){
 anims.forEach(a=>a.cancel());anims=[];
 if(reduced.matches||!p.animate){if(back)d.close();return}
 const options={duration:back?900:1650,easing:'cubic-bezier(.43,.05,.22,1)',fill:'both',direction:back?'reverse':'normal'};
 function play(el,frames,opt=options){const a=el.animate(frames,opt);anims.push(a);return a}
 const a=play(p,[{clipPath:'inset(49.8% 0)'},{clipPath:'inset(0% 0)'}]);
 for(const [id,sign] of [['top',1],['bottom',-1]]){
 const y=sign*(.5/.042-1)*100;
 play($(id),[{transform:'translateY('+y+'%)',opacity:1},{opacity:1,offset:.87},{transform:'translateY(0%)',opacity:0}])}
 play($('sheet'),[{opacity:0},{opacity:1,offset:.06},{opacity:1}]);
 if(back)a.onfinish=()=>d.close();
 else play($('gleam'),[{opacity:0,backgroundPosition:'100% 0'},{opacity:.75},{opacity:0,backgroundPosition:'0% 0'}],{delay:1490,duration:620});
}
const openScroll=()=>{closing=false;d.showModal();roll(false)};
function shut(){if(closing)return;closing=true;d.classList.remove('zoom');d.scrollTo(0,0);
if(anims.length&&anims[0].playState==='running'){anims[0].onfinish=()=>d.close();anims.slice(0,4).forEach(a=>a.reverse());anims[4]?.cancel()}else roll(true)}
$('close').onclick=shut;d.oncancel=e=>{e.preventDefault();shut()};d.onclick=e=>{if(e.target===d)shut()};
p.onclick=()=>{if(closing)return;d.classList.toggle('zoom');d.scrollTo((d.scrollWidth-d.clientWidth)/2,0)};
p.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();p.click()}};
const ledger=$('ledger'),volume=$('volume'),leaf=$('leaf');
let shift,motion,leaving=false;
function turnBook(back){
 motion?.cancel();shift?.cancel();
 if(reduced.matches||!leaf.animate){if(back)ledger.close();return}
 motion=leaf.animate([{transform:'rotateY(180deg)'},{transform:'rotateY(0deg)'}],{duration:back?850:1650,easing:'cubic-bezier(.42,.05,.22,1)',direction:back?'reverse':'normal',fill:'both'});
 shift=volume.animate([{transform:"translateX(-25%)"},{transform:"translateX(0)"}],motion.effect.getTiming());
 if(back)motion.onfinish=()=>ledger.close()
}

const pages=[new Image(),new Image(),new Image()]
const bookPaths=["../assets/documents/properties/fellburg.png","../assets/documents/properties/blackthorn.png","../assets/documents/properties/scarlett.png"]

let request=0
async function openBook(i){
 if(!pages[i]||!propertyDocumentAvailable(s?.estates?.[i]))return
 const ticket=++request
 const img=pages[i]
 if(!img.src) img.src=bookPaths[i]
 try{await img.decode()}catch{if(!img.naturalWidth)return}
 if(ticket!==request||!s||!propertyDocumentAvailable(s.estates[i])||ledger.open||d.open)return
 const cover=leaf.querySelector('.cover')
 const icon=cover.querySelector('img')
 icon.src=estateImages[i];cover.replaceChildren(icon,properties[i])
 cover.style.background=i===2?'radial-gradient(ellipse,#6a2530,#260d14)':i?'':'radial-gradient(ellipse,#243951,#0b1425)'
 const title=['Besitzregister ','Gründungsbuch ','Schiffsregister '][i]+properties[i]
 ledger.setAttribute('aria-label',title);volume.setAttribute('aria-label',title+' vergrößern oder verkleinern')
 volume.style.setProperty('--pages','url("'+img.src+'")')
 leaving=false;ledger.showModal();turnBook(false)
}
document.addEventListener('click',e=>{
 const card=e.target.closest('[data-scroll41]'),book=e.target.closest('[data-book41]')
 if(card&&!d.open&&!ledger.open){
 const i=Number(card.dataset.scroll41),file=thaneDocument(s?.holds?.[i],i)
 if(!file)return
 const ticket=++request
 p.src='../assets/documents/thane/'+file+'.png'
 p.decode().then(()=>{
 if(ticket!==request||!card.isConnected||d.open||ledger.open||file!==thaneDocument(s?.holds?.[i],i))return
 p.alt='Ernennungsurkunde von '+holds[i];d.setAttribute('aria-label',p.alt)
 $('sheet').style.aspectRatio=p.naturalWidth+'/'+p.naturalHeight
 openScroll()
 }).catch(()=>{if(ticket===request)alert('Die Urkunde konnte nicht geladen werden.')})
}
 if(book)openBook(Number(book.dataset.book41))
})

for(const el of [ledger,d])el.addEventListener('close',()=>document.body.classList.remove('reading41'))
for(const el of [ledger,d])new MutationObserver(()=>{if(el.open)document.body.classList.add('reading41')}).observe(el,{attributes:true,attributeFilter:['open']})
function closeBook(){
 if(leaving)return;leaving=true;ledger.classList.remove('large');ledger.scrollTo(0,0);
 if(motion?.playState==='running'){motion.onfinish=()=>ledger.close();motion.reverse();shift.reverse()}else turnBook(true)
}
$('exitBook').onclick=closeBook;
ledger.oncancel=e=>{e.preventDefault();closeBook()};
ledger.onclick=e=>{if(e.target===ledger)closeBook()};
volume.onclick=()=>{if(leaving)return;const big=ledger.classList.toggle('large');ledger.scrollTo(big?ledger.scrollWidth-ledger.clientWidth:0,0)};

})()
