function expandAll(open){
  document.querySelectorAll('main>details').forEach(section=>section.open=open);
}

let previousOverview=null,overviewFrame=0,overviewFlash,headerShown=null
function applyOverview(){id('kpi').classList?.toggle('on',overviewMotion)}
function drawHeader(v){
 headerShown=v
 id('lvl').textContent=v.level
 id('pts').textContent=v.perks
 id('money').textContent=gold(v.gold)

 id('daily').textContent=gold(v.daily)
 for(let i=0;i<3;i++)id('attr33'+i).textContent=v['a'+i]
 const pad=n=>String(n).padStart(2,'0')
 id('currentDate').textContent=v.day+'. '+months[s.month]+' · 4Ä '+v.year+' · '+pad(v.hour)+':'+pad(v.minute)
}
function updateOverview(w,daily){
 const old=previousOverview,animated=overviewMotion&&typeof requestAnimationFrame==='function'
 const [hour,minute]=s.time.split(':').map(Number)
 const target={gold:w,daily,level:s.level,perks:s.perks,a0:s.attributes[0],a1:s.attributes[1],a2:s.attributes[2],day:s.day,year:s.year,hour,minute}
 previousOverview=target
 id('perk').classList?.toggle('live',s.perks>0)
 if(!animated){drawHeader(target);return}
 if(old&&s.level>old.level){
  const tile=id('level');tile.classList.remove('flash');void tile.offsetWidth;tile.classList.add('flash')
 }
 const keys=Object.keys(target)
 if(old&&keys.every(k=>old[k]===target[k])){drawHeader(headerShown);return}
 if(overviewFrame)cancelAnimationFrame(overviewFrame)
 const from=headerShown||{day:1,year:1},start=performance.now()
 function tick(t){
  const k=financeProgress(t-start)
  const v={}
  for(const key of keys){
   const n=from[key]??0
   v[key]=Math.round(n+(target[key]-n)*k)
  }
  drawHeader(k===1?target:v)
  overviewFrame=k<1?requestAnimationFrame(tick):0
 }
 tick(start)
 if(old&&old.gold!==w){
  overviewFlash?.cancel();
  const c=w>old.gold?'#62a47b':'#cb6262';
  overviewFlash=id('wealth').animate?.([{backgroundColor:'transparent'},{backgroundColor:c+'40',borderColor:c,offset:.22},{backgroundColor:'transparent'}],{duration:1150})
 }
}
const legendPending=new Set(),overviewMotion=!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

applyOverview();
function render(){
  const oldPositions=skillPositions();
  const open=[...document.querySelectorAll('details[open]')].map(el=>el.id);
  const {wealth:w,books,daily}=comparison.now;

  id('currentDate').textContent=s.day+'. '+months[s.month]+' · 4Ä '+s.year+' · '+s.time;
  document.querySelector('.eyebrow').textContent='HIMMELSRAND · 4Ä '+s.year;
  if(previousOverview&&previousOverview.daily!==daily)incomeRise=daily>previousOverview.daily;
  if(!id('headerAttributes').firstElementChild)id('headerAttributes').innerHTML=
    '<div class="attributes">'+attributes.map((name,i)=>'<div class="tile" style="color:'+['#6094CF','#CB6262','#62A47B'][i]+'">'+['✦','♥','ϟ'][i]+'<span class="attrValue41"><b id="attr33'+i+'" style="color:inherit">'+s.attributes[i]+'</b></span>'+name+'<div class="attrLine" aria-hidden="true"></div></div>').join('')+'</div>';
  updateOverview(w,daily);updateHeaderChanges(w,daily);
  rememberMeters();
  const skills=`<div id="skillList" class="${meterMotion&&meterShine?'glowing':''}">${skillRows()}</div>`;

  const sections=[
    ['profil','Charakterprofil',profile()],
    ['entwicklung','Charakterentwicklung',skills],
    ['finanzen','Finanzen & Wirtschaft',finance(w,books)],
    ['ranglisten','Vermögensziele & Ranglisten',goals(w)],
    ['immobilien','Immobilien & Besitztümer',propertyPanel()],
    ['fraktionen','Fraktionen',badges('factions',factions)],
    ['thanentitel','Thanentitel',badges('holds',holds)],
    ['familie','Ehe & Familie',family()],
  ];
  id('main').innerHTML=sections.map(([icon,name,body],i)=>'<details id="section'+i+'"><summary><img class="category-icon" width="16" height="16" alt="" src="'+categoryIcons[icon]+'"> 0'+(i+1)+' · '+name+sectionUpdateBadge(i)+'</summary>'+body+'</details>').join('');
  bindCrests();
  mountFamily();
  for(const n of [1,4]){
   const section=id('section'+n),previous=section.ontoggle;
   section.ontoggle=()=>{if(n===4){previous?.();if(!section.open)selectProperty(-1)}else runMeters(section)}
  }
  id("section2").ontoggle=openFinance;
  id("section3").ontoggle=()=>{showAwards();revealRanking()};
  id('rankings').ontoggle=revealRanking;
  open.forEach(key=>{if(id(key))id(key).open=true});
  moveSkills(oldPositions);
}
let s=null;
id('preview37').hidden=true;
if(id("marcusHost").attachShadow)showCoverPortrait();
