
// ============================================================
// JAVASCRIPT SCOPE
// ============================================================

// Scope kya hota hai?
// Scope ka matlab hai ki JavaScript mein koi variable
// code ke kis part mein access kar sakte hain.
//
// Real-life example:
// Maan lo school mein ek playground hai.
// Playground sabhi students ke liye available hai.
// Lekin classroom ki notebook sirf us classroom mein available hai.
//
// JavaScript mein bhi variables ke access karne ke rules hote hain.
//
// JavaScript ke important scopes:
// 1. Global Scope
// 2. Block Scope
// 3. Function Scope
// 4. Lexical Scope


// ============================================================
// 1. GLOBAL SCOPE
// ============================================================

// Global Scope kya hota hai?
// Jab variable kisi function ya block ke bahar declare hota hai,
// to use global level par declare kiya gaya variable kehte hain.
//
// Global variable ko apne inner blocks aur functions mein
// access kar sakte hain.
//
// Syntax:
//
// let variableName = "Value";
//
// Global variable kahan use hota hai?
// Jab ek variable ko multiple functions ya blocks mein use karna ho.
//
// Example:

let name = "Sakir";
let country = "India";

console.log(name);    // Sakir
console.log(country); // India


// Global variable ko block ke andar access karna.

{
    let city = "Samastipur";

    // name aur country global level par declared hain.
    // Isliye block ke andar access ho sakte hain.
    console.log(name);    // Sakir
    console.log(country); // India

    // city isi block mein declared hai.
    console.log(city);    // Samastipur
}

// Block ke bahar global variable accessible hai.
console.log(name); // Sakir

// Error:
// city block ke andar let se declare hua hai.
// Isliye block ke bahar access nahi kar sakte.
// console.log(city);


// ============================================================
// 2. BLOCK SCOPE
// ============================================================

// Block Scope kya hota hai?
// Jab hum { } curly brackets ke andar let ya const se
// variable declare karte hain, to wo variable sirf us block
// aur uske andar ke nested blocks mein accessible hota hai.
//
// Isko Block Scope kehte hain.
//
// Syntax:
//
// {
//     let variableName = "Value";
//     const anotherVariable = "Value";
// }
//
// Kahan use hota hai?
// if, else, loops aur temporary variables ke liye.
//
// Example:

{
    let blockName = "Sakir";
    const blockAge = 24;

    // Block ke andar dono variables accessible hain.
    console.log(blockName); // Sakir
    console.log(blockAge); // 24
}

// Block ke bahar access nahi kar sakte.
// console.log(blockName); // ReferenceError
// console.log(blockAge);  // ReferenceError


// ============================================================
// 3. BLOCK SCOPE WITH IF ELSE
// ============================================================

// if block bhi ek block hota hai.
// Iske andar let aur const se declare variables
// sirf us block ke andar accessible hote hain.

let age = 24;

if (age >= 18) {

    let message = "You are eligible";

    console.log(message); // You are eligible
}

// Error:
// message if block ke andar declare hua hai.
// console.log(message);


// ============================================================
// 4. BLOCK SCOPE WITH FOR LOOP
// ============================================================

// let se declare kiya gaya loop variable block scoped hota hai.

for (let i = 1; i <= 3; i++) {

    console.log("Inside loop:", i);
}

// Error:
// i sirf for loop ke andar accessible hai.
// console.log(i);


// ============================================================
// 5. FUNCTION SCOPE
// ============================================================

// Function Scope kya hota hai?
// Jab function ke andar variable declare kiya jata hai,
// to wo variable us function ke andar accessible hota hai.
//
// Function ke bahar directly access nahi kar sakte.
//
// Syntax:
//
// function functionName() {
//     let variableName = "Value";
// }
//
// Kahan use hota hai?
// Jab kisi variable ko sirf ek particular function ke andar
// use karna ho.
//
// Example:

function hello() {

    let message = "Hello Sakir";

    // Function ke andar variable accessible hai.
    console.log(message);
}

// Function call karna.
hello();

// Error:
// message function ke andar declared hai.
// console.log(message);


