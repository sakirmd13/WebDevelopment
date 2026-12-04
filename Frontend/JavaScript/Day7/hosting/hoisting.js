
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



// ============================================================
// 14. CLOSURE
// ============================================================

// Closure kya hota hai?
// Closure ka matlab hai:
// A function remembers variables from its outer/parent scope,
// even after the outer function has finished executing.
//
// Simple example:
// Ek child apne parent ki baatein yaad rakhta hai.
// Waise hi inner function apne outer function ke variables
// ko yaad rakh sakta hai.
//
// Closure ka use:
// 1. Data Privacy
// 2. Counter
// 3. Event Handling
// 4. Callbacks
// 5. Function Factories


// ============================================================
// 14.1 BASIC CLOSURE
// ============================================================

function outer() {

    // Outer function ka variable.
    let name = "Sakir";

    function inner() {

        // Inner function outer function ke variable ko access kar raha hai.
        console.log(name);
    }

    // Inner function ko return kar rahe hain.
    // Yahan inner() nahi likha hai.
    // Isliye function execute nahi hoga, return hoga.
    return inner;
}

// outer() call hua.
// Outer function execute hua.
// Inner function return hua.
// Outer function ka execution complete ho gaya.

// const result = outer();

// Ab outer() finish hone ke baad bhi
// inner function apne outer variable name ko access kar sakta hai.
result(); // Sakir


// ============================================================
// 14.2 CLOSURE KA STEP-BY-STEP FLOW
// ============================================================

// Step 1: outer() call hota hai.
// Step 2: name = "Sakir" create hota hai.
// Step 3: inner() function create hota hai.
// Step 4: return inner execute hota hai.
// Step 5: inner function outer() se return ho jata hai.
// Step 6: outer() ka execution complete ho jata hai.
// Step 7: result() se inner function call hota hai.
// Step 8: inner function apne outer lexical environment se name access karta hai.
// Step 9: Output "Sakir" aata hai.
//
// Important:
// Closure mein JavaScript required outer variables ko accessible rakhti hai.
// Outer function finish hone ke baad bhi inner function unhe use kar sakta hai.


// ============================================================
// 14.3 CLOSURE WITH COUNTER
// ============================================================

function counter() {

    // Outer function ka local variable.
    let count = 0;

    function increment() {

        // Outer variable ki value increase kar rahe hain.
        count = count + 1;

        console.log(count);
    }

    // Inner function return kar rahe hain.
    return increment;
}

// Counter function call kiya.
const add = counter();

// add mein increment function return hua hai.

// Har baar add() call karne par same count variable update hoga.
add(); // 1
add(); // 2
add(); // 3
add(); // 4


// ============================================================
// 14.4 CLOSURE WITH MULTIPLE COUNTERS
// ============================================================

// Har baar createCounter() call karne par
// ek naya independent count variable create hoga.

function createCounter() {

    let count = 0;

    function increment() {

        count++;

        console.log("Count:", count);
    }

    return increment;
}

// Do independent counters create kiye.
const counterOne = createCounter();
const counterTwo = createCounter();

// Counter One
counterOne(); // Count: 1
counterOne(); // Count: 2
counterOne(); // Count: 3

// Counter Two
counterTwo(); // Count: 1
counterTwo(); // Count: 2

// Counter One ki value alag maintain ho rahi hai.
counterOne(); // Count: 4


// ============================================================
// 14.5 CLOSURE WITH DATA PRIVACY
// ============================================================

// Closure ki help se private data create kar sakte hain.
// Directly balance ko function ke bahar access nahi kar sakte.

function bankAccount() {

    // Private variable.
    let balance = 1000;

    function deposit(amount) {

        // Balance mein amount add kar rahe hain.
        balance = balance + amount;

        console.log("Deposit successful");
        console.log("New Balance:", balance);
    }

    function withdraw(amount) {

        // Check kar rahe hain ki sufficient balance hai ya nahi.
        if (amount <= balance) {

            balance = balance - amount;

            console.log("Withdrawal successful");
            console.log("Remaining Balance:", balance);

        } else {

            console.log("Insufficient Balance");
        }
    }

    function checkBalance() {

        console.log("Current Balance:", balance);
    }

    // Teen functions return kar rahe hain.
    return {
        deposit: deposit,
        withdraw: withdraw,
        checkBalance: checkBalance
    };
}

// Bank account create kiya.
const account = bankAccount();

account.checkBalance(); // 1000

account.deposit(500); // 1500

account.withdraw(200); // 1300

account.checkBalance(); // 1300

// Directly balance access nahi kar sakte.
// console.log(account.balance); // undefined

// Kyunki balance function ke andar private variable hai.


// ============================================================
// 14.6 CLOSURE WITH FUNCTION FACTORY
// ============================================================

// Function Factory kya hota hai?
// Aisa function jo doosra function create karke return karta hai.

