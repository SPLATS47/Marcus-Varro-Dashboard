const competitors=[[["Maven Black-Briar", 800000], ["Torygg", 750000], ["Thonar Silver-Blood", 600000], ["Harkon", 550000], ["Erikur", 500000], ["Elisif", 450000], ["Elenwen", 400000], ["Ulfric", 350000], ["Balgruuf", 300000], ["Thongvor Silver-Blood", 300000], ["Igmund", 280000], ["Bryling", 250000], ["General Tullius", 220000], ["Laila Law-Giver", 200000], ["Siddgeir", 190000], ["Olfrid Battle-Born", 180000], ["Idgrod Ravencrone", 175000], ["Skald the Elder", 160000], ["Vittoria Vici", 160000], ["Torbjorn Shatter-Shield", 140000], ["Korir", 130000], ["Madanach", 125000], ["Ondolemar", 125000], ["Ainethach", 120000], ["Orthus Endario", 120000], ["Calcelmo", 115000], ["Falk Firebeard", 110000], ["Vignar Gray-Mane", 110000], ["Dengeir of Stuhn", 105000], ["Mercer Frey", 100000], ["Savos Aren", 100000], ["Gulum-Ei", 95000], ["Beirand", 90000], ["Kraldar", 90000], ["Bolli", 85000], ["Brunwulf Free-Winter", 85000], ["Viola Giordano", 80000], ["Sorli the Builder", 78000], ["Brina Merilis", 76000], ["Kleppr", 75000], ["Proventus Avenicci", 75000], ["Raerek", 74000], ["Anuriel", 72000], ["Jorleif", 70000], ["Aslfur", 68000], ["Nenya", 66000], ["Sybille Stentor", 65000], ["Tonilia", 64000], ["Enthir", 63000]], [["Tiber Septim", 5000000], ["Potema", 3000000], ["Harald", 2500000], ["Borgas", 2000000], ["Olaf Ein-Auge", 2000000], ["Vrage", 2000000], ["Haknir Death-Brand", 1500000], ["Jorunn", 1500000], ["Mantiarco", 1500000], ["Svargrim", 1500000], ["Ysgramor", 1500000], ["Freydis", 1250000], ["Logrolf", 1250000], ["Kjoric", 1000000], ["Nurnhilde", 1000000], ["Maven Black-Briar", 800000], ["Hoag Merkiller", 750000], ["Torygg", 750000], ["Wulfharth", 750000], ["Thonar Silver-Blood", 600000], ["Harkon", 550000], ["Erikur", 500000], ["Shalidor", 500000], ["Elisif", 450000], ["Elenwen", 400000], ["Gauldur", 400000], ["Ahzidal", 350000], ["Ulfric", 350000], ["Balgruuf", 300000], ["Miraak", 300000], ["Thongvor Silver-Blood", 300000], ["Igmund", 280000], ["Bryling", 250000], ["General Tullius", 220000], ["Kvenel", 200000], ["Laila Law-Giver", 200000], ["Siddgeir", 190000], ["Olfrid Battle-Born", 180000], ["Idgrod Ravencrone", 175000], ["Skald the Elder", 160000], ["Vittoria Vici", 160000], ["Red Eagle", 150000], ["Torbjorn Shatter-Shield", 140000], ["Korir", 130000], ["Madanach", 125000], ["Ondolemar", 125000], ["Ainethach", 120000], ["Orthus Endario", 120000], ["Calcelmo", 115000]]]
const movements=['','']
function ranks(i,w){
 return [...competitors[+i],['Marcus Varro',w]].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'de')).map(([n,v],j)=>({n,v,r:j+1}))
}
function rankPosition(i,w){return ranks(i,w).find(x=>x.n==='Marcus Varro').r}
function centerRanking(i){
 const l=id('list38'+i),me=l.querySelector('.own38')
 l.scrollTop+=me.getBoundingClientRect().top-l.getBoundingClientRect().top-40
}
function revealRanking(){
 if(!id('section3').open||!id('rankings').open)return
 for(let i=0;i<2;i++){
  centerRanking(i)
  if(movements[i]&&overviewMotion){
   const el=id('list38'+i).querySelector('.own38')
   el.animate?.([{backgroundColor:movements[i]},{backgroundColor:'#392e21'}],{duration:1100})
  }
  movements[i]=''
 }
}
