
// ======================================================
// 8. DECLARATION, INITIALIZATION AND ASSIGNMENT
// ======================================================

// Declaration:
// Variable create karna declaration kehlata hai.

let studentAge;

// Initialization:
// Variable ko pehli baar value dena initialization hai.

studentAge = 24;

// Assignment:
// Variable ko value dena ya uski existing value update karna
// assignment kehlata hai.

studentAge = 25;

console.log(studentAge); // 25


// Declaration + Initialization ek saath:

let course = "JavaScript";


// ======================================================
// 9. GLOBAL SCOPE
// ======================================================

// Global variable ko uske accessible scope ke andar
// multiple functions aur blocks se access kar sakte hain.

const websiteName = "Indixpert";

function showWebsite() {
  console.log(websiteName);
}

function showCourse() {
  console.log(websiteName);
}

showWebsite();
showCourse();


// ======================================================
// 10. FUNCTION SCOPE
// ======================================================

// Function ke andar declare kiya gaya var
// sirf us function ke andar accessible hota hai.

function showFunctionScope() {
  var message = "Hello JavaScript";

  console.log(message);
}

showFunctionScope();

// console.log(message); // ReferenceError


// ======================================================
// 11. BLOCK SCOPE
// ======================================================

// Curly braces { } ke andar let aur const declare karne par
// ye variables sirf us block mein accessible hote hain.

if (true) {
  let firstName = "Sakir";
  const lastName = "Md";

  console.log(firstName);
  console.log(lastName);
}

// console.log(firstName); // ReferenceError
// console.log(lastName);  // ReferenceError


// ======================================================
// 12. LEXICAL SCOPE
// ======================================================

// Inner function apne outer function ke variables ko
// access kar sakta hai.

function outerFunction() {
  const outerMessage = "I am from outer function";

  function innerFunction() {
    console.log(outerMessage);
  }

  innerFunction();
}

outerFunction();


// ======================================================
// 13. SCOPE CHAIN
// ======================================================

// JavaScript variable ko current scope mein search karti hai.
// Nahi milne par outer scope mein search karti hai.
// Is process ko scope chain kehte hain.

const country = "India";

function firstFunction() {
  const state = "Bihar";

  function secondFunction() {
    const city = "Samastipur";

    console.log(city);
    console.log(state);
    console.log(country);
  }

  secondFunction();
}

firstFunction();


// ======================================================
// 14. VARIABLE SHADOWING
// ======================================================

// Jab inner scope mein same naam ka variable declare hota hai
// jo outer scope ke variable ko temporarily shadow karta hai,
// use variable shadowing kehte hain.

let userName = "Sakir";

function showUser() {
  let userName = "Rahul";

  console.log("Inner:", userName);
}

showUser();

console.log("Outer:", userName);

// Output:
// Inner: Rahul
// Outer: Sakir


// ======================================================
// 15. ILLEGAL SHADOWING
// ======================================================

// let ya const ko same scope mein dobara declare nahi kar sakte.
// var aur let/const ke kuch cross-scope combinations bhi illegal hain.

// Example:

// let value = 10;
// {
//   var value = 20; // SyntaxError: illegal shadowing
// }

// var outerValue = 10;
// {
//   let outerValue = 20; // Allowed: block scope shadowing
// }


// ======================================================
// 16. HOISTING WITH VAR
// ======================================================

// var declaration hoist hoti hai.
// Initialization apni original position par hoti hai.

console.log(hoistedName); // undefined

var hoistedName = "Sakir";

console.log(hoistedName); // Sakir


// ======================================================
// 17. HOISTING WITH LET AND CONST
// ======================================================

// let aur const bhi hoist hote hain,
// lekin initialization se pehle access nahi kar sakte.

// Temporal Dead Zone (TDZ) mein access karne par ReferenceError aata hai.

// console.log(courseName); // ReferenceError

let courseName = "Frontend Development";

console.log(courseName);


// ======================================================
// 18. VAR VS LET VS CONST
// ======================================================

// VAR:
// - Function scoped
// - Redeclaration allowed
// - Reassignment allowed
// - Hoisted and initialized with undefined

// LET:
// - Block scoped
// - Same scope mein redeclaration not allowed
// - Reassignment allowed
// - Hoisted but inaccessible before initialization

// CONST:
// - Block scoped
// - Same scope mein redeclaration not allowed
// - Reassignment not allowed
// - Declaration ke waqt initialization required

// Declaration aur initialization ka const rule:
// let ko pehle declare karke baad mein value de sakte hain.
// const ko declare karte waqt hi pehli value deni hoti hai.
//
// Galat:
// const schoolName;
// Nateeja: SyntaxError, kyunki const ki initial value nahi di gayi.
//
// Sahi:
// const schoolName = "Indixpert";
// Yahan declaration aur initialization ek hi statement mein hue.
//
// Reassignment ki galti:
// const score = 10;
// score = 20;
// Nateeja: TypeError, kyunki const binding ko nayi value se nahi jod sakte.
// Sahi: Nayi value chahiye aur dobara assign karna hai to let use karo.
// const array/object ke andar ki property badal sakte ho, par const ko
// kisi doosre array/object se reassign nahi kar sakte; neeche ka example dekho.


// ======================================================
// 19. DYNAMIC TYPING
// ======================================================

// JavaScript dynamically typed language hai.
// Ek variable different data types ki values store kar sakta hai.

let dynamicValue = "Hello";

console.log(dynamicValue, typeof dynamicValue);

dynamicValue = 100;

console.log(dynamicValue, typeof dynamicValue);

dynamicValue = true;

console.log(dynamicValue, typeof dynamicValue);


// ======================================================
// 20. STRICT MODE
// ======================================================

// Strict mode JavaScript ke kuch unsafe behaviors ko prevent karta hai.
// Classic scripts mein "use strict" se enable kar sakte hain.
// ES modules aur class bodies automatically strict mode mein hote hain.

// Is example ko separate JavaScript file mein test karna.
// Zaroori: "use strict" script ke sabse shuru mein hona chahiye.
// Is file mein ye pehle ke code ke baad aaya hai, isliye yahan directive ke roop mein lagu nahi hota.

"use strict";

// undeclaredVariable = "Sakir";
// ReferenceError: variable declare nahi kiya gaya.

let declaredVariable = "Sakir";

console.log(declaredVariable);


// ======================================================
// 21. GLOBAL OBJECT
// ======================================================

// Browser ke classic script environment mein
// window global object hota hai.

// Top-level var classic script mein window property ban sakta hai.
// Top-level let aur const window property nahi bante.

// var browserVariable = "Hello";
// let browserLet = "World";

// console.log(window.browserVariable); // Hello
// console.log(window.browserLet);      // undefined

// Note:
// Modules aur Node.js mein top-level behavior alag ho sakta hai.


// ======================================================
// 22. CONST WITH ARRAY AND OBJECT
// ======================================================

// const ka reference change nahi kar sakte.
// Lekin array ke elements aur object ki properties modify kar sakte hain.

const skills = ["HTML", "CSS"];

skills.push("JavaScript");

console.log(skills);

// Reassignment allowed nahi:
// skills = ["React"]; // TypeError


const developer = {
  name: "Sakir",
  role: "Frontend Developer"
};

developer.role = "Full Stack Developer";

console.log(developer);

// developer = {}; // TypeError


// ======================================================
// END OF JAVASCRIPT VARIABLES
// ======================================================