function multiplier(number) {

    // Outer function ka variable.
    let value = number;

    function multiply(input) {

        // Inner function outer variable value ko use kar raha hai.
        return input * value;
    }

    return multiply;
}

// Double function create kiya.
const double = multiplier(2);

// Triple function create kiya.
const triple = multiplier(3);

console.log(double(5)); // 10
console.log(double(10)); // 20

console.log(triple(5)); // 15
console.log(triple(10)); // 30


// ============================================================
// 14.7 CLOSURE WITH setTimeout
// ============================================================

// setTimeout ek callback function ko kuch time baad execute karta hai.
// Callback apne outer scope ke variables access kar sakta hai.

function greeting() {

    let message = "Hello Sakir";

    setTimeout(function () {

        // Callback outer function ke message variable ko access kar raha hai.
        console.log(message);

    }, 1000);
}

greeting();

// Output lagbhag 1 second baad:
// Hello Sakir


// ============================================================
// 15. REFERENCE
// ============================================================

// Reference kya hota hai?
//
// JavaScript mein primitive values aur objects/arrays ko assign
// karne ka behaviour alag hota hai.
//
// Primitive:
// Number, String, Boolean, Undefined, Null, BigInt, Symbol.
//
// Object:
// Normal object, array, function, etc.
//
// Primitive value assign karne par value copy hoti hai.
// Object/array assign karne par same object ka reference copy hota hai.
//
// Simple analogy:
// Ek ghar hai.
// Do logon ke paas us ghar ka same address hai.
// Ek person ghar mein change karega to doosre ko bhi wahi change dikhega.


// ============================================================
// 15.1 PRIMITIVE VALUE COPY
// ============================================================

let a = 10;

// b mein a ki primitive value copy hui.
let b = a;

console.log("a:", a); // 10
console.log("b:", b); // 10

// b ki value change kar rahe hain.
b = 20;

console.log("a:", a); // 10
console.log("b:", b); // 20

// Dono variables independent values rakhte hain.
// b change karne se a change nahi hua.


// ============================================================
// 15.2 OBJECT REFERENCE
// ============================================================

let student1 = {

    name: "Sakir",
    age: 24
};

// student2 mein student1 ke object ka reference copy hua.
let student2 = student1;

console.log(student1);
console.log(student2);

// student2 ke through name change kar rahe hain.
student2.name = "Wasid";

// Dono variables same object ko refer karte hain.
console.log(student1.name); // Wasid
console.log(student2.name); // Wasid

// student1 aur student2 alag variables hain,
// lekin dono same object ko access kar rahe hain.


// ============================================================
// 15.3 ARRAY REFERENCE
// ============================================================

let fruits1 = ["Apple", "Mango", "Banana"];

// fruits2 mein same array ka reference copy hua.
let fruits2 = fruits1;

// fruits2 ke through new element add kiya.
fruits2.push("Orange");

// Dono variables same array ko refer kar rahe hain.
console.log(fruits1);
// ["Apple", "Mango", "Banana", "Orange"]

console.log(fruits2);
// ["Apple", "Mango", "Banana", "Orange"]


// ============================================================
// 15.4 REFERENCE COMPARISON
// ============================================================

// Do objects ke andar same properties hone ka matlab
// ye nahi ki dono same object hain.

let objectOne = {
    name: "Sakir"
};

let objectTwo = {
    name: "Sakir"
};

// Dono alag-alag objects hain.
console.log(objectOne === objectTwo); // false

// Ab same reference assign karte hain.
let objectThree = objectOne;

// Dono same object ko refer karte hain.
console.log(objectOne === objectThree); // true


// ============================================================
// 15.5 ARRAY REFERENCE COMPARISON
// ============================================================

let arrayOne = [10, 20, 30];

let arrayTwo = [10, 20, 30];

// Dono alag arrays hain.
console.log(arrayOne === arrayTwo); // false

// Same array ka reference assign kar rahe hain.
let arrayThree = arrayOne;

// Ab dono same array ko refer karte hain.
console.log(arrayOne === arrayThree); // true


// ============================================================
// 15.6 SHALLOW COPY USING SPREAD OPERATOR
// ============================================================

// Shallow Copy kya hoti hai?
// Shallow copy ek naya outer object banati hai.
// Lekin nested objects ke references shared reh sakte hain.

let originalStudent = {

    name: "Sakir",
    age: 24
};

// Spread operator se naya object create kiya.
let copiedStudent = { ...originalStudent };

console.log(originalStudent);
console.log(copiedStudent);

// copiedStudent ki top-level property change ki.
copiedStudent.name = "Wasid";

console.log(originalStudent.name); // Sakir
console.log(copiedStudent.name);   // Wasid

// Dono alag outer objects hain.
// Isliye top-level property change independent hai.


// ============================================================
// 15.7 SHALLOW COPY WITH NESTED OBJECT
// ============================================================

let original = {

    name: "Sakir",

    address: {
        city: "Samastipur",
        state: "Bihar"
    }
};

