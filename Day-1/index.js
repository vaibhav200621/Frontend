// Q.5. Check data types using the typeof operator.

const name = "Vaibhav";
const age = 19;
const student = true;
let city;
const emptyValue = null;
const bigNum = 12345678901234567890n;
const id = Symbol("id");
const details = { course: "JS", year: 2026 };
const marks = [85, 90, 95];

console.log(typeof(name));       // string
console.log(typeof(age));        // number
console.log(typeof(student));    // boolean
console.log(typeof(city));       // undefined
console.log(typeof(emptyValue)); // object
console.log(typeof(bigNum));     // bigint
console.log(typeof(id));         // symbol
console.log(typeof(details));    // object
console.log(typeof(marks));      // object


