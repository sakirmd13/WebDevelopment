
// ============================================================
// 1. HOISTING
// ============================================================

// Hoisting ka matlab:
// JavaScript code execute karne se pehle hi declarations ko
// unke scope ke hisaab se register karta hai.
//
// Important:
// Hoisting ka matlab ye nahi ki JavaScript literally code ki
// lines ko upar move kar deta hai.
// Ye JavaScript ke creation phase / setup process ko samajhne ka
// ek simple model hai.


// -------------------------
// VAR HOISTING
// -------------------------

// var declaration hoist hoti hai aur shuru mein undefined hoti hai.
// Isliye declaration se pehle access karne par undefined milta hai.

console.log(varValue); // undefined

var varValue = 9;

console.log(varValue); // 9

// Is code ko samajhne ka simple model:
//
// var varValue;             // Creation phase mein memory milti hai
// console.log(varValue);    // undefined
// varValue = 9;             // Execution phase mein value assign hoti hai
// console.log(varValue);    // 9


// -------------------------
// LET HOISTING
// -------------------------

// let bhi hoist hota hai, lekin initialization se pehle
// access nahi kar sakte.
//
// Is period ko Temporal Dead Zone (TDZ) kehte hain.
//
// Neeche wali line uncomment karke run karoge to ReferenceError aayega.

// console.log(letValue); // ReferenceError: Cannot access before initialization

let letValue = 9;

console.log(letValue); // 9


// -------------------------
// CONST HOISTING
// -------------------------

// const bhi hoist hota hai aur TDZ mein rehta hai.
// const ko declaration ke saath initialize karna zaroori hai.
//
// Neeche wali line uncomment karke run karoge to ReferenceError aayega.

// console.log(constValue); // ReferenceError

const constValue = 9;

console.log(constValue); // 9


// ============================================================
// 2. FUNCTION DECLARATION VS FUNCTION EXPRESSION
// ============================================================


// -------------------------
// FUNCTION DECLARATION
// -------------------------

// Function declaration poori tarah hoist hoti hai.
// Isliye declaration se pehle function call kar sakte hain.

sayHello(); // Hello!

function sayHello() {
    console.log("Hello!");
}


// -------------------------
// FUNCTION EXPRESSION WITH LET
// -------------------------

// Yahan function ek variable mein store kiya gaya hai.
// let variable TDZ mein rehta hai, isliye initialization se pehle
// function call nahi kar sakte.
//
// Neeche wali line uncomment karne par ReferenceError aayega.

// expressionFunction(); // ReferenceError

let expressionFunction = function fun() {
    console.log("Function expression");
};

expressionFunction(); // Function expression


// -------------------------
// FUNCTION EXPRESSION WITH VAR
// -------------------------

// var variable hoist hota hai, lekin shuru mein undefined hota hai.
// Isliye initialization se pehle call karne par
// "undefined is not a function" type ka TypeError aata hai.
//
// Neeche wali line uncomment karne par TypeError aayega.

// expressionFunctionVar(); // TypeError: expressionFunctionVar is not a function

var expressionFunctionVar = function fun() {
    console.log("Function expression using var");
};

expressionFunctionVar(); // Function expression using var


// ============================================================
// 3. JAVASCRIPT CODE EXECUTION: CREATION + EXECUTION
// ============================================================

// JavaScript code ko samajhne ke liye do phases ka model use karte hain:
//
// 1. Creation phase:
//    - Scope ke variables aur functions register hote hain.
//    - var ko undefined se initialize kiya jata hai.
//    - let/const TDZ mein rehte hain jab tak initialize na hon.
//    - Function declaration ko call karne ke liye ready kiya jata hai.
//
// 2. Execution phase:
//    - Code statements order mein execute hoti hain.
//    - Values assign hoti hain.
//    - Function calls execute hote hain.
//
// Example:

console.log("A: code start");

var number = 5;

function showNumber() {
    console.log("C: function ke andar:", number);
}

console.log("B: function call se pehle");

showNumber();

console.log("D: code end");

// Output order:
// A: code start
// B: function call se pehle
// C: function ke andar: 5
// D: code end


// ============================================================
// 4. FUNCTION CALL PAR NAYA EXECUTION CONTEXT
// ============================================================

