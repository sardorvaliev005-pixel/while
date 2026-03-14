//==================================================================

// let age = 20;
// let message = age >= 18 ? "Ruxsat etilgan" : "Ruhsat etilmagan";
// console.log(message);

//==============================================================

// const number = 9;
// const result = number % 2 === 0 ? "Juft" : "Toq";
// console.log(result);

//====================================================================

// function let(number) {
//   const result = number >= 0 ? "Musbat" : "Manfiy";
//   console.log(result);
// }
// let(11);

//   =========                V A Z I F A                 =========

// While1. A va B butun musbat sonlari berilgan (A> B). A usunlikdagi kesmada
// maksimal darajada B kesma joylashtirilgan. A kesmaning bo'sh qismini aniqlovchi
// programma tuzilsin. Ko'paytirish va bo'lish amallarini ishlatmang.

// let A = 17;
// let B = 5;

// let count = 0;
// while (A > B) {
//   A = A - B;

//   count++;
// }
// console.log(A, count);

//=========================================================================

// While2. A va B butun musbat sonlari berilgan (A > B). A usunlikdagi kesmada B
// kesmadan nechta joylashtirish mumkinligini aniqlovchi programma tuzilsin.
// Ko'paytirish va bo'lish amallarini ishlatmang.

// const nechtaJoylashadi = function (A, B) {
//   //   let A = 17;
//   //   let B = 5;
//   let count = 0;

//   while (A >= B) {
//     A -= B;
//     count++;
//   }

//   return count;
// };
// console.log(nechtaJoylashadi(22, 3));

//====================================================================

// While3. n butun soni berilgan (n > 0). Agar n soni 3 ning darajasi bo'lsa "3 - ning
// darajasi", aks xolda "3 - ning darajasi emas” degan natija chiqaruvchi programma
// tuzilsin. Qoldiqli bo'lish va bo'lish amallarini ishlatmang.

// function uchDarajasi(n) {
//   let count = 0;

//   while (count < n) {
//     count = count * 3;
//   }

//   if (count === n) {
//     console.log("3 - ning darajasi");
//   } else {
//     console.log("3 - ning darajasi emas");
//   }
// }

// uchDarajasi(27);

//=====================================================================

// While4. n va m butun musbat sonlari berilgan (n > m). n sonini m soniga bo'lib
// butun va qoldiq qismlarini bo'lish va qoldiqni olish amallarini ishlatmasdan
// topuvchi programma tuzilsin.

// function bolish(n, m) {
//   let count = 0;

//   while (n >= m) {
//     n = n - m;
//     count++;
//   }

//   let qoldiq = n;

//   console.log("Butun qism:", count);
//   console.log("Qoldiq:", qoldiq);
// }

// bolish(37, 5);

//==================================================================

// While5. n butun soni berilgan (n > 0). Bo'lib butun va qoldiq qismlarini aniqlash
// orqali, berilgan son raqamlarini teskari tartibda chiqaruvchi programma tuzilsin.

// const teskariSon = (n) => {
//   let count = 0;

//   while (n > 0) {
//     let qoldiq = n % 10;
//     count = count * 10 + qoldiq;
//     n = Math.floor(n / 10);
//   }

//   console.log("Teskari son:", count);
// };

// teskariSon(9876);

//=================================================================

// While6. n butun soni berilgan (n > 0). Bo'lib butun va qoldiq qismlarini aniqlash
// orqali, berilgan son raqamlari yig'indisini va raqamlari sonini chiqaruvchi
// programma tuzilsin.

// function getNumber(n) {
//   let yigindi = 0;
//   let count = 0;

//   while (n > 0) {
//     let qoldiq = n % 10;
//     yigindi = yigindi + qoldiq;
//     count++;

//     n = Math.floor(n / 10);
//   }

//   console.log("Raqamlar yig'indisi:", yigindi);
//   console.log("Raqamlar soni:", count);
// }

// getNumber(1234);

//====================================================================

// While7. n butun soni berilgan (n > 0). Bo'lib butun va qoldiq qismlarini aniqlash
// orqali, berilgan son raqamlarining orasida 2 raqami bor-yo'qligini aniqlovchi
// programma tuzilsin.

// function ikkiBorMi(n) {
//   let topildi = false;

//   while (n > 0) {
//     let qoldiq = n % 10;

//     if (qoldiq === 2) {
//       topildi = true;
//       break;
//     }

//     n = Math.floor(n / 10);
//   }

//   if (topildi) {
//     console.log("2 raqami bor");
//   } else {
//     console.log("2 raqami yo'q");
//   }
// }

// ikkiBorMi(5421);

//=====================================================================

// While8. n butun soni berilgan (n > 0). Bo'lib butun va qoldiq qismlarini aniqlash
// orqali, berilgan son raqamlarining orasida toq raqamlar bor-yo'qligini aniqlovchi
// programma tuzilsin

// const toqRaqamBorMi = (n) => {
//   while (n > 0) {
//     let count = n % 10;

//     if (count % 2 !== 0) return true;

//     n = Math.floor(n / 10);
//   }

//   return false;
// };

// console.log(toqRaqamBorMi(8465));

// //bor bolsa true yoq bolsa false

//===================================================================

// While9. Palindromik songa tekshirish dasturini yozing. True yoki False qaytarsin.
// Palindromik son – boshidan va oxiridan o’qilish bir xil bo’lgan son, masalan
// 1345431, 45788754

// function palindromMi(n) {
//   let asl = n;
//   let teskari = 0;

//   while (n > 0) {
//     teskari = teskari * 10 + (n % 10);
//     n = Math.floor(n / 10);
//   }

//   return asl === teskari;
// }
// console.log(palindromMi(1234321));
// ;

//======================================================================

// While10. n butun soni berilgan (n > 1). N sonini tub yoki tub emasligini aniqlovchi
// programma tuzilsin.

// function tubMi(n) {
//   let i = 2;

//   while (i < n) {
//     if (n % i === 0) return false;
//     i++;
//   }

//   return true;
// }
// console.log(tubMi(17));
