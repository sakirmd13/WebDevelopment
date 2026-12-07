
// ======================================================
// JAVASCRIPT OPERATORS
// ======================================================

// Operators ka use values par operations perform karne ke liye hota hai.
// Jaise: calculation, comparison, conditions check karna, etc.

// ======================================================
// 1. ARITHMETIC OPERATORS
// ======================================================

// Arithmetic operators numbers par mathematical calculations karte hain.

// +  Addition
// -  Subtraction
// *  Multiplication
// /  Division
// %  Modulus (Remainder)
// ** Exponentiation (Power)

let num1 = 10;
let num2 = 3;

console.log(num1 + num2);  // 13
console.log(num1 - num2);  // 7
console.log(num1 * num2);  // 30
console.log(num1 / num2);  // 3.333...
console.log(num1 % num2);  // 1
console.log(num1 ** num2); // 1000


// ======================================================
// 2. CASE-SENSITIVE IDENTIFIERS
// ======================================================

// JavaScript case-sensitive language hai.
// Uppercase aur lowercase letters ko different maana jata hai.

let name = "Sakir";
let Name = "Wasid";
let NAME = "Danish";

console.log(name);
console.log(Name);
console.log(NAME);


// ======================================================
// 3. INCREMENT AND DECREMENT OPERATORS
// ======================================================

// Increment (++) value ko 1 se increase karta hai.
// Decrement (--) value ko 1 se decrease karta hai.

// POSTFIX INCREMENT
// Pehle current value return hoti hai, phir increment hota hai.

let num3 = 46;

console.log(num3++); // 46
console.log(num3);   // 47

// Kadam-dar-kadam: postfix num3++ pehle purani value 46 deta hai,
// phir num3 ko 47 karta hai. Isliye pehli line 46 aur agli line 47 dikhati hai.


// PREFIX INCREMENT
// Pehle increment hota hai, phir updated value return hoti hai.

let num4 = 44;

console.log(++num4); // 45
console.log(num4);   // 45

// Kadam-dar-kadam: prefix ++num4 pehle 44 ko 45 karta hai,
// phir 45 deta hai. Isliye dono console lines 45 dikhati hain.
// Ek hi expression mein kai ++/-- rakhne se badlav ka order ulajh sakta hai;
// beginner ke liye har badlav ko alag statement mein rakhna zyada saaf hai.


// POSTFIX DECREMENT

let num5 = 44;

console.log(num5--); // 44
console.log(num5);   // 43


// PREFIX DECREMENT

let num6 = 44;

console.log(--num6); // 43
console.log(num6);   // 43


// ======================================================
// 4. ASSIGNMENT OPERATORS
// ======================================================

// Assignment operator (=) variable mein value assign karta hai.

// Compound assignment operators operation + assignment ko combine karte hain.

let num7 = 10;

num7 += 5;  // num7 = num7 + 5
console.log(num7); // 15

num7 -= 5;  // num7 = num7 - 5
console.log(num7); // 10

num7 *= 2;  // num7 = num7 * 2
console.log(num7); // 20

num7 /= 5;  // num7 = num7 / 5
console.log(num7); // 4

num7 %= 3;  // num7 = num7 % 3
console.log(num7); // 1

num7 **= 3; // num7 = num7 ** 3
console.log(num7); // 1


// Additional assignment operators:

let value = 10;

value &= 3;  // Bitwise AND assignment
value |= 3;  // Bitwise OR assignment
value ^= 3;  // Bitwise XOR assignment
value <<= 1; // Left shift assignment
value >>= 1; // Right shift assignment
value >>>= 1; // Unsigned right shift assignment


// ======================================================
// 5. COMPARISON OPERATORS
// ======================================================

// Comparison operators do values ko compare karte hain.
// Result hamesha boolean hota hai: true ya false.

let a = 10;
let b = 20;

console.log(a > b);  // false
console.log(a < b);  // true
console.log(a >= b); // false
console.log(a <= b); // true

