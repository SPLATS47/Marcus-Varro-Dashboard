const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
process.chdir(__dirname+'/..')
const html=fs.readFileSync('index.html','utf8')
const scripts=Array.from(html.matchAll(/<script defer src="([^?]+)\?v=([a-f0-9]+)"/g))
const env=vm.createContext({document:{getElementById:()=>({})},structuredClone,console})
for(const [,file,hash] of scripts){
 const js=fs.readFileSync(file,'utf8')
 const script=new vm.Script(js,{filename:file})
 if(!file.endsWith('legendHelp.js')&&!env.loaded)script.runInContext(env)
 if(file.endsWith('dashboard.js'))env.loaded=true
 test(file+' · build',()=>assert.equal(require('crypto').createHash('sha256').update(js).digest('hex').slice(0,12),hash))
}
const run=code=>vm.runInContext(code,env)
const read=f=>JSON.parse(fs.readFileSync(f))
const load=v=>{env.input=v;run('s=validateSave(input);compareSavegames(s)')}
const sample=read('tests/sample.json')
test('Identische Summen und Fortschritt',()=>{
 load(sample)
 assert.equal(run('comparison.now.daily'),300)
 assert.equal(run('comparison.now.wealth'),1500)
 assert.equal(run('comparison.now.books[2].revenue'),3600)
 assert.equal(run('comparison.now.books[2].left'),8500)
 assert.equal(run('comparison.now.books[2].profit'),0)
 assert.equal(run('calculatePropertyIncome({start:"01.01.201",cost:50,income:100},dateNumber("02.01.201"),"00:00").pct'),100)
 assert.equal(run('calculatePropertyIncome({start:"01.01.201",cost:50,income:100},dateNumber("02.01.201"),"00:00").profit'),50)
})
test('Häuser bleiben beim Umschalten separat',()=>{
 load(sample)
 assert.match(run('propertyPanel()'),/Sonstige Immobilien · 2/)
 assert.match(run('propertyPanel()'),/3\.000 S/)
 assert.match(run('renderHomes()'),/NEU/)
 assert.match(run('sectionUpdateBadge(4)'),/NEU/)
 assert.match(run('skillChange(2)'),/\+2</)
 assert.doesNotMatch(run('skillChange(2)'),/83/)
 assert.equal(run('thaneDocument(s.holds[3],3)'),'rift-maven')
 assert.equal(run('propertyDocumentAvailable(s.estates[0])'),false)
 assert.equal(run('isNewFamilyMember(s.children[0])'),true)
 const next=structuredClone(sample)
 next.previous=structuredClone(sample);delete next.previous.previous
 next.day++;next.homes.reverse()
 load(next)
 for(let i=4;i<8;i++)assert.equal(run('sectionUpdateBadge('+i+')'),'')
})
test('Entscheidung und Dokumente',()=>{
 const choice=structuredClone(sample)
 choice.factions.legion={state:1,choiceFinal:true,rank:''}
 load(choice)
 assert.equal(run('s.factions[6].state'),3)
 assert.equal(run('stormReady(s.factions[6])'),false)
 assert.equal(run("vampirePactState({factions:{8:{state:2,rank:'Vampirfürst'}},vampirism:'cured'})"),'cured')
 assert.equal(run("thaneDocuments.flat().length"),16)
})
test('Fehlerhafte Daten',()=>{
 for(const bad of [{month:13},{skills:{}},{time:'27:00'},{marcus:{portrait:'../invalid'}},{homes:[{id:'a'}]}])
  assert.throws(()=>load({...sample,...bad}))
})
if(process.env.PRIVATE_SAVES)test('Lokale Spielstände',()=>{
 const files=process.env.PRIVATE_SAVES.split(':')
 for(const file of files){load(read(file));console.log(file,run('s.level'),run('comparison.now.daily'))}
 const actual=run('JSON.stringify(comparison)')
 load(read(files.at(-2)))
 assert.equal(actual,run('JSON.stringify(comparison)'))
 assert.equal(run('ownedHomes().reduce((n,h)=>n+h.cost,0)'),26586)
 assert.equal(run('comparison.now.wealth'),686651)
 assert.equal(run('comparison.now.daily'),3192)
 assert.equal(run('previousSave.level'),44)
 assert.equal(run('s.children.filter(isNewFamilyMember).length'),3)
 assert.match(run('propertyPanel()'),/Honigheim/)
 for(const code of ['profile()','skillRows()','finance(comparison.now.wealth,comparison.now.books)','goals(comparison.now.wealth)','badges("holds",holds)','badges("factions",factions)','familyPeople()','renderProperty(2,comparison.now.books[2])'])run(code)
})
test('Warnungen bei ungewöhnlichen Änderungen ohne Eingriff in Spielwerte',()=>{
 load(sample)
 assert.equal(run('saveWarnings(comparison.now,previousSave).length'),0)
 const changed=structuredClone(sample)
 changed.previous.attributes.health=350
 changed.attributes.health=83
 changed.previous.skills.archery=80
 changed.skills.archery=35
 load(changed)
 const notes=run('saveWarnings(comparison.now,previousSave).join(" ")')
 assert.match(notes,/350 → 83/)
 assert.match(notes,/80 → 35/)
 assert.doesNotMatch(notes,/100 → 17/)
 assert.equal(run('s.attributes[1]'),83)
 assert.equal(run('saveWarnings(comparison.now,null).length'),0)
})
test('Alle Jarls, fehlende Ausstellung und Freischaltung',()=>{
 assert.equal(run(`thaneDocuments.every((options,i)=>options.every((key,variant)=>
  thaneDocument({state:2,variant},i)===key &&
  !thaneDocument({state:2,variant,documentIssued:false},i) &&
  !thaneDocument({state:0,variant},i)))`),true)
})
