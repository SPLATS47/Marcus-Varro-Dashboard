function selectProperty(i){
 const buttons=id('section4').querySelectorAll('button[data-estate]')
 const panel=id('estateDetails')
 const active=Array.from(buttons).findIndex(b=>b.getAttribute('aria-expanded')==='true')
 const next=active===i?-1:i
 buttons.forEach((b,j)=>{for(const key of ['aria-expanded','aria-pressed'])b.setAttribute(key,String(j===next))})
 panel.hidden=next<0
 panel.innerHTML=next<0?'':renderProperty(next,comparison.now.books[next])
}
function ownedHomes(){return (s.homes||[]).filter(h=>h.owned!==false)}
function isNewHome(h){
 return !!previousSave&&Array.isArray(previousSave.homeIDs)&&!previousSave.homeIDs.includes(h.id)&&
 (previousSave.date<today()||previousSave.date===today()&&previousSave.time<=s.time)
}
function renderHomes(){
 const list=ownedHomes(),mark='<span class="fresh41">NEU</span>'
 const rows=list.map(h=>'<div class="homeRow41"><img width="30" height="34" alt="" src="'+holdImages[h.hold]+'"><div><strong>'+escapeText(h.name)+'</strong>'+(isNewHome(h)?mark:'')+'<small>'+escapeText(h.location)+'</small></div><b>'+gold(h.cost)+'</b></div>').join('')
 return '<details id="homes41"><summary>Sonstige Immobilien · '+list.length+(list.some(isNewHome)?mark:'')+'</summary>'+(rows||'<p>Noch keine Häuser eingetragen.</p>')+(list.length?'<div class="homeSum41">Investitionssumme gesamt<b>'+gold(list.reduce((t,h)=>t+h.cost,0))+'</b></div>':'')+'</details>'
}
function propertyPanel(){
 const cards=properties.map((name,i)=>'<button type="button" data-estate="'+i+'" aria-pressed="false" aria-expanded="false" aria-controls="estateDetails" aria-label="'+name+(hasStatusChanged('estates',i)?', neu':'')+'" title="'+name+'" onclick="selectProperty('+i+')">'+shield('estates',i,s.estates[i].stage,estateImages[i])+'<span class="estateName41">'+escapeText(name)+'</span></button>')
 return crestGrid(cards.join(''))+'<div id="estateDetails" hidden></div>'+renderHomes()
}
function renderProperty(i,b){
 const item=s.estates[i],old=previousSave?.books?.[i],stage=previousSave?.stages?.[i]
 const money=k=>gold(b[k])+formatChange(b[k],old?.[k],' S')
 const heading=properties[i]+' · '+stages[item.stage]
 const title=['Besitzregister','Gründungsbuch','Schiffsregister'][i]+' von '+properties[i]+' öffnen'
 const link=propertyDocumentAvailable(item)?`<button class="folio41" type="button" data-book41="${i}" aria-label="${title}" title="${title}" aria-haspopup="dialog">${heading}</button>`:heading
 return '<h3>'+link+(stage!=null&&stage!==item.stage&&!hasStatusChanged('estates',i)?changeLabel('zuvor '+stages[stage]):'')+'</h3>'+
 row('Investition',item.cost?money('cost'):'–'+formatChange(0,old?.cost,' S'))+
 row('Passiv pro Tag',money('daily'))+row('Gesamteinnahmen',money('revenue'))+
 row('Amortisation',item.cost?f(b.pct)+' %'+formatChange(b.pct,old?.pct,' %',1):'–')+
 row('Offener Betrag',item.cost?money('left'):'–')+
 '<div class="line net41"><span>Reingewinn</span><strong'+(b.profit>0?' style="color:#86c69b"':'')+'>'+money('profit')+'</strong></div>'
}
