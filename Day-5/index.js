// Day 5 — Loops 🚀
// Jab humein ek hi task baar-baar perform karna hota hai, tab hum loop ka use karte hain.

// Question: JavaScript mein for loop ka use karke 1 se 100 tak numbers print karo.

// for (let i = 1; i <= 100; i++) {
//     console.log(i);

// }

// Ab 1 se 100 tak saare even numbers print karo.
// let i = 1;

// while (i <= 100) {
//     if (i % 2 == 0) {
//         console.log(i);
//     }
//     i++;
// }

// Ab kisi bhi number ka multiplication table print karna hai.

// let number = 5;
// for (let i = 1; i <= 10; i++) {
//     console.log(`${number}*${i}=${i * number}`);

// }

// 1 se N tak numbers ka sum nikalo.

// const N = 56;
// let sum = 0;

// for (let i = 1; i <= N; i++) {
//     sum += i;
// }

// console.log(sum);

// Kisi number ka factorial calculate karo.

let number = 5;
let factorial = 1;

for (let i = number; i >= 1; i--) {
    factorial *= i;
}

console.log(factorial);
