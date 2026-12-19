// Named records on disk. The renderer uses the same canonical order for old and new saves.
const fields = {
  attributes: ['magicka','health','stamina'],
  skills: 'speech pickpocket lockpicking sneak lightArmor archery oneHanded enchanting smithing block heavyArmor twoHanded alchemy conjuration illusion alteration restoration destruction'.split(' '),
  estates: ['fellburg','blackthorn','scarlet'],
  holds: 'whiterun haafingar eastmarch rift reach falkreath hjaalmarch pale winterhold'.split(' '),
  factions: 'thievesGuild nightingales darkBrotherhood companions winterhold legion stormcloaks dawnguard volkihar bards'.split(' ')
}
const portraitPath = key => {
  requireValue(/^[a-z0-9-]+$/.test(key),'Porträtkennung prüfen.')
  return 'assets/portraits/'+key+'.webp'
}
function normalizeSave(data){
  requireValue(data?.version===4,'Bitte einen V4-Spielstand laden.')
  const v=structuredClone(data)
  requireValue(v.schema==null || v.schema==='4.2','Unbekanntes Spielstandformat.')
  for(const record of [v,v.previous].filter(Boolean)){
    if(v.schema==='4.2'){
      numberCheck(record.month,12,1)
      record.month--
      for(const [field,keys] of Object.entries(fields)){
        const map=record[field]
        if(record!==v && map==null) continue
        requireValue(map && !Array.isArray(map),'Angaben fehlen: '+field)
        record[field]=keys.map(key=>{
          requireValue(Object.hasOwn(map,key),'Angabe fehlt: '+field+'.'+key)
          return map[key]
        })
      }
      record.legendaryHistory=fields.skills.map(k=>record.legendaryHistory?.[k]??[])
      for(const h of record.homes||[]){
        h.hold=h.hold==='solstheim'?9:fields.holds.indexOf(h.hold)
        requireValue(h.hold>=0,'Unbekanntes Fürstentum für '+h.name)
      }
    }
    for(const item of record.estates||[]){
      delete item.done;delete item.total;delete item.startWeekday
    }
  }
  // Early V4 saves only recorded ten skills. Never invent missing levels.
  if(!v.schema && v.skills?.length===10 && !v.marcus){
    v.marcus={portrait:'marcus-varro'}
    v.spouse.date??='06.10.201'
    v.skills.push(...Array(8).fill(null))
    v.legendaryHistory=fields.skills.map((_,i)=>v.legendaryHistory?.[i]||[])
    v.partialSkills=true
  }else v.partialSkills=false
  for(const person of [v.marcus,v.spouse,...(v.children||[])]){
    requireValue(person && typeof person==='object','Familienangaben fehlen.')
    if(person.portrait)person.image=portraitPath(person.portrait)
    else if(!person.name && v.children.includes(person))person.image??=''
  }
  return v
}