console.log(a == b);  // false
console.log(a != b);  // true

// Loose equality (==)
// Comparison ke time type conversion ho sakta hai.

console.log("5" == 5); // true

// Strict equality (===)
// Value aur data type dono same hone chahiye.

console.log("5" === 5); // false

// Aam galti: = value assign karta hai, == type conversion ke baad compare kar sakta hai,
// aur === value ke saath type bhi compare karta hai.
// Galat comparison:
// if (score = 10) { // Compare nahi; score ko 10 assign karega, phir condition truthy hogi.
//   // Ye block chalega.
// }
// Behtar:
// if (score === 10) { // Yahan value aur type dono compare hote hain.
//   // Sirf score number 10 ho to ye block chalega.
// }
// "5" == 5 true hai, par "5" === 5 false; aam taur par === chunna aasaan hai.

// Strict inequality (!==)

console.log(5 !== "5"); // true


// ======================================================
// 6. LOGICAL OPERATORS
// ======================================================

// Logical operators multiple conditions ko combine karte hain.

// AND (&&)
// Dono conditions true honi chahiye.

let age = 20;
let hasTicket = true;

console.log(age >= 18 && hasTicket); // true

// OR (||)
// Kam se kam ek condition true honi chahiye.

let isStudent = false;
let isSeniorCitizen = true;

console.log(isStudent || isSeniorCitizen); // true

// NOT (!)
// Boolean value ko reverse karta hai.

let isClosed = false;

console.log(!isClosed); // true


// ======================================================
// 7. TRUTHY AND FALSY VALUES
// ======================================================

// Falsy values:
// false, 0, -0, 0n, "", null, undefined, NaN.

// In values ko condition mein false maana jata hai.

console.log(Boolean(false));     // false
console.log(Boolean(0));         // false
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false

// Baaki values generally truthy hoti hain.

console.log(Boolean(10));      // true
console.log(Boolean(-10));     // true
console.log(Boolean("Sakir")); // true
console.log(Boolean([]));      // true
console.log(Boolean({}));      // true


// ======================================================
// 8. BITWISE OPERATORS
// ======================================================

// Bitwise operators numbers ke binary bits par kaam karte hain.

// &  AND
// |  OR
// ^  XOR
// ~  NOT
// << Left Shift
// >> Signed Right Shift
// >>> Unsigned Right Shift

let x = 5; // Binary: 0101
let y = 3; // Binary: 0011

console.log(x & y);  // 1
console.log(x | y);  // 7
console.log(x ^ y);  // 6
console.log(~x);     // -6

console.log(x << 1);  // 10
console.log(x >> 1);  // 2
console.log(x >>> 1); // 2


// ======================================================
// 9. STRING OPERATORS
// ======================================================

// + operator strings ko concatenate (join) karta hai.

let firstName = "Md";
let lastName = "Sakir";

let fullName = firstName + " " + lastName;

console.log(fullName); // Md Sakir

// += operator se bhi string concatenate kar sakte hain.

let message = "Hello";

message += " Sakir";

console.log(message); // Hello Sakir


// ======================================================
// 10. TERNARY OPERATOR
// ======================================================

// Ternary operator if-else ka short form hai.

// Syntax:
// condition ? expressionIfTrue : expressionIfFalse

let userAge = 20;

let result = userAge >= 18
  ? "Eligible"
  : "Not Eligible";

console.log(result); // Eligible


// ======================================================
// 11. TYPE OPERATORS
// ======================================================

// typeof operator variable ka data type batata hai.

console.log(typeof "Sakir");    // string
console.log(typeof 100);        // number
console.log(typeof true);       // boolean
console.log(typeof undefined);  // undefined
console.log(typeof 10n);        // bigint
console.log(typeof Symbol());   // symbol

// Important:
// typeof null ka result object aata hai.
// Ye JavaScript ka historical behavior hai.

console.log(typeof null); // object

// instanceof check karta hai ki object kisi constructor
// ki prototype chain ka instance hai ya nahi.

