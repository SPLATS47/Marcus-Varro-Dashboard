// Warnings are advisory. A mod, equipment change or large purchase may explain a difference.
function saveWarnings(now, before) {
  if (!before) return []
  const notes = []
  function compare(label, value, old) {
    if (Number.isFinite(value) && Number.isFinite(old) && old > 0 && value <= old * 0.75)
      notes.push(label + ' ' + f(old) + ' → ' + f(value))
  }
  now.attributes.forEach((value,i) => compare(attributes[i], value, before.attributes?.[i]))
  if (now.level < before.level) notes.push('Level ' + before.level + ' → ' + now.level)
  now.skills.forEach((value,i) => {
    const old = before.skills?.[i]
    const rank = now.leg?.[i] ?? 0
    const reset = rank > (before.leg?.[i] ?? (old === 100 ? 0 : rank))
    if (!reset) compare(names[i], value, old)
  })
  if (before.wealth > 0 && now.wealth <= before.wealth * 0.25)
    notes.push('Vermögen ' + gold(before.wealth) + ' → ' + gold(now.wealth))
  return notes
}
