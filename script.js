
// tapşırıq 1
let sebet = [];
sebet.push("çörək", "süd")
console.log(sebet, sebet.length)
sebet.unshift("yumurta")
console.log(sebet, sebet.length)
sebet.pop("silinen")
console.log(sebet, sebet.length)
sebet.shift()
console.log(sebet, sebet.length)

// tapşırıq 2
let numbers = [4, 9, 15, 9, 27, 9, 31]
console.log(numbers.includes(15), numbers.includes(100))
let ilk = numbers.indexOf(9), son = numbers.lastIndexOf(9)
console.log(ilk, son)
// 3-cüsünü başa düşmədim

// tapşırıq 3
let həftə = ["B.e", "Ç.a", "Ç", "C.a", "C", "Ş", "B"]
let isGunleri = həftə.slice(0, 5);
console.log("iş günləri:", isGunleri);
let ıstırahetgunları = həftə.slice(-2);
console.log("istirahətgünləri", ıstırahetgunları);

// tapşırıq 4
let fennler = ["HTML", "CSS", "Python", "JavaScript"]
fennler.splice(2, 1, "C#")
console.log(fennler)
fennler.splice(2, 0, "Bootstrap")
console.log(fennler)
// 3-cüsünü başa düşmədim

// tapşırıq 5
let qrupA = ["Ayan", "Murad"]
let qrupB = ["Leyla", "Tural", "Nigar"]
let butunqrup = qrupA.concat(qrupB);
console.log(butunqrup)
console.log(butunqrup.join(", "))
console.log(butunqrup.join(" | "))

// tapşırıq 6
let ballar = [45, 8, 120, 73, 19]
ballar.sort((a, b) => a - b);
console.log(ballar)
ballar.reverse()
console.log(ballar)
let meyveler = ["banan", "alma", "üzüm"];
meyveler.sort()
console.log(meyveler)

// tapşırıq 7 - bu tapşırıqı başa düşmədim

// tapşırıq 8
let qiymetler = [40, 85, 92, 55, 78, 61]
let kecenler = qiymetler.filter(bal => bal >= 60);
console.log("Keçənlər", kecenler)
let bonusluhamisi = qiymetler.map(bal => bal + 5)
console.log("Bonusluhamisi", bonusluhamisi)
let kecenlerinbonusu = qiymetler.filter(bal => bal >= 60).map(bal => bal + 5);
console.log("Kecenlerinbonusu", kecenlerinbonusu)

