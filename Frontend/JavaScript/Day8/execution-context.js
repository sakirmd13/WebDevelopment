// ============================================================
// JAVASCRIPT INTERNALLY KAISE WORK KARTI HAI?
// EXECUTION CONTEXT + CREATION PHASE + EXECUTION PHASE
// CALL STACK + TDZ + RECURSION
// ============================================================

// ============================================================
// PART 1: GLOBAL EXECUTION CONTEXT
// ============================================================

// Jab JavaScript file execute hoti hai,
// sabse pehle Global Execution Context (GEC) create hota hai.
//
// GEC ke do phases hote hain:
//
// 1. Creation Phase
// 2. Execution Phase
//
// Ek script ke global code ke liye Global Execution Context
// create hota hai.

// ============================================================
// PART 2: CREATION PHASE - VAR
// ============================================================

// Creation Phase mein var variable ki binding create hoti hai.
// Shuru mein uski value undefined hoti hai.
//
// JavaScript ka conceptual model:
//
// var a = undefined;
// var b = undefined;

var a = 5;
var b = 10;

// Execution Phase mein:
// a = 5
// b = 10

// Dono variables ki values add hongi.
console.log(a + b); // 15

// ============================================================
// PART 3: CREATION PHASE - LET AND CONST
// ============================================================

// let aur const ki bindings bhi Creation Phase mein create hoti hain.
//
// Lekin inhe turant undefined se initialize nahi kiya jata.
// Initialization se pehle ye TDZ mein rehte hain.
//
// Execution jab declaration tak pahunchta hai,
// tab inki initialization hoti hai.

let c = 20;
const d = 30;

console.log(c); // 20
console.log(d); // 30

// Error examples:
// console.log(c); agar let c se pehle likha ho to ReferenceError.
// console.log(d); agar const d se pehle likha ho to ReferenceError.

// ============================================================
// PART 4: CREATION PHASE - FUNCTION DECLARATION
// ============================================================

// Function Declaration poori tarah hoist hoti hai.
// Creation Phase mein function declaration ready hoti hai.
//
// Isliye declaration se pehle bhi function call kar sakte hain.

sayHi(); // Hi Sakir

function sayHi() {
  console.log("Hi Sakir");
}

// ============================================================
// PART 5: FUNCTION EXPRESSION WITH VAR
// ============================================================

// Function Expression mein function ko variable ke andar store karte hain.
//
// Creation Phase:
// var showMessage = undefined;
//
// Execution Phase:
// Jab assignment wali line execute hoti hai,
// tab variable mein function assign hota hai.
//
// Isliye assignment se pehle call karne par TypeError aayega.

// showMessage(); // TypeError: showMessage is not a function

var showMessage = function () {
  console.log("Function Expression with var");
};

showMessage(); // Function Expression with var

// ============================================================
// PART 6: FUNCTION EXPRESSION WITH LET AND CONST
// ============================================================

// let aur const ke saath Function Expression bhi use kar sakte hain.
//
// Function expression wala variable initialization se pehle TDZ mein hota hai.
//
// Isliye pehle call karne par ReferenceError aayega.

// showData(); // ReferenceError

let showData = function () {
  console.log("Function Expression with let");
};

showData(); // Function Expression with let

const displayData = function () {
  console.log("Function Expression with const");
};

displayData(); // Function Expression with const

// ============================================================
// PART 7: EXECUTION PHASE
// ============================================================

// Execution Phase mein JavaScript statements execute karti hai.
//
// Important activities:
//
// 1. Variables ko values assign karna.
// 2. Expressions evaluate karna.
// 3. Functions call karna.
// 4. Function ka return value receive karna.

var number1 = 10;
var number2 = 20;

// Expression evaluate hoga: 10 + 20
var total = number1 + number2;

console.log(total); // 30

// ============================================================
// PART 8: GLOBAL EXECUTION CONTEXT VS FUNCTION EXECUTION CONTEXT
// ============================================================

// Global Execution Context:
// Global code execute karne ke liye create hota hai.
//
// Function Execution Context:
// Har function call par naya execution context create hota hai.
//
// Example:

