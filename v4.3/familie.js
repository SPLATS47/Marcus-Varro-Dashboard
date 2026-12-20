const newChildren=new Set()
let familyEffects=!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function family(){return '<div id="familyHost"></div>'}
function familyPeople(){
 return [{name:'Marcus Varro',date:'',img:s.marcus.image||coverPortrait},
 {name:'Camilla Valerius',date:s.spouse.date,img:s.spouse.image},
 ...s.children.map(c=>({name:c.name.trim().split(/\s+/)[0],date:c.date,img:c.image}))]
}
function familyTime(people,i,exact=false){

 const v=people[i].date
 if(!v)return ''
 const [d,m,y]=v.split('.').map(Number),days=Math.max(0,today()-dateNumber(v))
 if(exact)return (i===1?'Hochzeitstag: ':'Adoptiert am: ')+d+'. '+months[m-1]+' 4Ä '+y
 return 'Seit '+(days===1?'einem Tag':days+' Tagen')+(i===1?' verheiratet':' Teil der Familie')
}

const portraitStyle="<style>\n*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at top,#352822,transparent 440px),#151416;color:#eee5d6;font:15px/1.5 system-ui;--gold:#c5a059;--edge:#554633;--card:#201e20}main{max-width:730px;margin:auto;padding:20px 12px;text-align:center}header small,h3{font:12px system-ui;letter-spacing:3px;color:var(--gold);text-transform:uppercase}h1,h2{font:normal 27px Georgia;color:#ebce93;margin:12px 0 4px}h3{margin:20px 0 14px}button,input{font:inherit;color:inherit}button{cursor:pointer;background:none;border:0;padding:0}button:focus-visible,input:focus-visible{outline:2px solid #f7cf84;outline-offset:3px}p,footer{font-size:13px;color:#cbbfac}header p{margin:6px 0 18px}.line{display:flex;align-items:center;gap:14px}.line:before,.line:after{content:'';flex:1;height:5px;border-block:1px solid #96753d}.frame{position:relative;display:block;aspect-ratio:4/5;padding:3px;background:linear-gradient(135deg,#896633,#f8d48d 26%,#6d4821 49%,#dbb66a 75%,#634321);border-radius:8px;isolation:isolate;box-shadow:0 4px 12px #0006;transition:box-shadow .3s}.frame>img,.sil{display:block;width:100%;height:100%;object-fit:cover;border-radius:5px}.frame>img{position:absolute;inset:3px;width:calc(100% - 6px);height:calc(100% - 6px)}.hero .frame{width:160px;height:210px}.gem{position:absolute;left:50%;top:0;width:12%;aspect-ratio:1;transform:translate(-50%,-41%);display:grid;place-items:center;z-index:3;filter:drop-shadow(0 2px 2px #1009)}.gem img,.gem svg{width:100%;height:100%}.marcus .gem{width:17%;background:#241c15;border:1px solid var(--gold);border-radius:50%;padding:1.6%}.camilla .gem{transform:translate(-50%,-45%) rotate(45deg);background:conic-gradient(#720d1c,#e55b63,#800619,#410614,#bc233a,#720d1c);border:2px solid #e8bb64;border-radius:20%}.camilla .gem:after{content:'\u2726';position:absolute;top:-9px;left:-6px;color:white;text-shadow:0 0 5px #ffe0a2;opacity:0}.edge{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude;padding:3px}.edge:before{content:'';position:absolute;inset:0;background:linear-gradient(115deg,transparent 40%,#fff5ce 50%,transparent 60%);opacity:0}.moving .edge:before{animation:pass 15s infinite;animation-delay:var(--delay,0s)}.moving .camilla .gem:after{animation:glint 9s infinite}.moving button:is(:hover,:active,:focus-visible) .frame{box-shadow:0 0 17px #e9b55b80}\n@keyframes pass{0%{opacity:1;transform:translateX(-90%)}14%{opacity:1;transform:translateX(90%)}15%,100%{opacity:0}}@keyframes glint{0%,12%,68%,77%,100%{opacity:0;transform:scale(.3)}6%,72%{opacity:1;transform:scale(1)}}\nsection{padding:16px;background:var(--card);border:1px solid var(--edge);border-radius:10px;margin:17px 0}summary{text-align:left;color:var(--gold);font-weight:bold;cursor:pointer}.spouse{display:flex;align-items:center;gap:17px;text-align:left;margin:22px 0 0;width:100%}.spouse .frame{width:110px;height:138px;flex-shrink:0}.spouse strong{font:21px Georgia;color:#ebce93}.meta{display:block;color:#cbbfac;font-size:13px;margin-top:5px}.kids{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.kids button{padding:11px 4px 9px;border:1px solid #463c31;border-radius:8px;min-width:0;position:relative}.kids .frame{width:90%;max-width:130px;margin:3px auto 9px}.kids .meta{margin:0;font-size:12px}.vacant{background:linear-gradient(135deg,#575354,#2f2c2d,#655f58);padding:2px}.sil{position:absolute;inset:2px;width:calc(100% - 4px);height:calc(100% - 4px);background:#191719}.free{color:#99928b;font-size:13px}.free .meta{visibility:hidden}\ndialog{background:radial-gradient(ellipse at top,#362a21,transparent 65%),#1c191a;color:#eee5d6;padding:17px 18px 13px;border:1px solid #896936;border-radius:12px;width:min(94vw,480px);max-height:94dvh;text-align:center}dialog::backdrop{background:#090709e8;backdrop-filter:blur(5px)}dialog .frame{width:min(100%,46vh);margin:18px auto 14px}.close{position:absolute;right:5px;top:3px;font-size:26px;line-height:32px;width:36px;color:#dabb85;z-index:5}.rule{margin:8px auto;width:65%;display:flex;align-items:center;gap:9px;color:#d8b576;font-size:10px}.rule:before,.rule:after{content:'';background:linear-gradient(90deg,transparent,#c5a059);flex:1;height:1px}.rule:after{transform:scaleX(-1)}#time{min-height:38px;color:#c5a059;font:17px Georgia}#time:not(:disabled):hover{color:#f4cd80}#time:disabled{cursor:default}.quiet{display:block;margin:10px auto 0;color:#cbaf7b;font-size:13px;padding:7px}.action,input:not([type=checkbox]){background:#2c2420;border:1px solid #705530;border-radius:6px;padding:8px;max-width:100%}.action{color:#ebce93;margin:4px}input{accent-color:var(--gold)}form{text-align:left}form label{display:grid;gap:4px;margin:12px 0}form input{width:100%;min-width:0;font-size:16px}footer{margin-top:16px}.particle{position:absolute;background:#fff2ae;box-shadow:0 0 6px gold;border-radius:50%;width:3px;height:3px;pointer-events:none}\n@media(max-width:500px){section{padding:11px}.kids{gap:5px}.spouse{gap:12px}.spouse strong{font-size:19px}.kids button{font-size:14px}.kids .free{font-size:12px}.hero .frame{width:140px;height:184px}.spouse .meta{font-size:12px}}\n.spouse{flex-direction:column;justify-content:center;text-align:center;gap:15px;margin-top:12px}.spouse strong,.kids button:not(.free){color:var(--gold);font-weight:normal;font-family:Georgia,serif}.kids button:not(.free){font-size:16px}.kids button{overflow-wrap:anywhere}.kids .free{color:#99928b}@media(max-width:500px){.kids button:not(.free){font-size:15px}}:host{display:block;text-align:center;--gold:#c5a059;--edge:#554633;--card:#201e20;color:#eee5d6} .hero{display:block} .controls{font-size:13px;margin:12px auto 0;color:#c5a059} .controls input{accent-color:#c5a059}#detail #time,#detail #name{color:#c5a059;-webkit-text-fill-color:#c5a059}#tree41 .frame{width:min(70vw,49vh);margin:24px auto 6px}.octavianCrop{position:absolute;inset:3px;overflow:hidden;border-radius:5px}.octavianCrop img{width:100%;height:100%;object-fit:cover;object-position:center top;transform:scale(1.15);transform-origin:50% 27%}.octavianCrop{clip-path:polygon(2% 10%,3% 6%,8% 2.8%,13% 1.65%,87% 1.65%,92% 2.8%,97% 6%,98% 10%,98% 90%,97% 94%,92% 97.2%,87% 98.35%,13% 98.35%,8% 97.2%,3% 94%,2% 90%)}.change43{display:inline-block;margin-inline-start:.45em;font:500 11.5px/1.35 system-ui!important;letter-spacing:0;white-space:nowrap;vertical-align:middle;font-variant-numeric:tabular-nums;color:#d4b77d!important;-webkit-text-fill-color:currentColor!important}.change43.up{color:#86c69b!important}.change43.down{color:#e68f86!important}</style>"
function portraitFrame(i,people){
 const p=people[i],kind=i===0?'marcus':i===1?'camilla':'child'
 const sil='<svg class="sil" viewBox="0 0 100 125"><circle cx="50" cy="48" r="20" fill="#403b39"/><path d="M12 112Q14 74 50 74T88 112Z" fill="#403b39"/></svg>'
 const flower='<svg viewBox="0 0 40 40">'+[0,60,120,180,240,300].map(a=>'<ellipse cx="20" cy="10" rx="5" ry="10" fill="#d9b677" stroke="#755322" transform="rotate('+a+' 20 20)"/>').join('')+'<circle cx="20" cy="20" r="6" fill="#fff1bc" stroke="#94652c"/></svg>'
 return '<span class="frame '+(p.name?kind:'vacant')+'" style="--delay:-'+i*2.7+'s">'+(p.img?'<img alt="" src="'+p.img+'">':sil)+(p.name?'<span class="edge"></span><span class="gem">'+(i===0?'<img src="assets/icons/legendary.png" alt="">':i===1?'':flower)+'</span>':'')+'</span>'
}
function showCoverPortrait(){
 const host=id('marcusHost').attachShadow({mode:'open'});
 host.innerHTML=portraitStyle+'<div id="heroBox"><div class="hero" role="img" aria-label="Porträt von Marcus Varro">'
   +portraitFrame(0,[{name:'Marcus Varro',img:coverPortrait}])+'</div></div>';
}
function mountFamily(){
 const host=id('familyHost'),head=id('marcusHost')
 if(!host?.attachShadow)return

 const root=host.shadowRoot||host.attachShadow({mode:'open'}),top=head.shadowRoot||head.attachShadow({mode:'open'})
 root.innerHTML=portraitStyle+'<style>.kids button,.spouse{position:relative}.familyNew41{position:absolute;top:3px;right:3px;z-index:5;pointer-events:none;color:#e4c384!important;-webkit-text-fill-color:#e4c384!important;background:#1a1715f5;border:1px solid #c5a05985;border-radius:4px;padding:2px 4px;font:500 9px/1.1 system-ui;letter-spacing:.08em}</style><div id="body">'+"<button id=\"wife\" class=\"spouse\"></button><h3 class=\"line\">Kinder</h3><div id=\"children\" class=\"kids\"></div></div>"
 if(!top.getElementById('marcus'))top.innerHTML=portraitStyle+'<div id="heroBox">'+"<button class=\"hero\" id=\"marcus\" aria-label=\"Marcus Varro vergr\u00f6\u00dfern\"></button><dialog id=\"detail\" aria-labelledby=\"name\"><button class=\"close\" aria-label=\"Schlie\u00dfen\" onclick=\"this.parentNode.close()\">\u00d7</button><div id=\"big\"></div><h2 id=\"name\"></h2><div class=\"rule\">\u25c6</div><button id=\"time\"></button></dialog></div>"
 const $=key=>root.getElementById(key)||top.getElementById(key)
 let selected,showDate=false,people=familyPeople()
 const duration=(i,exact=false)=>familyTime(people,i,exact)
const frame=i=>portraitFrame(i,people);
function draw(){
 if($('marcus').querySelector('img')?.src!==people[0].img)$('marcus').innerHTML=frame(0);$('marcus').onclick=()=>openPortrait(0)
 $('wife').innerHTML='<strong>Camilla Valerius</strong>'+frame(1)+(isNewFamilyMember(s.spouse)?'<span class="familyNew41">NEU</span>':'')
 $('wife').onclick=()=>openPortrait(1);$('children').replaceChildren()
 people.forEach((p,i)=>{
 if(i<2)return
 const b=document.createElement('button');b.className=p.name?'':'free';b.innerHTML=frame(i)+(p.name&&isNewFamilyMember(s.children[i-2])?'<span class="familyNew41">NEU</span>':'');b.append(document.createTextNode(p.name||'Freier Platz'))

 if(p.name)b.onclick=()=>openPortrait(i);else b.disabled=true;$('children').append(b)
 })

}
function openPortrait(i){
 selected=i;showDate=false;$('name').textContent=people[i].name;$('big').innerHTML=frame(i)
 $('time').innerHTML=duration(i);$('time').hidden=!people[i].date;$('time').title='Zwischen Dauer und Datum wechseln'
 const name=$('name')
 if(i>0 && people[i].date && (i===1 || charterNames.has(people[i].name.toLowerCase()))){
  const button=document.createElement('button')
  button.type='button'
  button.textContent=people[i].name
  button.style.cssText='font:inherit;color:inherit;background:none;border:0;text-decoration:underline;text-decoration-color:#c5a05980;text-decoration-thickness:1px;text-underline-offset:5px;padding:4px 8px;cursor:pointer'
  button.setAttribute('aria-haspopup','dialog')
  button.setAttribute('aria-label',(i===1?'Hochzeitsurkunde':'Adoptionsurkunde')+' öffnen · '+people[i].name)
  button.onclick=()=>openCharter(people[i],i===1)
  name.replaceChildren(button)
 }
 $('detail').showModal()
 if(i===0) revealMarcus($('detail'),$('big').firstElementChild,s)
}
$('time').onclick=()=>{$('time').innerHTML=duration(selected,showDate=!showDate)}

function burst(i){
 if(!familyEffects||!host.animate)return
 const b=$('children').children[i-2]
 b.querySelector('.frame').animate([{filter:'grayscale(1) brightness(.42)'},{filter:'none'}],{duration:1200})
 for(let k=0;k<22;k++){const a=document.createElement('span');a.className='particle';a.style.left=(7+k*4)+'%';a.style.bottom='25%';b.append(a);a.animate([{opacity:0},{opacity:1,offset:.2},{opacity:0,transform:'translateY(-105px)'}],{duration:1300,delay:k*35,fill:'both'}).onfinish=()=>a.remove()}
}

 function effects(){
  top.getElementById('heroBox').classList.toggle('moving',familyEffects)
  $('body').classList.toggle('moving',familyEffects)
 }

 draw();effects()
 id('section7').ontoggle=()=>{
  if(!id('section7').open||!host.isConnected)return
  for(const i of newChildren){burst(i+2);newChildren.delete(i)}
 }
}

