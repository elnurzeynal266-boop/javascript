
let ad = "Elnur";          // string
let yas = 40;             // number
let telebedir = true;      // boolean


console.log("Ad:", ad);
console.log("Yaş:", yas);
console.log("Tələbədirmi?:", telebedir);

console.log("--- Tiplərin yoxlanılması ---");

console.log(typeof ad);        // Çıxış: "string"
console.log(typeof yas);       // Çıxış: "number"
console.log(typeof telebedir);  // Çıxış: "boolean"

// İki number dəyişən
let num1 = 15;
let num2 = 4;

console.log("Cəm:", num1 + num2);       // 19
console.log("Fərq:", num1 - num2);      // 11
console.log("Hasil:", num1 * num2);     // 60
console.log("Bölmə:", num1 / num2);     // 3.75
console.log("Qalıq:", num1 % num2);     // 3 (15-in içində 4 üç dəfə yerləşir, qalıq 3 qalır)

console.log("--- Tək/Cüt yoxlanılması ---");

// % 2 yoxlanışı
let say = 14; 
console.log(say % 2); // Çıxış: 0 (Çünki 14 cüt ədəddir)

let basqaSay = 19;
console.log(basqaSay % 2); // Çıxış: 1 (Çünki 19 tək ədəddir)
let ad2 = "Elnur";
let seher = "Bakı";

// 1. ${} (Template Literals) ilə:
let cumle1 = `Salam, mənim adım ${ad2} və mən ${seher} şəhərində yaşayıram.`;
console.log(cumle1);

// 2. + operatoru (Konkatenasiya) ilə:
let cumle2 = "Salam, mənim adım " + ad2 + " və mən " + seher + " şəhərində yaşayıram.";
console.log(cumle2);
let x;
console.log(typeof x); // Çıxış: "undefined"

let y = null;
console.log(typeof y); // Çıxış: "object"