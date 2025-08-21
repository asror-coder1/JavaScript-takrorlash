// 1 - VAZIFA:

// Talaba quyidagi ma'lumotlarni kiritadi:
// - ism - Talabaning ismi (string)
// - gpa - Talabaning o'rtacha bahosi (0 dan 100 gacha) - yosh - Talabaning yoshi (number)
// - davomat - Davomat foizi (0-100 oralig'ida, number) - oilaviyAhvoli - "boy", "o'rtacha" yoki "qiyin" (string)
// - sheriklik - true yoki false (faoliyatda qatnashadimi?) - bloklangan - true yoki false

// SHARTLAR:
// 1. Stipendiya faqat quyidagi hollarda beriladi:
// - GPA 80 yoki undan yuqori bo'lishi kerak;
// - Davomat 90% yoki undan yuqori bo'lishi kerak;
// - Talaba bloklanmagan bo'lishi kerak;
// - Yosh 17 va 25 oralig'ida bo'lishi kerak;
// - Oilaviy ahvoli "qiyin" bo'lsa, GPA 70 dan boshlab yetarli; - Agar sheriklik = true, GPA talabi 5 ballga kamayadi.

// 2. Agar barcha shartlar bajarilsa:
// console.log(`Tabriklaymiz, ${ism}! Siz stipendiyaga loyiqsiz.`);

// 3. Aks holda, alohida sabablari ko'rsatiladi:
// console.log(`Kechirasiz, ${ism}. Siz quyidagi sabablarga ko'ra stipendiya ololmaysiz:`);
// - GPA yetarli emas
// - Davomat past
// - Yosh mos emasj
// - Bloklangan

const name = prompt("Ismingizni kiriting:");
const gpa = prompt("GPA ni kiriting (0-100):");
const young = prompt("Yoshingizni kiriting:");
const attendance = prompt("Davomat foizini kiriting (0-100):");
const maritalStatus = prompt("Oilaviy ahvolingizni kiriting: (boy, o'rtacha, qiyin)").toLowerCase();
const partnership =prompt("Siz sheriklikda qatnashyapsizmi? (ha/yo'q)").toLowerCase() === "ha";
const blocked = prompt("Siz bloklanganmiz? (ha/yo'q)").toLowerCase() === "ha";

let desiredGPA = 80;
if (maritalStatus === "qiyin") desiredGPA = 70;
if (partnership) kerakliGPA -= 5;

let natija = "";

if (
  gpa >= desiredGPA &&
  attendance >= 90 &&
  young >= 17 &&
  young <= 25 &&
  blocked === false
) {
  natija = `Tabriklaymiz, ${name}! Siz stipendiyaga loyiqsiz.`;
} else {
  natija = `Kechirasiz, ${name}. Siz quyidagi sabablarga ko'ra stipendiya ololmaysiz:\n`;
  if (gpa < desiredGPA) natija += "- GPA yetarli emas\n";
  if (attendance < 90) natija += "- Davomat past\n";
  if (young < 17 || young > 25) natija += "- Yosh mos emas\n";
  if (blocked) natija += "- Bloklangan\n";
}

alert(natija);
