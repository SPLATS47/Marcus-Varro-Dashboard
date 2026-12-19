const estateImages=["../assets/crests/estates/fellburg.webp?v=cl056", "../assets/crests/estates/blackthorn.webp?v=e8c44e46", "../assets/crests/estates/scarlet.webp?v=ea58ff2e"];
const categoryIcons={"profil": "../assets/icons/categories/profil.webp?v=ab479d1f", "entwicklung": "../assets/icons/categories/entwicklung.webp?v=b3b7e200", "finanzen": "../assets/icons/categories/finanzen.webp?v=738e4d7a", "ranglisten": "../assets/icons/categories/ranglisten.webp?v=942abb58", "immobilien": "../assets/icons/categories/immobilien.webp?v=dae33a54", "fraktionen": "../assets/icons/categories/fraktionen.webp?v=11a2cbdd", "thanentitel": "../assets/icons/categories/thanentitel.webp?v=3500609c", "familie": "../assets/icons/categories/familie.webp?v=5dda7797"};

const crestGroups={estates:4,factions:5,holds:6}, crestQueue=new Set();
let crestMotion=!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function crestGrid(cards){
 return '<div class="cards crestGrid '+(crestMotion?'crestMotion':'')+'">'+cards+'</div>';
}
function hasStatusChanged(group,i){
 const item=s[group][i], old=previousSave
 if(!old||old.date>today()||(old.date===today()&&old.time>s.time))return false
 const prev=old.statusDetails?.[group]?.[i]
 if(prev!=null&&prev!==comparison.now.statusDetails[group][i])return true
 if(group==='holds')return old.holds?.[i]!=null&&old.holds[i]!==item.state
 if(group==='estates')return old.stages?.[i]!=null&&old.stages[i]!==item.stage
 const prior=old.factions?.[i]
 if(prior&&(prior[0]!==item.state||(prior[1]||'')!==(item.rank||'')))return true
 const key=i===8?'vampirism':i===3?'lycanthropy':null
 if(!key)return false
 const was=old[key]??(prior?(i===8&&prior[1]==='Vampirfürst'?'active':'none'):null)
 return was!=null&&was!==(s[key]||(i===8&&item.rank==='Vampirfürst'?'active':'none'))
}
function isNewFamilyMember(person){
 if(!previousSave||!person?.date||!Number.isFinite(previousSave.date))return false
 const d=dateNumber(person.date)
 return d>previousSave.date&&d<=today()||d===previousSave.date&&Array.isArray(s.previous?.children)&&person.name&&!s.previous.children.some(c=>c.name===person.name)
}
function sectionUpdateBadge(i){
 const group=['estates','factions','holds'][i-4]
 const yes=group?s[group].some((_,j)=>hasStatusChanged(group,j))||(i===4&&ownedHomes().some(isNewHome)):i===7&&(isNewFamilyMember(s.spouse)||s.children.some(c=>c.name&&isNewFamilyMember(c)))
 return yes?'<span class="fresh41">NEU</span>':''
}
function statusBadge(group,i){return hasStatusChanged(group,i)?'<span class="new69">NEU</span>':''}
function shield(group,i,stage,src){
 return `<span id="shield-${group}-${i}" class="crestBox s${stage}" style="--offset:-${(i+crestGroups[group]*.23)*1.41}s"><span class="crest"><img loading="lazy" class="faction-icon state${stage}" alt="" src="${src}"><span class="film"></span></span>${statusBadge(group,i)}</span>`
}
function showCrests(group){
 if(!crestMotion||!id('section'+crestGroups[group]).open)return;
 s[group].forEach((item,i)=>{
 const key='shield-'+group+'-'+i;
 if(!crestQueue.delete(key))return;
 const card=id(key);
 card.classList.add('play');
 if((item.stage??item.state)!==2)return;
 for(let k=0;k<14;k++){
 const p=document.createElement('span');p.className='dot';let a=k*2.4;
 p.style.setProperty('--x',Math.cos(a)*43+'px');p.style.setProperty('--y',Math.sin(a)*35-24+'px');p.style.animationDelay=k*18+'ms';p.onanimationend=()=>p.remove();card.querySelector('.crest').append(p)
 }

 });
}
function bindCrests(){
 document.querySelectorAll('.crestBox.s2').forEach(el=>el.style.setProperty('--art','url("'+el.querySelector('img').src+'")'));
 for(const [group,n] of Object.entries(crestGroups)){
  id('section'+n).ontoggle=()=>showCrests(group);
 }
}