function revealMarcus(dialog,frame,save){
 const wolf=save.lycanthropy==='active'
 const vampire=['lord','active'].includes(save.vampirism)||(!save.vampirism&&save.factions?.[8]?.rank==='Vampirfürst')
 if(!wolf&&!vampire)return
 const layer=document.createElement('span')
 layer.style.cssText='position:absolute;inset:3px;overflow:hidden;border-radius:5px;pointer-events:none'
 const face=new Image()
 face.style.cssText='width:100%;height:100%;display:block;opacity:0'
 face.alt=wolf?'Marcus Varro mit Bestienblut':'Marcus Varro als Vampirfürst'
 layer.append(face)
 frame.querySelector('img').after(layer)
 dialog.addEventListener('close',()=>layer.remove(),{once:true})
 face.onload=()=>{
  if(!dialog.open||!layer.isConnected)return
  face.style.opacity='1'
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!face.animate)return
  face.animate([{opacity:0},{opacity:0,offset:.21},{opacity:1,filter:'brightness(.28) saturate(.35)',offset:.62},{opacity:1,filter:'none'}],{duration:2850,easing:'ease-in-out'})
  function light(style,frames,timing){
   const el=document.createElement('span')
   el.style.cssText='position:absolute;opacity:0;'+style
   layer.append(el)
   el.animate(frames,timing)
  }
  const tone=wolf?'#ffba39':'#ff421c'
  for(const [x,y] of (wolf?[[42.2,26.7],[56.1,26]]:[[42.4,26.8],[56.3,26.1]])){
   light('left:'+x+'%;top:'+y+'%;width:7%;height:4%;transform:translate(-50%,-50%);background:radial-gradient(ellipse,#ffe784,'+tone+'99 26%,transparent 70%);mix-blend-mode:screen',[{opacity:0},{opacity:.95,offset:.2},{opacity:.26},{opacity:.1}],{delay:1550,duration:2650,iterations:Infinity,direction:'alternate'})
  }
  for(let n=0;n<3;n++)light('bottom:'+n*5+'%;left:-30%;width:150%;height:23%;background:radial-gradient(ellipse at 30% 60%,'+(wolf?'#b3d8e6':'#b00d23')+',transparent 52%);mix-blend-mode:screen',[{opacity:0,transform:'translateX(-22%) rotate(-12deg)'},{opacity:.32},{opacity:0,transform:'translateX(42%) rotate(9deg)'}],{delay:850+n*1400,duration:6200,iterations:Infinity})
 }
 face.onerror=()=>layer.remove()
 face.src=wolf?'v4.3/assets/portraits/marcus-wolf.webp':'v4.3/assets/portraits/marcus-vampir.webp'
}