// Shallow copy create ki.
let copied = { ...original };

// Top-level property change ki.
copied.name = "Wasid";

console.log(original.name); // Sakir
console.log(copied.name);   // Wasid

// Nested object ki property change ki.
copied.address.city = "Patna";

// Nested address object ka reference shared hai.
console.log(original.address.city); // Patna
console.log(copied.address.city);   // Patna

// Important:
// Spread operator sirf shallow copy banata hai.
// Nested objects automatically independent copy nahi hote.


// ============================================================
// 15.8 SHALLOW COPY USING Object.assign()
// ============================================================

// Object.assign() bhi shallow copy bana sakta hai.

let productOriginal = {
    name: "Laptop",
    price: 50000
};

let productCopy = Object.assign({}, productOriginal);

// Top-level property change.
productCopy.price = 60000;

console.log(productOriginal.price); // 50000
console.log(productCopy.price);     // 60000


// ============================================================
// 15.9 DEEP COPY USING structuredClone()
// ============================================================

// Deep Copy kya hoti hai?
// Deep copy mein nested supported objects bhi independently clone hote hain.
//
// structuredClone() modern JavaScript environments mein available hai.

let originalData = {

    name: "Sakir",

    address: {
        city: "Samastipur"
    }
};

// Deep copy create ki.
let copiedData = structuredClone(originalData);

// Nested property change ki.
copiedData.address.city = "Patna";

// Original nested object change nahi hua.
console.log(originalData.address.city); // Samastipur

console.log(copiedData.address.city); // Patna

// Dono objects independent hain.


// ============================================================
// 15.10 REFERENCE WITH FUNCTION ARGUMENTS
// ============================================================

// Object ko function mein pass karne par function
// usi object ko modify kar sakta hai.

let user = {
    name: "Sakir",
    age: 24
};

function updateUser(person) {

    // person same object ko refer karta hai.
    person.name = "Wasid";
    person.age = 26;
}

updateUser(user);

console.log(user);
// { name: "Wasid", age: 26 }


// ============================================================
// 15.11 PRIMITIVE WITH FUNCTION ARGUMENTS
// ============================================================

// Primitive value function mein pass karne par
// function ko value milti hai.
// Function ke andar reassignment se original variable change nahi hota.

let marks = 80;

function updateMarks(value) {

    value = 100;

    console.log("Inside function:", value); // 100
}

updateMarks(marks);

console.log("Outside function:", marks); // 80


// ============================================================
// 15.12 OBJECT REFERENCE REASSIGNMENT
// ============================================================

// Object ko modify karna aur parameter ko reassign karna alag hai.

let firstUser = {
    name: "Sakir"
};

function changeUser(person) {

    // Original object ki property modify ho rahi hai.
    person.name = "Wasid";
}

changeUser(firstUser);

console.log(firstUser.name); // Wasid


// Ab parameter ko ek naye object se reassign karte hain.

function replaceUser(person) {

    // Sirf local parameter ko naye object se assign kar rahe hain.
    person = {
        name: "Adil"
    };

    console.log(person.name); // Adil
}

replaceUser(firstUser);

// Original variable abhi bhi purane object ko refer karta hai.
console.log(firstUser.name); // Wasid


// ============================================================
// 15.13 DESTRUCTURING DOES NOT CREATE A DEEP COPY
// ============================================================

let employee = {

    name: "Sakir",

    address: {
        city: "Samastipur"
    }
};

// Destructuring se address ka reference mila.
let { address } = employee;

// Nested property modify ki.
address.city = "Patna";

// Dono mein same nested object ka reference hai.
console.log(employee.address.city); // Patna
console.log(address.city); // Patna


// ============================================================
// 15.14 CLOSURE VS REFERENCE
// ============================================================

// Closure:
// Inner function apne outer lexical scope ke variables ko remember karta hai.
//
// Reference:
// Object/array ka reference kisi doosre variable ko assign ho sakta hai.
//
// Dono alag concepts hain.
// Closure functions aur lexical environment se related hai.
// Reference objects aur identity se related hai.


// ============================================================
// 15.15 IMPORTANT REVISION
// ============================================================

// CLOSURE:
//
// 1. Inner function outer scope ke variables access kar sakta hai.
// 2. Outer function finish hone ke baad bhi closure kaam kar sakta hai.
// 3. Closure se private variables bana sakte hain.
// 4. Counter closure ka common example hai.
// 5. Har outer function call apna independent lexical environment bana sakta hai.
//
// REFERENCE:
//
// 1. Primitive assignment value copy karta hai.
// 2. Object assignment same object ka reference copy karta hai.
// 3. Array assignment bhi same array ka reference copy karta hai.
// 4. Spread operator shallow copy banata hai.
// 5. Object.assign() shallow copy banata hai.
// 6. structuredClone() supported values ka deep copy bana sakta hai.
// 7. === objects ki values nahi, unki identity/reference compare karta hai.