// Har function call ke liye JavaScript function ka
// ek naya execution context banata hai.
//
// Is example mein global a = 5 hai.
// addNumber() ke andar local a = 6 hai.
// Function ke andar local a use hota hai.

var a = 5;

function addNumber() {
    let a = 6;

    console.log("Function ke andar a:", a); // 6
}

addNumber();

console.log("Function ke bahar a:", a); // 5


// ============================================================
// 5. TEMPORAL DEAD ZONE (TDZ)
// ============================================================

// TDZ kya hota hai?
// let/const declaration se lekar uski initialization tak ka
// time period TDZ kehlata hai.
//
// Is period mein variable ko access karna ReferenceError deta hai.
//
// Example:

{
    // TDZ yahan se start hoti hai.
    // console.log(tdzName); // ReferenceError

    let tdzName = "Sakir"; // Initialization; TDZ khatam

    console.log(tdzName); // Sakir
}


// ============================================================
// 6. FUNCTION KE ANDAR SHADOWING + TDZ
// ============================================================

// Outer scope mein x = 10 hai.
// Function ke andar let x declare kiya gaya hai.
//
// Function ke andar ka x apne block mein outer x ko shadow karta hai.
// Inner x declaration se pehle access karne par JavaScript
// outer x = 10 use nahi karta; inner x ki TDZ ke kaaran error aata hai.
//
// Neeche wali line uncomment karne par ReferenceError aayega.

// let x = 10;
// function randomX() {
//     console.log(x); // ReferenceError: inner x TDZ mein hai
//     let x = 3;
// }
// randomX();


// ============================================================
// 7. VAR SHADOWING KA EXAMPLE
// ============================================================

// var ke saath bhi function ke andar local variable banta hai.
// Function ke andar var x shuru mein undefined hota hai.
// Isliye console.log(x) outer x = 10 nahi, local x = undefined dikhata hai.

var outerX = 10;

function randomVarX() {
    console.log(outerX); // undefined

    var outerX = 3;

    console.log(outerX); // 3
}

randomVarX();

console.log(outerX); // 10


// ============================================================
// 8. LEXICAL SCOPE: CALLBACK KA EXAMPLE
// ============================================================

// Lexical scope ka matlab:
// Function ka scope us jagah se decide hota hai jahan function
// define hua hai, na ki us jagah se jahan function call hua hai.
//
// printCity function global scope mein define hua hai.
// Isliye wo global city = "Delhi" ko access karega.
//
// random() ke andar city = "Patna" hai.
// Lekin random() se printCity ko call karne se uska lexical scope
// change nahi hota.

let city = "Delhi";

function printCity() {
    console.log(city);
}

function random(fun) {
    let city = "Patna";

    // fun mein printCity function pass hua hai.
    // Call yahan ho raha hai, lekin function define global scope mein hua tha.
    fun();
}

random(printCity); // Delhi


// Code flow:
// 1. Global city ki value "Delhi" hai.
// 2. printCity global scope mein define hota hai.
// 3. random(printCity) call hota hai.
// 4. random ke andar local city = "Patna" banta hai.
// 5. fun() ke through printCity call hota hai.
// 6. printCity apne lexical scope mein city search karta hai.
// 7. Global city milta hai, isliye output "Delhi" hota hai.


// ============================================================
// 9. FUNCTION RETURN KARNA: return inner VS return inner()
// ============================================================

// return inner:
// Function ko return karta hai.
// Function abhi execute nahi hota.
//
// return inner():
// Function ko isi waqt execute karta hai.
// Us function ka return value return hota hai.

function outerExample() {

    function innerExample() {
        console.log("Inner function execute hua");
        return "Inner ka return value";
    }

    // Function ko return kar rahe hain, call nahi kar rahe.
    return innerExample;
}

const returnedFunction = outerExample();

// outerExample() execute ho chuka hai.
// returnedFunction mein innerExample function stored hai.
// Ab is line par innerExample call hota hai.
const innerResult = returnedFunction();

console.log(innerResult); // Inner ka return value


// Ab return inner() ka example:

function outerExample2() {

    function innerExample2() {
        console.log("Inner function abhi execute hua");
        return "Hello from inner";
    }

    // Parent function ke andar hi innerExample2 call hota hai.
    // Uska return value outerExample2 se return hota hai.
    return innerExample2();
}

const resultFromCall = outerExample2();