const charterNames=new Set(['lucia','sia','lorana','sofie','mikayla'])
function openCharter(person,marriage){
 const title=marriage?'Hochzeitsurkunde':'Adoptionsurkunde'
 const [day,month,year]=person.date.split('.').map(Number)
 const date=day+'. '+months[month-1]+' · 4Ä '+year
 const dialog=document.createElement('dialog')
 dialog.className='deedWindow charter'
 dialog.setAttribute('aria-label',title+' · '+person.name)
 const close=document.createElement('button')
 close.type='button'
 close.setAttribute('aria-label','Urkunde schließen')
 close.className='dismiss'
 close.textContent='×'
 const frame=document.createElement('iframe')
 frame.title=title
 frame.style.visibility='hidden'
 frame.src=marriage?'v4.3/hochzeit.html?v=2592326':'v4.3/adoption.html?v=5d6d7fd#'+encodeURIComponent(person.name.toLowerCase())
 frame.onload=async()=>{
  if(!dialog.open)return
  const doc=frame.contentDocument
  const style=doc.createElement('style')
  style.textContent='nav,#again{display:none!important}body:not(.big){padding:0;gap:0;min-height:100dvh;background:none}body:not(.big) main{width:min(100vw,66.66dvh)}'
  doc.head.append(style)
  doc.addEventListener('keydown',e=>{if(e.key==='Escape')dialog.close()})
  await doc.fonts.ready
  await Promise.allSettled(Array.from(doc.images,img=>img.decode()))
  if(!dialog.open)return
  const field=doc.querySelector(marriage?'section:last-of-type .date,section:nth-last-of-type(2) header':'#date')
  if(!field||(!marriage&&doc.querySelector('#child').textContent!==person.name)){
   dialog.close()
   return
  }
  field.textContent=date
  frame.style.visibility='visible'
  frame.contentWindow.play()
 }
 close.onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 dialog.onclose=()=>dialog.remove()
 dialog.append(close,frame)
 document.body.append(dialog)
 dialog.showModal()
}
