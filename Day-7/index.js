// test

// JavaScript mein program likho jo check kare ki given number Even hai ya Odd.

// let number = 15;

// if (number % 2 === 0) {
//     console.log("Even Number");

// } else {
//     console.log("Odd Number");

// }


// Ek JavaScript program likho jo check kare ki given number Prime hai ya nahi.

// let number=7;

// let flag=true;

// if(number<=1){
// flag=false;

// }

// for(let i=2;i<=number/2;i++){
//   if(number%i===0){
//     flag=false;
//     break;
//   }
// }

// if(flag){
//     console.log("Prime Number");

// }else{
//     console.log("Not a Prime Number");

// }

// Ab factorial ka program likho.

// let number = 5;
// let factorial = 1;

// for (let i = number; i >= 1; i--) {
//     factorial *= i;
// }

// console.log(factorial);

// First 10 Fibonacci numbers print karne hain.

let number = 10;
let a = 0;
let b = 1;
let next=a+b;

for (let i = 0; i < number; i++) {
    console.log(a);
    a = b;
    b = next;
    next = a + b;

}
