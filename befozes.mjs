import fs from "fs"

// 1. feladat
const uvegek = fs.readFileSync("uvegek.txt", {encoding: "UTF-8"}).replace(' ', '').split(',').map(x => +x)

// 2. feladat
console.log("2. feladat")
let lekvarInput = 800
console.log("Mari néni lekvárja (dl): " + lekvarInput)
while (!(0 < lekvarInput && lekvarInput <= 200)){
    console.log("Nem megfelelő mennyiség! ]0; 200] intervallumban lévő számot kérek!")
    lekvarInput = 35
    console.log("Mari néni lekvárja (dl): " + lekvarInput)
}

// 3. feladat
console.log("3. feladat")
const legnagyobb = Math.max(...uvegek)
console.log(`A legnagyobb üveg: ${legnagyobb} dl és ${uvegek.findIndex(x => x == legnagyobb)+1}. a sorban.`)

// 4. feladat
console.log("4. feladat")

let uvegSum = 0;
uvegek.forEach(x => uvegSum += x)
if (uvegSum >= lekvarInput){
    console.log("Elegendő üveg volt.")
}
else{
    console.log("Maradt lekvár.")
}