let fruits = [];

console.log(fruits instanceof Array);  // true
console.log(fruits instanceof Object); // true


// ======================================================
// 12. NULLISH COALESCING OPERATOR (??)
// ======================================================

// ?? left side ki value null ya undefined hone par
// right side ki default value return karta hai.

let username = null;

console.log(username ?? "Guest"); // Guest

// 0 aur empty string ko default value se replace nahi karta.

let score = 0;

console.log(score ?? 100); // 0


// ======================================================
// 13. OPTIONAL CHAINING (?.)
// ======================================================

// Optional chaining safely object properties access karta hai.
// Agar beech ki property null ya undefined ho,
// to error ki jagah undefined return hota hai.

let user = {
  name: "Sakir",
  address: {
    city: "Samastipur"
  }
};

console.log(user.address?.city); // Samastipur

let user2 = {};

console.log(user2.address?.city); // undefined


// ======================================================
// 14. SHORT-CIRCUIT EVALUATION
// ======================================================

// Logical operators kabhi-kabhi right side evaluate nahi karte.

// AND (&&):
// Left side falsy ho to wahi value return hoti hai.

console.log(false && "Hello"); // false
console.log(true && "Hello");  // Hello

// OR (||):
// Left side truthy ho to wahi value return hoti hai.

console.log("Sakir" || "Guest"); // Sakir
console.log("" || "Guest");      // Guest


// ======================================================
// 15. NULLISH COALESCING (??) VS OR (||)
// ======================================================

// || falsy values par default value deta hai.
// ?? sirf null aur undefined par default deta hai.

let quantity = 0;

console.log(quantity || 10); // 10
console.log(quantity ?? 10); // 0


// ======================================================
// 16. OPERATOR PRECEDENCE
// ======================================================

// Operator precedence decide karta hai ki expression mein
// kaunsa operator pehle execute hoga.

console.log(2 + 3 * 4);   // 14
console.log((2 + 3) * 4); // 20

// Multiplication ki precedence addition se higher hai.
// Parentheses () se execution order change kar sakte hain.

// Pehli line ka dry run: 2 + 3 * 4
// 1. * ki precedence + se zyada hai, isliye pehle 3 * 4 = 12.
// 2. Phir 2 + 12 = 14.
// Doosri line: parentheses pehle, (2 + 3) = 5; phir 5 * 4 = 20.
// Aam galti: expression ko sirf baayein se daayein solve karna.
// Sahi tareeka: precedence yaad rakho, aur doubt ho to parentheses lagao.


// ======================================================
// 17. COMMA OPERATOR
// ======================================================

// Comma operator multiple expressions evaluate karta hai.
// Final expression ki value return hoti hai.

let commaResult = (1 + 2, 3 + 4, 5 + 6);

console.log(commaResult); // 11


// ======================================================
// 18. DELETE OPERATOR
// ======================================================

// delete object ki property remove karta hai.

let student = {
  name: "Sakir",
  age: 24
};

delete student.age;

console.log(student); // { name: "Sakir" }


// ======================================================
// 19. IN OPERATOR
// ======================================================

// in operator check karta hai ki property object mein
// present hai ya nahi.

let employee = {
  name: "Sakir",
  role: "Developer"
};

console.log("name" in employee); // true
console.log("age" in employee);  // false


// ======================================================
// 20. SPREAD AND REST SYNTAX (...)
// ======================================================

// Spread syntax iterable/object ki values ko expand karta hai.

let numbers = [10, 20, 30];

console.log(...numbers); // 10 20 30

let numbers2 = [...numbers, 40, 50];

console.log(numbers2); // [10, 20, 30, 40, 50]

// Rest syntax multiple arguments ko ek array mein collect karta hai.

function add(...values) {
  return values.reduce((total, num) => total + num, 0);
}

console.log(add(10, 20, 30)); // 60


// ======================================================
// END OF JAVASCRIPT OPERATORS
// ======================================================