function fun1() {
  console.log("Hi from fun1");
}

// Function declaration pehle se ready hai.
// Lekin function ka execution context call hone par create hoga.

fun1(); // Hi from fun1

// ============================================================
// PART 9: FUNCTION EXECUTION CONTEXT WITH VARIABLES
// ============================================================

function addNumbers() {
  // Function Execution Context create hone ke baad
  // function ke local variables ki bindings create hoti hain.

  let num1 = 10;
  let num2 = 20;

  // Execution Phase mein values assign ho chuki hain.
  // Ab expression evaluate hoga.

  return num1 + num2;
}

// addNumbers() call hota hai.
// Function Execution Context create hota hai.
// Function execute hota hai.
// 30 return hota hai.
// Function execution complete hone par uska context stack se remove hota hai.

const result = addNumbers();

console.log(result); // 30

// ============================================================
// PART 10: NESTED FUNCTION EXECUTION CONTEXT
// ============================================================

var A = 5;
var B = 10;

function outter() {
  // outter() ka apna Function Execution Context hai.

  let num1 = 10;
  let num2 = 20;

  function inner() {
    // inner() call hone par ek alag Function Execution Context
    // create hota hai.

    let num1 = 50;
    let num2 = 60;

    // inner ke local variables use honge.
    return num1 + num2; // 50 + 60 = 110
  }

  // inner() call hota hai.
  // inner ka context execute hone ke baad stack se remove hota hai.
  // inner() se 110 return milta hai.
  //
  // Ab outter ke local variables add honge:
  // 110 + 10 + 20 = 140

  const innerResult = inner() + num1 + num2;

  return innerResult;
}

// outter() call hota hai.
// outter ka context create aur execute hota hai.
// 140 return hota hai.

const resultOutter = outter();

console.log(resultOutter); // 140

// ============================================================
// PART 11: CALL STACK
// ============================================================

// Call Stack JavaScript ko track karne mein help karta hai
// ki kaunsa function currently execute ho raha hai.
//
// Call Stack LIFO follow karta hai:
//
// LIFO = Last In, First Out
//
// Jo function sabse last mein stack mein aata hai,
// wo sabse pehle complete hokar bahar jata hai.
//
// Example:
//
// funA() call
//   funB() call
//     funC() call
//
// Stack ka order:
// Bottom: funA
//         funB
// Top:    funC
//
// Sabse pehle funC complete hoga.
// Phir funB complete hoga.
// Phir funA complete hoga.

function funC() {
  console.log("Inside funC");
}

function funB() {
  console.log("Inside funB");

  // funC ko call kar rahe hain.
  funC();

  console.log("Back to funB");
}

function funA() {
  console.log("Inside funA");

  // funB ko call kar rahe hain.
  funB();

  console.log("Back to funA");
}

funA();

// Expected output:
// Inside funA
// Inside funB
// Inside funC
// Back to funB
// Back to funA

// ============================================================
// PART 12: FIFO VS LIFO
// ============================================================

// LIFO = Last In, First Out
// Example: Plates ka stack.
// Sabse last rakhi plate sabse pehle niklegi.
//
// FIFO = First In, First Out
// Example: Ticket ki line.
// Jo sabse pehle line mein aaya, wo sabse pehle bahar jayega.
//
// Call Stack LIFO follow karta hai.
// Queue FIFO follow karti hai.

// ============================================================
// PART 13: TDZ - TEMPORAL DEAD ZONE
// ============================================================

// TDZ ka full form:
// Temporal Dead Zone.
//
// let aur const ki binding creation phase mein create hoti hai,
// lekin initialization tak access nahi kar sakte.
//
// Declaration se pehle access karne par ReferenceError aata hai.

{
  // TDZ start hoti hai.

  // console.log(userName); // ReferenceError

  let userName = "Sakir";

  // Initialization ho gayi.
  // TDZ khatam ho gayi.

  console.log(userName); // Sakir
}

// ============================================================
// PART 14: VAR VS LET - FUNCTION KE ANDAR
// ============================================================

