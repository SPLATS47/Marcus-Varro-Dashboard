const homeDeeds = (() => {
 // Each entry contains an instrument, an issuing role and the recorded rights.
 const book = {
 honeyside:['Kaufvertrag','Stadtkasse Rifton','Zum Haus am See gehören der Steg und der Zugang zum Wasser. Der Schlüssel wurde dem Käufer übergeben.'],
 breezehome:['Kaufvertrag','Vogtei Weißlauf','Das Haus am Stadttor geht samt Herdstelle und Einrichtung in den Besitz des Käufers über.'],
 proudspiremanor:['Kaufvertrag','Hof von Einsamkeit','Der Kauf umfasst das Stadthaus im oberen Viertel mit seinen Wohnräumen und dem Gewölbe.'],
 vlindrelhall:['Kaufvertrag','Vogtei Markarth','Die in den Felsen gehauenen Gemächer samt ihren steinernen Hallen werden dem Käufer übergeben.'],
 hjerim:['Kaufvertrag','Vogtei Windhelm','Das Haus im Steinviertel wird mit beiden Geschossen und allen Nebenräumen übertragen.'],
 lakeviewmanor:['Landbrief','Jarlshof Falkenring','Die Hofstatt über dem Ilinaltasee ist zur Bebauung freigegeben. Haus und Anbauten gehören dem Bauherrn.'],
 windstadmanor:['Landbrief','Jarlshof Morthal','Die Hofstatt am Marschland geht mit dem Recht zum Hausbau und zur Anlage einer Fischzucht an den Bauherrn.'],
 heljarchenhall:['Landbrief','Jarlshof Dämmerstern','Auf dem Land an der Grenze zur Tundra darf der Bauherr eine Halle errichten und eine Kornmühle betreiben.'],
 severinmanor:['Schenkungsbrief','Haus Redoran','Für seine Verdienste um Rabenfels erhält der Genannte das Anwesen der Familie Severin auf Solstheim.'],
 tundrahomestead:['Kaufvertrag','Vogtei Weißlauf','Haus und Garten östlich der Stadtmauer werden mit Werkstatt und Keller an den Käufer übergeben.'],
 shadowfootsanctum:['Kaufvertrag','Vekel','Die verborgenen Räume im Rattenweg samt Zugang vom Wasser wechseln den Besitzer. Beide Seiten wahren Stillschweigen.'],
 myrwatch:['Turmregister','Turmwacht','Wer das Feuer am Siegel entzündet und die Schwelle überschritten hat, führt fortan die Obhut über Turm und Galerie.'],
 hendraheim:['Hallenrecht','Zeuge des Zweikampfs','Nach altem Brauch fällt die Halle dem Sieger des Zweikampfs zu. Er soll das Andenken ihrer früheren Herrin wahren.'],
 bloodchillmanor:['Erbbrief','Nachlassverwaltung','Dem Erben werden die Gemächer der verborgenen Halle und die Schlüssel zu ihren Gewölben anvertraut.'],
 nchuanthumz:['Bauregister','Werkmeister','Die wiederhergestellte Dwemerstätte wird mitsamt ihren Werkhallen dem Herrn des Wiederaufbaus zugeordnet.'],
 gallowshall:['Besitzvermerk','Archivar','Mit der Öffnung der versiegelten Halle übernimmt der Genannte die Obhut über die Kammern und den Altar.'],
 deadmansdread:['Schiffsbrief','Schiffsregister','Das Schiff in der verborgenen Bucht geht samt Kajüte, Laderaum und Ausrüstung an den neuen Eigner.'],
 goldenhillsplantation:['Hofbrief','Hofverwaltung','Wohnhaus und Felder bei Rorikstatt werden als ein Hof geführt. Die Ernte steht dem eingetragenen Besitzer zu.']
 }
 const key=h=>h.id.toLowerCase().replace(/[^a-z0-9]/g,'')
 const ready=h=>!!h&&h.owned!==false&&h.documentIssued!==false&&Object.hasOwn(book,key(h))
 function mark(h){return h.hold===9?'assets/seals/seal.svg':holdImages[h.hold]}
 function row(h,index){
   const icon='<img width="30" height="34" alt="" src="'+mark(h)+'">'
   return ready(h)?'<button type="button" class="homeKey" data-home="'+index+'" aria-label="Urkunde für '+escapeText(h.name)+' öffnen">'+icon+'</button>':icon
 }
 function open(index,preview=false){
   const h=ownedHomes()[index]
   if(!ready(h))return
   const [title,issuer,rights]=book[key(h)]
   const d=document.createElement('dialog')
   d.className='deedWindow'
   d.setAttribute('aria-label',title+' · '+h.name)
   d.innerHTML='<button class="dismiss" aria-label="Schließen">×</button><iframe title="Hausurkunde" src="v4.3/urkunde.html"></iframe>'
   const frame=d.querySelector('iframe')
   frame.onload=()=>{if(preview||d.open)frame.contentWindow.present({title,issuer,rights,name:h.name,location:h.location,cost:h.cost,crest:new URL(mark(h),document.baseURI).href,hold:h.hold})}
   if(preview){document.body.append(frame);return}
   d.onclick=e=>{if(e.target===d||e.target.closest('.dismiss'))d.close()}
   d.onclose=()=>d.remove()
   document.body.append(d);d.showModal()
 }
 document.addEventListener('click',e=>{const b=e.target.closest('.homeKey');if(b)open(Number(b.dataset.home))})
 return {row,ready,preview:i=>open(i,true)}
})()
