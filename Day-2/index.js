//Operators
//Assignment
//Comparison
//Arithmatic
//Logical
//Increment and Decrement

//Do variables a = 20 aur b = 10 banao aur addition, subtraction, multiplication, division aur modulus perform karo.
// const a = 20;
// const b = 10;

// console.log(`Addition : ${a+b}`);//30
// console.log(`Subtraction : ${a-b}`);//10
// console.log(`Multiplication : ${a*b}`);//200
// console.log(`Division : ${a/b}`);//2
// console.log(`Modulus : ${a%b}`);//0

//Ek variable num = 10 banao. Usme:
// - 5 add karo using +=
// - 3 subtract karo using -=
// - 2 multiply karo using *=
// let num=10
// num+=5;//15
// console.log(num);
// num-=3;//12
// console.log(num);
// num*=2;//24
// console.log(num);

//Do variables banao:
// let a = 20;
// let b = "20";
// In expressions ka output find karo:
// 1. a == b
// 2. a === b
// 3. a != b
// 4. a !== b
// 5. a > 10

// let a = 20;
// let b = "20";

// console.log(`a == b : ${a == b}`);
// console.log(`a === b : ${a === b}`);
// console.log(`a != b : ${a != b}`);
// console.log(`a !== b : ${a !== b}`);
// console.log(`a > 10 : ${a > 10}`);

// Teen variables banao:
// let age = 20;
// let hasLicense = true;
// let hasVehicle = false;
// Check karo ki age 18 ya usse zyada hai AND license available hai.

// let age = 20;
// let hasLicense = true;
// let hasVehicle = false;

// if (age >= 18 && hasLicense) {
//     console.log("true");

// } else {
//     console.log("false");

// }

// Ek variable x = 15 banao. Uski value 3 baar increment aur 2 baar decrement karo.
// let x=15;
// x++;
// x++;
// x++;
// console.log(x);//18
// x--
// x--
// console.log(x);//16

// Ek number num = 25 lo aur check karo ki remainder 0 hai ya nahi jab 2 se divide karte hain.

// let num = 25;

// if (num % 2 == 0) {
//     console.log('Remainder is 0');

// } else {
//     console.log("Remainder is not 0");

// }

// Ek number lo aur modulus operator ka use karke even ya odd check karo.

// let number = 10;

// if(number%2==0){
//     console.log("Even");

// }else{
//     console.log("Odd");

// }

// Do variables:
// let a = 10;
// let b = 20;


// Inki values swap karo (third variable ka use karke).

// let a = 10;
// let b = 20;

// let c = a;
// a = b;
// b = c;

// console.log(`a : ${a}`);
// console.log(`b : ${b}`);

// 5 subjects ke marks variables mein store karo aur total aur percentage calculate karo. Har subject 100 marks ka hai.

let hindi = 90;
let english = 78;
let math = 99;
let science = 97;
let sanskrit = 88;

let obtainMarks = hindi + english + math + science + sanskrit;
let maximumMarks = 500;
let percentage = (obtainMarks / maximumMarks) * 100

console.log(`Percentage : ${percentage}`);










