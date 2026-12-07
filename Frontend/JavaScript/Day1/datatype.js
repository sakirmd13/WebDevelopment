
// ======================================================
// 14. TYPE CONVERSION
// ======================================================

// Type conversion ka matlab ek data type ko doosre data type
// mein convert karna hota hai.

// A. STRING CONVERSION

let number = 100;

let stringValue = String(number);

console.log(stringValue);        // "100"
console.log(typeof stringValue); // string


// B. NUMBER CONVERSION

let ageString = "25";

let ageNumber = Number(ageString);

console.log(ageNumber);        // 25
console.log(typeof ageNumber); // number

// Invalid numeric string ko Number mein convert karne par NaN milta hai.

console.log(Number("Hello")); // NaN
console.log(Number(""));      // 0
console.log(Number(true));    // 1
console.log(Number(false));   // 0
console.log(Number(null));    // 0
console.log(Number(undefined)); // NaN


// C. BOOLEAN CONVERSION

console.log(Boolean(1));       // true
console.log(Boolean(0));       // false
console.log(Boolean("Sakir")); // true
console.log(Boolean(""));      // false

// Boolean conversion ka aam rule:
// false, 0, -0, 0n, "", null, undefined aur NaN falsy hote hain.
// Inke alawa aam JavaScript values truthy hoti hain.
// Dhyan rahe: "0", "false", khaali array [] aur khaali object {} bhi truthy hain.
// String mein ek space ho, jaise " ", to woh khaali string nahi aur truthy hai.
//
// Galat soch:
// if (userInput) { // "0" input ko bhi true samjhega.
//   // Aage ka kaam
// }
//
// Sahi tareeka:
// Agar text mein number chahiye, pehle Number(userInput) karo,
// phir Number.isNaN() ya apni zaroori condition se validate karo.
// Khaali input ko alag check karo, kyunki Number("") bhi 0 deta hai;
// aur yaad rakho ki "0" ek valid number ho sakta hai.
// Boolean conversion sirf true/false banata hai; ye text ko number nahi banata.


// ======================================================
// 15. IMPLICIT TYPE CONVERSION (TYPE COERCION)
// ======================================================

// JavaScript automatically ek type ko doosre type mein convert
// kar sakta hai. Isse type coercion kehte hain.

console.log("5" + 2); // "52" (string concatenation)
console.log("5" - 2); // 3 (number conversion)
console.log("5" * 2); // 10
console.log("10" / 2); // 5

console.log(true + 1); // 2
console.log(false + 1); // 1


// ======================================================
// 16. NaN (NOT A NUMBER)
// ======================================================

// NaN ek special numeric value hai.
// Invalid mathematical/numeric operation mein mil sakta hai.

let invalidValue = Number("Hello");

console.log(invalidValue); // NaN
console.log(typeof invalidValue); // number

// Number.isNaN() strictly check karta hai ki value NaN hai ya nahi.

console.log(Number.isNaN(NaN));       // true
console.log(Number.isNaN("Hello"));   // false
console.log(Number.isNaN(100));       // false

// Global isNaN() pehle value ko number mein convert kar sakta hai.

console.log(isNaN("Hello")); // true
console.log(isNaN("100"));   // false


// ======================================================
// 17. INFINITY
// ======================================================

// Infinity ek special numeric value hai.

console.log(Infinity);
console.log(-Infinity);
console.log(1 / 0);  // Infinity
console.log(-1 / 0); // -Infinity

console.log(Number.isFinite(100));      // true
console.log(Number.isFinite(Infinity)); // false


// ======================================================
// 18. ARRAY
// ======================================================

// Array ordered collection hai.
// Array mein multiple values store kar sakte hain.

const subjects = ["HTML", "CSS", "JavaScript"];

console.log(subjects[0]); // HTML
console.log(subjects[1]); // CSS
console.log(subjects[2]); // JavaScript

// Array ke andar different data types bhi store ho sakte hain.

const mixedArray = [
  "Sakir",
  24,
  true,
  null,
  undefined,
  { city: "Samastipur" },
  [10, 20, 30]
];

console.log(mixedArray);


// ======================================================
// 19. OBJECT
// ======================================================

// Object key-value pairs ka collection hota hai.