console.log(resultFromCall); // Hello from inner


// ============================================================
// 10. CLOSURE: FUNCTION OUTER VARIABLE KO YAAD RAKHTA HAI
// ============================================================

// Closure kya hota hai?
// Jab inner function apne outer function ke variables ko access karta hai,
// aur inner function outer function ke return hone ke baad bhi
// use kiya ja sakta hai, to ye closure ka example hai.
//
// Neeche outer() inner function ko return karta hai.
// result mein inner function milta hai.
// result() call karne par inner function name ko access karta hai.

function outer() {
    let name = "Sakir";

    function inner() {
        console.log(name);
    }

    // inner function return ho raha hai, execute nahi.
    return inner;
}

const result = outer();

// outer() ka call complete ho gaya.
// Lekin returned inner function apne lexical environment se
// name ko access kar sakta hai.
result(); // Sakir


// ============================================================
// 11. LEXICAL ENVIRONMENT: NESTED FUNCTIONS
// ============================================================

// Lexical Environment ko simple tarike se samjho:
// Har function ke paas apne local variables aur outer scope se
// connection hota hai.
//
// Jab variable current function mein nahi milta,
// JavaScript outer lexical environment mein search karta hai.
//
// Is example mein fun4 userName ko apne andar nahi paata,
// phir fun3, fun2 aur fun1 ke outer scopes mein search karta hai.
// userName fun1 mein milta hai.

function fun1() {
    let userName = "Sakir";

    function fun2() {

        function fun3() {

            function fun4() {
                // fun4 ke local scope mein userName nahi hai.
                // Outer scopes mein search hoga.
                console.log(userName); // Sakir
            }

            fun4();
        }

        fun3();
    }

    fun2();
}

fun1();


// ============================================================
// 12. LEXICAL ENVIRONMENT: STEP-BY-STEP FLOW
// ============================================================

// Step 1: fun1() call hota hai.
//         fun1 ka execution context banta hai.
//         userName = "Sakir" create hota hai.
//
// Step 2: fun1 ke andar fun2() call hota hai.
//         fun2 apne outer lexical environment se fun1 ko connect rakhta hai.
//
// Step 3: fun2 ke andar fun3() call hota hai.
//         fun3 ka outer scope fun2 hai.
//
// Step 4: fun3 ke andar fun4() call hota hai.
//         fun4 ka outer scope fun3 hai.
//
// Step 5: fun4 console.log(userName) execute karta hai.
//         Pehle fun4 mein search hota hai: nahi mila.
//         Phir fun3 mein search hota hai: nahi mila.
//         Phir fun2 mein search hota hai: nahi mila.
//         Phir fun1 mein search hota hai: "Sakir" mil gaya.
//
// Step 6: console par "Sakir" print hota hai.
//
// Important:
// Lexical environment ko samajhne ke liye "outer scope mein search"
// ka model use karo. JavaScript ka actual internal implementation
// engine ke hisaab se differ kar sakta hai.


// ============================================================
// 13. BROWSER DEVTOOLS MEIN DEBUGGING
// ============================================================

// Browser mein code ko step-by-step dekhne ke liye:
//
// 1. Apni HTML file browser mein open karo.
// 2. Right-click karke Inspect select karo.
// 3. DevTools mein Sources tab open karo.
// 4. Apni JavaScript file select karo.
// 5. Jis line par execution rokna hai, us line number par click karo.
//    Isse breakpoint lag jayega.
// 6. Page reload karo ya woh action perform karo jo function call karta hai.
// 7. Execution breakpoint par rukega.
// 8. Scope panel mein Local, Closure aur Global variables dekho.
// 9. Step over (F10): current line execute karke next line par jao.
// 10. Step into (F11): function call ke andar jao.
// 11. Step out (Shift + F11): current function se bahar aao.
// 12. Resume (F8): execution continue karo.
//
// Extra tip:
// Console mein variable ka naam type karke uski current value check kar sakte ho.
//
// Debugging practice ke liye neeche debugger; statement bhi use kar sakte ho.
// Browser DevTools open ho to execution is line par pause ho sakta hai.

function debugPractice() {
    let student = "Sakir";
    let marks = 90;

    debugger; // DevTools mein execution yahan pause ho sakta hai.

    console.log(student);
    console.log(marks);
}

debugPractice();
