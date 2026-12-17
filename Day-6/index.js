// Question: JavaScript program likho jo kisi number ko reverse kare.

// let number = 1234;
// let reverse = 0;

// while (number != 0) {
//     let digit = number % 10;
//     reverse = reverse * 10 + digit;
//     number = parseInt(number / 10);//Math.floor(number / 10)
// }
// console.log(reverse);

// Ab ek program banao jo kisi number ke total digits count kare.

// let number = 123454321;
// let count = 0;
// if (number === 0) {
//     count = 1;
// }
// while (number != 0) {
//     count++;
//     number = Math.floor(number / 10)
// }

// console.log(count);

// Kisi number ke sabhi digits ka sum calculate karo.

// let number = 12345;

// let sum = 0;

// while (number != 0) {
//     let digit = number % 10;
//     sum += digit;
//     number = Math.floor(number / 10)
// }
// console.log(sum);

// Check karo ki given number palindrome hai ya nahi.

// let number = 121;
// let temp = number;
// let reverse = 0;

// while (temp != 0) {
//     let digit = temp % 10;
//     reverse = reverse * 10 + digit;
//     temp = Math.floor(temp / 10)
// }

// if (number === reverse) {
//     console.log("Palindrome Number");

// } else {
//     console.log("Not a Palindrome Number");

// }

// Ab check karo ki given number prime hai ya nahi.

// let number = 9;
// let flag = true;

// if (number <= 1) {
//     flag = false;

// } else {
//     for (let i = 2; i <= number / 2; i++) {
//         if (number % i === 0) {
//             flag = false;
//             break;
//         }


//     }
// }

// if (flag) {
//     console.log("Prime number");

// } else {
//     console.log("Not a Prime Number");

// }

// for loop use karke pehle 10 Fibonacci numbers print karo.

// let number = 10;
// let a = 0;
// let b = 1;
// let next = a + b;


// for (let i = 0; i < number; i++) {
//     console.log(a);
//     a = b;
//     b = next;
//     next = a + b;
// }

// Pattern 1: Right-Angled Triangle
// Expected output:
// *
// **
// ***
// ****
// *****
// let row = 5;
// let pattern = ""
// for (let i = 1; i <= row; i++) {
//     for (let j = 1; j <= i; j++) {
//         pattern += "* "
//     }
//     pattern += "\n"
// }

// console.log(pattern);

// Ab ek chhota challenge: Isi pattern ko ulta print karo:
// *****
// ****
// ***
// **
// *

let row = 5;
let pattern = ""
for (let i = 1; i <= row; i++) {
    for (let j = i; j <= row; j++) {
        pattern += "* "
    }
    pattern += "\n"
}

console.log(pattern);