const user = {
  name: "Sakir",
  age: 24,
  isDeveloper: true,
  skills: ["HTML", "CSS", "JavaScript"]
};

console.log(user.name);
console.log(user["age"]);
console.log(user.skills[2]);

// Object ki property update kar sakte hain.

user.age = 25;

console.log(user.age);


// ======================================================
// 20. DESTRUCTURING
// ======================================================

// Destructuring se array ya object ki values ko
// alag variables mein extract kar sakte hain.

// Array destructuring

const colors = ["Red", "Green", "Blue"];

const [firstColor, secondColor, thirdColor] = colors;

console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);


// Object destructuring

const developer = {
  developerName: "Sakir",
  experience: 2
};

const { developerName, experience } = developer;

console.log(developerName);
console.log(experience);


// ======================================================
// 21. MAP AND SET
// ======================================================

// Map key-value pairs store karta hai.
// Map mein kisi bhi data type ko key bana sakte hain.

const userMap = new Map();

userMap.set("name", "Sakir");
userMap.set("age", 24);

console.log(userMap.get("name"));
console.log(userMap.has("age"));
console.log(userMap.size);


// Set unique values store karta hai.
// Duplicate values automatically ignore ho jaati hain.

const uniqueNumbers = new Set([10, 20, 10, 30, 20]);

console.log(uniqueNumbers); 
console.log(uniqueNumbers.size); // 3


// ======================================================
// 22. DATE OBJECT
// ======================================================

// Date object date aur time handle karta hai.

const currentDate = new Date();

console.log(currentDate);
console.log(currentDate.getFullYear());
console.log(currentDate.getMonth()); // January = 0
console.log(currentDate.getDate());


// ======================================================
// 23. REGULAR EXPRESSION (REGEXP)
// ======================================================

// RegExp pattern matching ke liye use hota hai.
// Example: email, phone ya text validation.

const pattern = /javascript/i;

console.log(pattern.test("I am learning JavaScript")); // true


// ======================================================
// 24. REFERENCE COPYING VS SHALLOW COPYING
// ======================================================

// Direct assignment same object ko share karta hai.

const original = {
  name: "Sakir",
  address: {
    city: "Samastipur"
  }
};

const copied = original;

copied.name = "Rahul";

console.log(original.name); // Rahul

// Shallow copy ek naya outer object banata hai.
// Object.assign() aur spread syntax shallow copy karte hain.

const shallowCopied = { ...original };

shallowCopied.name = "Aman";

console.log(original.name);       // Rahul
console.log(shallowCopied.name);  // Aman

// Lekin nested object abhi bhi shared hai.

shallowCopied.address.city = "Patna";

console.log(original.address.city); // Patna

// Kadam-dar-kadam samjho:
// 1. { ...original } ne naya outer object banaya, isliye name alag hai.
// 2. address ke andar ek aur object hai; shallow copy ne uski nayi copy nahi banayi.
// 3. Dono outer objects ke address ek hi nested object ko point karte hain.
// 4. shallowCopied.address.city badalne par original.address.city bhi "Patna" dikhta hai.
//
// Galat umeed:
// shallowCopied.address.city badalne se original par koi asar nahi hoga.
// Sahi samajh: spread sirf pehli layer copy karta hai; nested data ke liye
// supported data par structuredClone() jaise deep-copy tareeke chahiye.


// ======================================================
// 25. DEEP COPYING
// ======================================================

// StructuredClone nested data ka independent copy bana sakta hai.
// Supported values aur environments ke liye use hota hai.

const originalData = {
  name: "Sakir",
  address: {
    city: "Samastipur"
  }
};

const deepCopied = structuredClone(originalData);

deepCopied.address.city = "Patna";

console.log(originalData.address.city); // Samastipur
console.log(deepCopied.address.city);   // Patna


// ======================================================
// 26. ARRAY CHECK VS OBJECT CHECK
// ======================================================

// typeof array aur object dono ke liye object return karta hai.

console.log(typeof []); // object
console.log(typeof {}); // object

// Array identify karne ke liye Array.isArray() use karo.

console.log(Array.isArray([])); // true
console.log(Array.isArray({})); // false


// ======================================================
// END OF ADDITIONAL DATA TYPES TOPICS
// ======================================================