// ============================================================
// 6. VAR SCOPE
// ============================================================

// var kya hota hai?
// var JavaScript mein variable declare karne ka purana keyword hai.
//
// var Function Scope follow karta hai.
// var normal { } block scope follow nahi karta.
//
// Iska matlab:
// var agar kisi normal block ke andar declare hua hai,
// to block ke bahar bhi accessible ho sakta hai.
//
// Example:

var countryName = "India";

{
    var cityName = "Samastipur";

    console.log(countryName); // India
    console.log(cityName);    // Samastipur
}

// var normal block ke bahar bhi accessible hai.
console.log(cityName); // Samastipur


// Lekin function ke andar declare hua var
// function ke bahar accessible nahi hota.

function showDetails() {

    var studentName = "Sakir";

    console.log(studentName); // Sakir
}

showDetails();

// Error:
// studentName function ke andar declared hai.
// console.log(studentName);


// ============================================================
// 7. LET SCOPE
// ============================================================

// let Block Scope follow karta hai.
//
// let se variable ko block ke andar declare karne par
// wo sirf usi block mein accessible hota hai.
//
// Example:

{
    let studentCity = "Tajpur";

    console.log(studentCity); // Tajpur
}

// Error:
// console.log(studentCity);


// ============================================================
// 8. CONST SCOPE
// ============================================================

// const bhi Block Scope follow karta hai.
//
// const se declare variable ko dobara reassign nahi kar sakte.
// Lekin agar const mein object ya array hai,
// to uske andar ki properties ya elements modify kar sakte hain.
//
// Example:

{
    const studentCountry = "India";

    console.log(studentCountry); // India
}

// Error:
// console.log(studentCountry);


// ============================================================
// 9. VAR VS LET VS CONST
// ============================================================

// var = Function Scope
// let = Block Scope
// const = Block Scope

{
    var first = 10;
    let second = 20;
    const third = 30;

    console.log(first);  // 10
    console.log(second); // 20
    console.log(third);  // 30
}

// var normal block ke bahar bhi accessible hai.
console.log(first); // 10

// let aur const block ke bahar accessible nahi hain.
// console.log(second); // ReferenceError
// console.log(third);  // ReferenceError


// ============================================================
// 10. FUNCTION SCOPE VS GLOBAL SCOPE
// ============================================================

// Example 1:
// Function ke andar count declare karna.
//
// Har baar function call hone par count ki new value 0 hogi.
// Phir usmein 1 add hoga.
// Isliye har baar output 1 aayega.

function counter1() {

    let count = 0;

    count = count + 1;

    console.log("Local count:", count);
}

counter1(); // 1
counter1(); // 1
counter1(); // 1
counter1(); // 1


// Example 2:
// Function ke bahar count declare karna.
//
// Ab count global level par declared hai.
// Function usi existing variable ko access aur update karega.
// Har call mein purani value mein 1 add hoga.

let count = 0;

function counter2() {

    count = count + 1;

    console.log("Global count:", count);
}

counter2(); // 1
counter2(); // 2
counter2(); // 3
counter2(); // 4


// ============================================================
// 11. LEXICAL SCOPE
// ============================================================

// Lexical Scope kya hota hai?
// Jab ek function doosre function ke andar hota hai,
// to inner function apne parent function ke variables ko access
// kar sakta hai.
//
// Simple example:
// Ek ghar mein parent aur child rehte hain.
// Child ghar ki shared cheezein use kar sakta hai.
//
// JavaScript mein inner function parent ke variables access kar sakta hai.
//
// Example:

function outerFunction() {

    let outerName = "Sakir";

    function innerFunction() {

        // Inner function outer function ka variable access kar raha hai.
        console.log(outerName);
    }

    // Inner function call kiya.
    innerFunction();
}

outerFunction(); // Sakir


// ============================================================
// 12. INNER FUNCTION KA VARIABLE PARENT ACCESS NAHI KAR SAKTA
// ============================================================

// Parent function inner function ke local variables ko
// directly access nahi kar sakta.