// var ke case mein local variable creation phase mein undefined hota hai.
// Isliye local var outer variable ko shadow karta hai,
// aur declaration se pehle access par undefined milta hai.

var x = 10;

function randomVar() {
  // Conceptually local var x = undefined pehle se create hai.

  console.log(x); // undefined

  var x = 3;

  console.log(x); // 3
}

randomVar();

console.log(x); // 10

// let ke case mein inner variable TDZ mein rehta hai.
// JavaScript outer x = 10 par fallback nahi karti.
// Inner x ki TDZ ke kaaran ReferenceError aata hai.

// let x = 10;

// function randomLet() {
//     console.log(x); // ReferenceError
//     let x = 3;
// }

// randomLet();

// ============================================================
// PART 15: RECURSION
// ============================================================

// Recursion ka matlab:
// Jab koi function khud ko call karta hai.
//
// Example:
// function hello() {
//     hello();
// }
//
// Is function mein stopping condition nahi hai.
// Ye baar-baar khud ko call karta rahega.
//
// Har call ke saath Call Stack mein naya execution context aayega.
// Ek point par stack ki capacity exceed ho sakti hai.
//
// Isliye RangeError aata hai:
// Maximum call stack size exceeded.
//
// WARNING:
// Is example ko run mat karna; ye intentionally infinite recursion hai.

// function recursion() {
//     recursion();
// }
//
// recursion();

// ============================================================
// PART 16: SAFE RECURSION WITH STOPPING CONDITION
// ============================================================

// Recursion ko safe banane ke liye stopping condition zaroori hai.
// Is condition ko Base Case kehte hain.
//
// count <= 0 hone par function ruk jayega.

function safeRecursion(count) {
  // Base Case:
  // Agar count 0 ya usse chhota hai to function stop.
  if (count <= 0) {
    console.log("Recursion stopped");
    return;
  }

  console.log("Count:", count);

  // Recursive Case:
  // Function khud ko call kar raha hai,
  // lekin har baar count 1 kam ho raha hai.
  safeRecursion(count - 1);
}

safeRecursion(5);

// Output:
// Count: 5
// Count: 4
// Count: 3
// Count: 2
// Count: 1
// Recursion stopped

// ============================================================
// PART 17: DEBUGGER
// ============================================================

// debugger statement browser DevTools mein execution pause kar sakta hai.
// Iske liye browser mein Inspect -> Sources tab open karo.
// Phir page reload karke execution observe karo.

function debuggerExample() {
  let firstNumber = 10;
  let secondNumber = 20;

  // DevTools open hone par execution yahan pause ho sakta hai.
  // Scope panel mein firstNumber aur secondNumber dekh sakte ho.

  debugger;

  let answer = firstNumber + secondNumber;

  console.log(answer); // 30
}

debuggerExample();

// ============================================================
// FINAL REVISION
// ============================================================

// 1. JavaScript code execute karne ke liye Execution Context use karti hai.
//
// 2. Execution Context ke do phases:
//    - Creation Phase
//    - Execution Phase
//
// 3. var:
//    - Binding creation phase mein create hoti hai.
//    - undefined se initialize hoti hai.
//
// 4. let / const:
//    - Binding creation phase mein create hoti hai.
//    - Initialization tak TDZ mein rehti hain.
//
// 5. Function Declaration:
//    - Creation phase mein ready hoti hai.
//    - Declaration se pehle call kar sakte hain.
//
// 6. Function Expression:
//    - Function assignment execution phase mein hota hai.
//    - Variable initialize hone ke baad hi call kar sakte hain.
//
// 7. Global Execution Context:
//    - Global code ke liye create hota hai.
//
// 8. Function Execution Context:
//    - Har function call par naya create hota hai.
//
// 9. Call Stack:
//    - Function execution ko track karta hai.
//    - LIFO follow karta hai.
//
// 10. Recursion:
//     - Function khud ko call karta hai.
//     - Base Case zaroori hai.
//
// 11. TDZ:
//     - let/const initialization se pehle access restriction.
//
// 12. Maximum Call Stack:
//     - Bahut zyada nested function calls ya infinite recursion
//       ki wajah se aa sakta hai.
