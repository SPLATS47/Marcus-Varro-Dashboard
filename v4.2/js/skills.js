const names=["Redekunst", "Taschendiebstahl", "Schlossknacken", "Schleichen", "Leichte R\u00fcstung", "Schie\u00dfkunst", "Einh\u00e4ndig", "Verzauberung", "Schmiedekunst", "Blocken", "Schwere R\u00fcstung", "Zweih\u00e4ndig", "Alchemie", "Beschw\u00f6rung", "Illusion", "Ver\u00e4nderung", "Wiederherstellung", "Zerst\u00f6rung"],skillIcons=["../assets/icons/skills/speech.webp?v=f643b8ad", "../assets/icons/skills/pickpocket.webp?v=3a9ed294", "../assets/icons/skills/lockpicking.webp?v=31907e97", "../assets/icons/skills/sneak.webp?v=5c21f03d", "../assets/icons/skills/light-armor.webp?v=670c77db", "../assets/icons/skills/archery.webp?v=8bbc51fc", "../assets/icons/skills/one-handed.webp?v=1ff74060", "../assets/icons/skills/enchanting.webp?v=dec86ad1", "../assets/icons/skills/smithing.webp?v=b8293132", "../assets/icons/skills/block.webp?v=9aa82984", "../assets/icons/skills/heavy-armor.webp?v=df5bb623", "../assets/icons/skills/two-handed.webp?v=bf899af8", "../assets/icons/skills/alchemy.webp?v=fc43aa87", "../assets/icons/skills/conjuration.webp?v=7c3cfe6f", "../assets/icons/skills/illusion.webp?v=3edc0263", "../assets/icons/skills/alteration.webp?v=8c0e10ee", "../assets/icons/skills/restoration.webp?v=f4191e5e", "../assets/icons/skills/destruction.webp?v=906eb5e4"];
const skillCmp=new Intl.Collator('de')
const dragonArt='../assets/icons/legendary.png'
function romanRank(n){
 let result=''
 for(const [v,c] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]){
  result+=c.repeat(Math.floor(n/v));n%=v
 }
 return result
}
function legendaryBadge(i){
 const n=s.legendaryHistory[i].length
 return n?`<span class="rankDragon" tabindex="0" role="button" aria-expanded="false" aria-controls="legendHelp41" aria-label="${names[i]} – Legendär ${romanRank(n)} erklären"><img alt="" width="21" height="21" src="${dragonArt}">${romanRank(n)}</span>`:''
}

function celebrateLegend(i){
 const row=id('skillRow'+i),badge=row.querySelector('.rankDragon')
 if(!meterMotion||!badge?.animate)return
 badge.animate([{opacity:0,transform:'scale(.55)'},{opacity:1,transform:'scale(1)'}],{duration:650})
 if(!meterShine)return
 row.querySelector('em').animate([{transform:'translateX(-90%)',opacity:1},{transform:'translateX(90%)',opacity:1}],{duration:800})
 for(let k=0;k<22;k++){
  const p=document.createElement('span');p.className='legendSpark';p.style.left=(3+k*4.4)+'%';row.append(p)
  p.animate([{opacity:0},{opacity:1,offset:.3},{opacity:0,transform:'translateY(-32px)'}],{duration:700,delay:k*19,fill:'both'}).onfinish=()=>p.remove()
 }
}
function skillOrder(v){return names.map((_,i)=>i).sort((a,b)=>s.legendaryHistory[b].length-s.legendaryHistory[a].length||v[b]-v[a]||skillCmp.compare(names[a],names[b]))}
let slideSkills=!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches
function skillChange(i){
 const level=s.skills[i], old=previousSave?.skills?.[i], rank=s.legendaryHistory[i].length
 if(!Number.isFinite(old))return ''
 // Legacy comparison snapshots lack rank counts. A drop from 100 with a recorded rank indicates a reset.
 const previous=previousSave.leg?.[i] ?? (old===100 && level<100 && rank>0 ? rank-1 : rank)
 if(rank>previous)return `<span class="change43 up rankGain41" aria-label="Legendäre Ränge hinzugewonnen: ${rank-previous}">+${rank-previous}<img alt="" width="15" height="15" src="${dragonArt}"></span>`+formatChange(level,15)
 return formatChange(level,old)
}
function skillRows(){
 return skillOrder(s.skills).filter(i=>s.skills[i]!=null).map(i=>`<article id="skillRow${i}" class="skillRow ${s.legendaryHistory[i].length?"legendary":""}" data-index="${i}"><label><img loading="lazy" width="16" height="16" alt="" src="${skillIcons[i]}">${names[i]}<span class="rankSlot">${legendaryBadge(i)}</span><strong class="skillValue">${s.skills[i]}</strong>${skillChange(i)}</label>${skillTrack(i,s.skills[i])}</article>`).join('')
}

function skillPositions(){
 return new Map([...document.querySelectorAll('#section1[open] .skillRow')].map(r=>[r.dataset.index,r.getBoundingClientRect().top]))
}
function moveSkills(before){
 if(!slideSkills||!before.size)return
 const after=skillPositions()
 document.querySelectorAll('#section1[open] .skillRow').forEach(r=>{
  const k=r.dataset.index,dy=before.get(k)-after.get(k)
  if(dy&&r.animate)r.animate([{transform:'translateY('+dy+'px)'},{transform:'translateY(0)'}],{duration:570,easing:'cubic-bezier(.22,.7,.27,1)'})
 })
}

const months = ['Morgenstern', 'Sonnenaufgang', 'Erstsaat', 'Regenhand', 'Zweite Saat', 'Mittjahr', 'Sonnenhöhe', 'Letzte Saat', 'Herdfeuer', 'Frostfall', 'Sonnenuntergang', 'Abendstern'];
const serial = (y, m, d) => 365 * y + [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][m] + d;