function parentFunction() {

    function childFunction() {

        let childName = "Wasid";

        console.log(childName); // Wasid
    }

    childFunction();

    // Error:
    // childName sirf childFunction ke andar accessible hai.
    // console.log(childName);
}

parentFunction();


// ============================================================
// 13. SCOPE CHAIN
// ============================================================

// Scope Chain kya hota hai?
// Jab JavaScript ko koi variable chahiye hota hai,
// to wo sabse pehle current scope mein check karta hai.
//
// Agar variable wahan nahi milta,
// to parent scope mein check karta hai.
//
// Agar wahan bhi nahi milta,
// to uske parent scope mein check karta hai.
//
// Is tarah variable ko search karne ke process ko Scope Chain kehte hain.

let school = "Gyan Bharti";

function firstFunction() {

    let teacher = "Rahul";

    function secondFunction() {

        let student = "Sakir";

        // Current scope mein student mil jayega.
        console.log(student); // Sakir

        // Parent scope mein teacher mil jayega.
        console.log(teacher); // Rahul

        // Global scope mein school mil jayega.
        console.log(school); // Gyan Bharti
    }

    secondFunction();
}

firstFunction();


// ============================================================
// 14. VARIABLE SHADOWING
// ============================================================

// Variable Shadowing kya hota hai?
// Jab inner scope mein same naam ka variable declare hota hai,
// to inner scope ke andar wahi variable use hota hai.
//
// Outer variable ki value change nahi hoti.

let userName = "Sakir";

function showUser() {

    let userName = "Wasid";

    // Yahan local userName use hoga.
    console.log("Inside function:", userName); // Wasid
}

showUser();

// Yahan global userName use hoga.
console.log("Outside function:", userName); // Sakir


// ============================================================
// 15. IMPORTANT: VAR BLOCK SCOPE FOLLOW NAHI KARTA
// ============================================================

if (true) {

    var varMessage = "Hello from var";

    let letMessage = "Hello from let";

    const constMessage = "Hello from const";
}

// var block ke bahar accessible hai.
console.log(varMessage); // Hello from var

// let aur const block ke bahar accessible nahi hain.
// console.log(letMessage);   // ReferenceError
// console.log(constMessage); // ReferenceError


// ============================================================
// 16. IMPORTANT: GLOBAL SCOPE KA PRACTICAL EXAMPLE
// ============================================================

// Maan lo application mein country ka naam
// multiple functions mein use karna hai.

const appCountry = "India";

function userDetails() {
    console.log("User country:", appCountry);
}

function companyDetails() {
    console.log("Company country:", appCountry);
}

function addressDetails() {
    console.log("Address country:", appCountry);
}

userDetails();
companyDetails();
addressDetails();

// Teeno functions same global variable access kar rahe hain.


// ============================================================
// 17. IMPORTANT POINTS - REVISION
// ============================================================

// 1. Scope ka matlab variable ki accessibility hai.

// 2. Global Scope:
//    Function ya block ke bahar declared variable.
//    Inner functions aur blocks ise access kar sakte hain.

// 3. Block Scope:
//    let aur const se block ke andar declared variable.
//    Sirf us block aur nested blocks mein accessible hai.

// 4. Function Scope:
//    Function ke andar declared variable.
//    Sirf us function aur nested functions mein accessible hai.

// 5. var:
//    Function Scope follow karta hai.
//    Normal block scope follow nahi karta.

// 6. let:
//    Block Scope follow karta hai.

// 7. const:
//    Block Scope follow karta hai.

// 8. Lexical Scope:
//    Inner function parent function ke variables access kar sakta hai.

// 9. Scope Chain:
//    JavaScript current scope se parent scope ki taraf variable search karta hai.

// 10. Shadowing:
//     Inner scope mein same naam ka variable declare karna.
//     Inner scope mein inner variable use hota hai.

// 11. Har function call ke local variables alag hote hain.
//     Lekin global variable ki value multiple calls mein maintain reh sakti hai.

// 12. Modern JavaScript mein generally let aur const use karna better hai.
//     var ko avoid karna chahiye jab tak uski specific zarurat na ho.
