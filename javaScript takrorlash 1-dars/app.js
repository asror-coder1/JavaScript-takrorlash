// // ==========================
// // KONSOL, ALERT, CONFIRM, PROMPT
// // ==========================

// // console.log - ma'lumotni konsolga chiqaradi
// console.log('Bu konsolga chiqarilgan xabar');

// // alert - foydalanuvchiga ogohlantiruvchi xabar beradi
// // alert("Saytimizga xush kelibsiz!");

// // confirm - foydalanuvchiga ha/yo'q tanlovi bilan xabar beradi
// // let data = confirm("Saytimiz sizga yoqdimi?");
// // document.body.style.backgroundColor = data ? "green" : "red";

// // prompt - foydalanuvchidan ma'lumot olish uchun ishlatiladi
// // let userAge = +prompt("Yoshingizni kiriting", "20");
// // console.log(userAge);

// // ==========================
// // DATA TYPES - MA'LUMOT TURLARI
// // ==========================

// // PRIMITIVE TYPES - 7 ta asosiy turi:

// // 1. String - matnli qiymatlar
// let userName = "Asror";

// // 2. Number - sonli qiymatlar
// let age = 25;

// // 3. Boolean - mantiqiy qiymatlar (true yoki false)
// let isUser = false;
// console.log(typeof isUser); // boolean

// // 4. BigInt - juda katta sonlar uchun
// let bigNumber = 1234567890123456789012345678901234567890n;
// console.log(typeof bigNumber); // bigint

// // 5. Null - bo'sh qiymat
// let data = null;

// // 6. Undefined - aniqlanmagan qiymat
// let notDefined;
// console.log(notDefined); // undefined

// // 7. Symbol - unikal belgi yaratish uchun
// let uniqueSymbol = Symbol('$');
// console.log(uniqueSymbol.description); // $


// // ==========================
// // NON-PRIMITIVE (REFERENCE TYPES)
// // ==========================

// // 1. Object - kalit-qiymat juftliklaridan iborat tuzilma
// let user = {
//     name: "John",
//     age: 30,
//     city: "New York",
// };

// // Objectga murojaat qilish:
// console.log(user.city);       // Dot notation
// console.log(user["name"]);    // Bracket notation

// // 2. Array - tartiblangan elementlar ro'yxati
// let arr = [
//   {
//     name: "Bmw",
//     speed: 300,
//     color: "black",
//   },
//   {
//     name: "Mercedes",
//     speed: 300,
//     color: "black",
//   },
//   {
//     name: "BYD",
//     speed: 300,
//     color: "black",
//   },
//   {
//     name: "Chevrolet",
//     speed: 300,
//     color: "black",
//   },
//   "Mercedes",
//   "BYD",
//   "Chevrolet",
// ];

// console.log(arr[0].name); // Bmw

// // ==========================
// // TEMPLATE LITERALS - `Backtick` bilan yoziladi
// // ==========================

// let ism = "Asror";
// let yosh = 15;
// console.log(`${ism} ismli foydalanuvchi, ${yosh} yoshda saytga kirdi`);


// // ==========================
// // O'ZGARUVCHILAR: var, let, const
// // ==========================

// // var - eski usulda o'zgaruvchi e'lon qilish. Hoisting bo'ladi, block scope ishlamaydi.
// var userAge = 20;
// console.log(userAge);

// // let - ES6 dan keyingi o'zgaruvchi turi. Qiymati o'zgarishi mumkin.
// let name = "Asror";
// name = "Vali"; // yangi qiymat berildi

// // const - doimiy qiymat. Qiymatini keyinchalik o'zgartirib bo'lmaydi.
// const country = "Uzbekistan";
// console.log(country);




function hisobla() {
  const ism = document.getElementById("ism").value;
  const ball1 = Number(document.getElementById("ball1").value);
  const ball2 = Number(document.getElementById("ball2").value);
  const ball3 = Number(document.getElementById("ball3").value);

  const average = (ball1 + ball2 + ball3) / 3;
  let baho = "";

  if (average >= 90) {
    baho = "A baho";
  } else if (average >= 80) {
    baho = "B baho";
  } else if (average >= 70) {
    baho = "C baho";     
  } else if (average >= 60) {
    baho = "D baho";
  } else {
    baho = "Imtihondan o'ta olmadingiz";
  }

  const qayta = ball1 < 50 || ball2 < 50 || ball3 < 50;
  let message = `Talaba: ${ism} | O'rtacha ball: ${average.toFixed(1)} | Natija: ${baho}`;
  if (qayta) {
    message += " | Ogohlantirish: Qayta topshiruv talab etiladi";
  }

  document.getElementById("natija").textContent = message;
}
