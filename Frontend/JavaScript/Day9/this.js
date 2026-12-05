
// ============================================================
// JAVASCRIPT COMPLETE NOTES
// TOPIC: THIS KEYWORD
// ============================================================


// ============================================================
// 1. THIS KEYWORD KYA HOTA HAI?
// ============================================================

// this JavaScript ka special keyword hai.
// Ye current function ke execution context mein ek value ko
// refer karta hai.
//
// Normal function mein this ki value depend karti hai
// ki function ko CALL kaise kiya gaya hai.
//
// Arrow function mein this apne surrounding lexical scope
// se aata hai.
//
// IMPORTANT:
// Function kahan likha gaya hai, normal function ka this
// us par depend nahi karta.
// Function ko kaise call kiya gaya hai, us par depend karta hai.


// ============================================================
// 2. THIS WITH OBJECT METHOD
// ============================================================

let student1 = {
    name: "Sakir",
    roll: 45,

    printDetails: function () {

        console.log(this.name);
        console.log(this.roll);

    }
};

student1.printDetails();

// Output:
// Sakir
// 45

// Explanation:
// student1.printDetails() ke through function call hua.
// Isliye this = student1.
// this.name = student1.name
// this.roll = student1.roll


// ============================================================
// 3. THIS DEPENDS ON HOW FUNCTION IS CALLED
// ============================================================

let student2 = {
    name: "Sakir",
    roll: 45,

    printRoll: function () {
        console.log(this.roll);
    }
};

// Case 1: Object ke through function call

student2.printRoll();

// Output:
// 45

// Yahan this = student2.


// Case 2: Function ko alag variable mein store karna

let result = student2.printRoll;

// Ab function ko student2 ke through call nahi kar rahe.

result();

// Sloppy mode:
// this = global object.
// Global object par roll property nahi hai,
// isliye output undefined.

// Strict mode:
// this = undefined.
// this.roll access karne par TypeError aayega.


// ============================================================
// 4. NORMAL FUNCTION MEIN THIS
// ============================================================

function normalFunction() {

    console.log(this);

}

normalFunction();

// Sloppy mode:
// Browser classic script mein this = window.
// Node.js CommonJS mein this = global object.

// Strict mode:
// this = undefined.


// ============================================================
// 5. GLOBAL THIS, WINDOW AUR GLOBAL
// ============================================================

// globalThis JavaScript ka standard global object reference hai.

// Browser:
// window === globalThis // true

// Node.js:
// global === globalThis // true

console.log(globalThis);

// Browser mein window available hota hai.
// Node.js mein global available hota hai.
// Dono environments mein globalThis available hota hai.


// ============================================================
// 6. TOP-LEVEL THIS: BROWSER VS NODE.JS
// ============================================================

// Browser classic script:
// Top-level this = window.

// Browser ES module:
// Top-level this = undefined.

// Node.js CommonJS:
// Top-level this = module.exports (usually {}).

// Node.js ES module:
// Top-level this = undefined.

// Important:
// Ye examples alag environments mein test karne ke liye hain.

console.log(this);


// ============================================================
// 7. STRICT MODE AUR THIS
// ============================================================

// Strict mode mein normal function ko bina object ke call
// karne par this = undefined hota hai.

function strictFunction() {

    "use strict";

    console.log(this);

}

strictFunction();

// Output:
// undefined


// Sloppy mode ka example:

function sloppyFunction() {

    console.log(this === globalThis);

}

sloppyFunction();

// Browser classic script aur Node.js CommonJS mein
// normal sloppy function call ke liye generally true.

// ES modules automatically strict mode mein hote hain.

// Class methods bhi automatically strict mode mein hote hain.


// ============================================================
// 8. THIS WITH ARROW FUNCTION
// ============================================================

// Arrow function ka apna this nahi hota.
// Ye apne surrounding lexical scope ka this use karta hai.

let student3 = {

    name: "Sakir",

    printName: function () {

        const showName = () => {

            console.log(this.name);

        };

        showName();

    }

};

student3.printName();

// Output:
// Sakir

// Explanation:
// 1. student3.printName() call hua.
// 2. printName normal function hai.
// 3. printName ka this = student3.
// 4. showName arrow function hai.
// 5. Arrow function ne surrounding this inherit kiya.
// 6. Isliye showName ka this = student3.


// ============================================================
// 9. NORMAL FUNCTION VS ARROW FUNCTION
// ============================================================

let student4 = {

    name: "Sakir",

    // Normal function
    normalMethod: function () {

        console.log("Normal:", this.name);

    },

    // Arrow function
    arrowMethod: () => {

        console.log("Arrow:", this.name);

    }

};

student4.normalMethod();

// Output:
// Normal: Sakir

student4.arrowMethod();

// Arrow function ka this student4 nahi hoga.
// Ye surrounding scope se this lega.
//
// Browser classic script mein surrounding top-level this
// window hota hai.
//
// Node.js CommonJS mein surrounding top-level this
// module.exports hota hai.
//
// ES module mein surrounding top-level this undefined hota hai.
//
// Isliye object methods ke liye generally normal function use karo.
// Arrow function ko tab use karo jab surrounding this inherit karna ho.


// ============================================================
// 10. NESTED OBJECT AUR NESTED FUNCTION
// ============================================================

let nestedFunction1 = {

    name: "Sakir",

    fun: function () {

        let products = {

            name: "iPhone",

            printName: function () {

                const print = () => {

                    console.log(this.name);

                };

                print();

            }

        };

        products.printName();

    }

};

nestedFunction1.fun();

// Output:
// iPhone

// Step by step:
// 1. nestedFunction1.fun() call hua.
// 2. fun ka this = nestedFunction1.
// 3. products object create hua.
// 4. products.printName() call hua.
// 5. printName ka this = products.
// 6. print arrow function hai.
// 7. Arrow function ne printName ka this inherit kiya.
// 8. this.name = products.name = iPhone.


// ============================================================
// 11. TUMHARA ORIGINAL NESTED EXAMPLE
// ============================================================

let nestedFunction2 = {

    name: "Sakir",

    fun: function () {

        let products = {

            printName: function () {

                const print = () => {

                    console.log(this.name);

                };

                print();

            }

        };

        products.printName();

    }

};

nestedFunction2.fun();

// Output:
// undefined

// Explanation:
// 1. nestedFunction2.fun() call hua.
// 2. products.printName() call hua.
// 3. printName ka this = products.
// 4. print arrow function hai.
// 5. Arrow function ne printName ka this inherit kiya.
// 6. Isliye this = products.
// 7. products ke andar name property nahi hai.
// 8. Isliye this.name = undefined.

// Important:
// this nestedFunction2 ko refer nahi karega.
// Kyunki printName ko products ke through call kiya gaya hai.


// ============================================================
// 12. NESTED FUNCTION: NORMAL VS ARROW
// ============================================================

let objectExample = {

    name: "Sakir",

    show: function () {

        console.log("Outer:", this.name);

        // Normal nested function
        function inner() {

            console.log("Inner:", this.name);

        }

        inner();

    }

};

objectExample.show();

// Output in sloppy mode:
// Outer: Sakir
// Inner: undefined (agar global object par name nahi hai)

// Strict mode mein inner ka this undefined hoga.
// this.name access karne par TypeError aayega.

// Normal inner function automatically outer function ka this
// inherit nahi karta.


// Arrow function solution:

let objectExample2 = {

    name: "Sakir",

    show: function () {

        console.log("Outer:", this.name);

        const inner = () => {

            console.log("Inner:", this.name);

        };

        inner();

    }

};

objectExample2.show();

// Output:
// Outer: Sakir
// Inner: Sakir


// ============================================================
// 13. LEXICAL SCOPE VS THIS
// ============================================================

// Lexical scope aur this alag concepts hain.
//
// Lexical scope:
// Variable ko access karne ka decision function ki
// definition/location ke basis par hota hai.
//
// this:
// Normal function ke case mein call-site ke basis par
// value decide hoti hai.

function outerFunction() {

    let name = "Sakir";

    function innerFunction() {

        console.log(name);

    }

    name = "Wahid";

    return innerFunction;

}

let returnedFunction = outerFunction();

returnedFunction();

// Output:
// Wahid

// Explanation:
// innerFunction apne outer scope ka name access kar sakta hai.
// Outer function return hone ke baad bhi closure ki wajah se
// name variable accessible rehta hai.
//
// Ye closure ka example hai, this ka nahi.


// ============================================================
// 14. THIS WITH CALL()
// ============================================================

// call() function ko immediately call karta hai.
// Isme first argument this ki value set karta hai.

function introduce() {

    console.log("My name is " + this.name);

}

let person1 = {
    name: "Sakir"
};

let person2 = {
    name: "Wahid"
};

introduce.call(person1);

// Output:
// My name is Sakir

introduce.call(person2);

// Output:
// My name is Wahid

// call() ke through this manually set kar sakte hain.


// ============================================================
// 15. THIS WITH APPLY()
// ============================================================

// apply() bhi call() ki tarah this set karta hai.
// Difference: function arguments array ke form mein pass hote hain.

function addNumbers(a, b) {

    console.log(this.name);
    console.log(a + b);

}

let person3 = {
    name: "Sakir"
};

addNumbers.apply(person3, [10, 20]);

// Output:
// Sakir
// 30


// ============================================================
// 16. THIS WITH BIND()
// ============================================================

// bind() function ko immediately call nahi karta.
// Ye ek new function return karta hai.
// Jiska this bind ki hui value par set hota hai.

function printPersonName() {

    console.log(this.name);

}

let person4 = {
    name: "Sakir"
};

let boundFunction = printPersonName.bind(person4);

boundFunction();

// Output:
// Sakir


// ============================================================
// 17. CALL VS APPLY VS BIND
// ============================================================

function showDetails(city, country) {

    console.log(this.name);
    console.log(city);
    console.log(country);

}

let person5 = {
    name: "Sakir"
};

// call(): arguments individually pass hote hain.
showDetails.call(person5, "Patna", "India");

// apply(): arguments array mein pass hote hain.
showDetails.apply(person5, ["Delhi", "India"]);

// bind(): new function return karta hai.
let newFunction = showDetails.bind(
    person5,
    "Mumbai",
    "India"
);

newFunction();


// ============================================================
// 18. THIS WITH CONSTRUCTOR FUNCTION
// ============================================================

// Constructor function se multiple objects create kar sakte hain.
// new keyword ke saath this naye object ko refer karta hai.

function Student(name, roll) {

    this.name = name;
    this.roll = roll;

}

let studentA = new Student("Sakir", 45);
let studentB = new Student("Wahid", 50);

console.log(studentA.name);
console.log(studentA.roll);

console.log(studentB.name);
console.log(studentB.roll);

// Output:
// Sakir
// 45
// Wahid
// 50

// new keyword ka simplified process:
// 1. Naya empty object create hota hai.
// 2. Constructor ke andar this naye object ko refer karta hai.
// 3. this par properties attach hoti hain.
// 4. Naya object return hota hai,
//    agar constructor explicitly koi object return na kare.


// ============================================================
// 19. THIS WITH CLASS
// ============================================================

class User {

    constructor(name, age) {

        this.name = name;
        this.age = age;

    }

    printUser() {

        console.log(this.name);
        console.log(this.age);

    }

}

let user1 = new User("Sakir", 24);

user1.printUser();

// Output:
// Sakir
// 24

// constructor mein this = newly created object.
// Class method mein this = call receiver.
// Class methods automatically strict mode mein hote hain.


// ============================================================
// 20. CLASS METHOD KO DETACH KARNA
// ============================================================

class Employee {

    constructor(name) {

        this.name = name;

    }

    printName() {

        console.log(this.name);

    }

}

let employee1 = new Employee("Sakir");

// Correct:
employee1.printName();

// Output:
// Sakir

// Incorrect:
// let employeeMethod = employee1.printName;
// employeeMethod();

// Class method strict mode mein hota hai.
// Detached call mein this = undefined.
// this.name access karne par TypeError aayega.

// Solution: bind()

let safeEmployeeMethod = employee1.printName.bind(employee1);

safeEmployeeMethod();

// Output:
// Sakir


// ============================================================
// 21. THIS WITH SETTIMEOUT
// ============================================================

let timerObject = {

    name: "Sakir",

    printName: function () {

        setTimeout(function () {

            console.log(this.name);

        }, 1000);

    }

};

// timerObject.printName();

// Normal callback ko timer API call karti hai.
// Callback ka this timerObject nahi hota.
// Browser aur Node.js ke callback environments mein
// this ka behaviour alag ho sakta hai.


// Solution 1: Arrow function

let timerObject2 = {

    name: "Sakir",

    printName: function () {

        setTimeout(() => {

            console.log(this.name);

        }, 1000);

    }

};

// timerObject2.printName();

// Output after 1 second:
// Sakir

// Arrow function surrounding printName ka this inherit karta hai.


// Solution 2: bind()

let timerObject3 = {

    name: "Wahid",

    printName: function () {

        setTimeout(function () {

            console.log(this.name);

        }.bind(this), 1000);

    }

};

// timerObject3.printName();

// Output after 1 second:
// Wahid


// ============================================================
// 22. THIS WITH EVENT LISTENER (BROWSER)
// ============================================================

// Is example ko browser HTML file mein test karna.
//
// HTML:
// <button id="myButton">Click Me</button>
//
// JavaScript:
//
// const button = document.getElementById("myButton");
//
// button.addEventListener("click", function () {
//     console.log(this);
// });
//
// Normal function event handler mein this generally
// us button element ko refer karta hai.
//
// Arrow function:
//
// button.addEventListener("click", () => {
//     console.log(this);
// });
//
// Arrow function apne surrounding scope ka this use karega.
// Ye automatically button ko refer nahi karega.
//
// Alternative:
// event.currentTarget se event listener wala element milta hai.


// ============================================================
// 23. THIS WITH OBJECT METHOD REASSIGNMENT
// ============================================================

let mobile1 = {

    name: "iPhone",

    printName: function () {

        console.log(this.name);

    }

};

let mobile2 = {

    name: "Samsung"

};

// mobile1 ka method mobile2 mein assign kar diya.
mobile2.printName = mobile1.printName;

mobile2.printName();

// Output:
// Samsung

// Function mobile1 mein define hua tha.
// Lekin call mobile2 ke through hua.
// Isliye this = mobile2.
//
// Isse prove hota hai:
// Normal function ka this function ki location par
// nahi, call-site par depend karta hai.


// ============================================================
// 24. THIS WITH NESTED OBJECT
// ============================================================

let company = {

    name: "Indixpert",

    department: {

        name: "Development",

        printDepartment: function () {

            console.log(this.name);

        }

    }

};

company.department.printDepartment();

// Output:
// Development

// this = company.department
// Kyunki method company.department ke through call hua.


// ============================================================
// 25. ARROW FUNCTION KA THIS BIND NAHI HOTA
// ============================================================

// Arrow function ka apna this nahi hota.
// call(), apply() aur bind() arrow function ka this
// change nahi kar sakte.

let arrowObject = {

    name: "Sakir",

    printName: () => {

        console.log(this.name);

    }

};

// arrowObject.printName();

// this surrounding scope se aaya hai.
// arrowObject is arrow function ka this nahi ban sakta.
//
// Arrow function par call/apply/bind use karne se
// uska lexical this change nahi hota.


// ============================================================
// 26. THIS WITH ARRAY CALLBACKS
// ============================================================

// Array methods ke callback mein this ka behaviour
// method ke rules par depend kar sakta hai.

let numbers = [10, 20, 30];

let callbackObject = {

    multiplier: 2,

    // map() ka optional second argument thisArg hota hai.
    calculate: function () {

        let result = numbers.map(function (number) {

            return number * this.multiplier;

        }, this);

        console.log(result);

    }

};

callbackObject.calculate();

// Output:
// [20, 40, 60]

// Yahan map() ke second argument mein this pass kiya.
// Isliye callback ka this = callbackObject.
//
// Arrow callback mein thisArg ka effect nahi hota,
// kyunki arrow function lexical this use karta hai.


// ============================================================
// 27. COMMON MISTAKES
// ============================================================

// Mistake 1:
// Object method ke liye arrow function use karna.

// const obj = {
//     name: "Sakir",
//     print: () => console.log(this.name)
// };
//
// obj.print();
//
// Arrow function ka this obj nahi hota.


// Mistake 2:
// Method ko detach kar dena.

// const obj = {
//     name: "Sakir",
//     print: function () {
//         console.log(this.name);
//     }
// };
//
// const fn = obj.print;
// fn();
//
// Object receiver lost ho gaya.


// Mistake 3:
// Nested normal function mein outer this expect karna.

// const obj = {
//     name: "Sakir",
//
//     print: function () {
//
//         function inner() {
//             console.log(this.name);
//         }
//
//         inner();
//     }
// };
//
// obj.print();
//
// Inner normal function outer this inherit nahi karta.


// Mistake 4:
// this ko lexical scope samajhna.
//
// this aur lexical variable lookup alag concepts hain.


// Mistake 5:
// Browser ke window ko Node.js mein use karna.
//
// window browser-specific global object hai.
// Node.js mein window normally available nahi hota.
// Portable global reference ke liye globalThis use karo.


// ============================================================
// 28. THIS KA QUICK REVISION
// ============================================================

// 1. obj.method()
//    Normal function ka this = obj.

// 2. functionName()
//    Sloppy mode mein this = global object.
//    Strict mode mein this = undefined.

// 3. Arrow function
//    Apna this nahi hota.
//    Surrounding lexical scope ka this use karta hai.

// 4. function.call(obj)
//    this = obj.

// 5. function.apply(obj, [])
//    this = obj.

// 6. function.bind(obj)
//    New function return hota hai.
//    this = obj se bind ho jata hai.

// 7. new Constructor()
//    Constructor ka this = new object.

// 8. Class method
//    this call receiver par depend karta hai.
//    Class methods strict mode mein hote hain.

// 9. Browser classic script top-level this
//    window.

// 10. Node.js CommonJS top-level this
//     module.exports.

// 11. ES module top-level this
//     undefined.

// 12. globalThis
//     Browser aur Node.js dono mein standard global reference.


// ============================================================
// 29. GOLDEN RULE
// ============================================================

// NORMAL FUNCTION:
// this = function ko kaise call kiya gaya hai.
//
// ARROW FUNCTION:
// this = surrounding lexical scope se aata hai.
//
// Ye dono rules samajh gaye,
// to JavaScript ka this keyword samajh aa jayega.


// ============================================================
// 30. PRACTICE QUESTIONS
// ============================================================

// Question 1:

let practice1 = {

    name: "Sakir",

    show: function () {

        console.log(this.name);

    }

};

practice1.show();

// Expected output:
// Sakir


// Question 2:

let practice2 = {

    name: "Sakir",

    show: function () {

        const inner = () => {

            console.log(this.name);

        };

        inner();

    }

};

practice2.show();

// Expected output:
// Sakir


// Question 3:

let practice3 = {

    name: "Sakir",

    show: function () {

        function inner() {

            console.log(this.name);

        }

        inner();

    }

};

practice3.show();

// Sloppy mode:
// Global object par name property nahi hai to undefined.

// Strict mode:
// TypeError, kyunki inner ka this undefined hai.


// Question 4:

let practiceUser1 = {
    name: "Sakir"
};

let practiceUser2 = {
    name: "Wahid"
};

function showName() {

    console.log(this.name);

}

showName.call(practiceUser1);
showName.call(practiceUser2);

// Expected output:
// Sakir
// Wahid


// Question 5:

let practice4 = {

    name: "Sakir",

    show: function () {

        console.log(this.name);

    }

};

let anotherFunction = practice4.show;

// anotherFunction();

// Sloppy mode:
// Global object par name nahi hai to undefined.

// Strict mode:
// TypeError.

// ============================================================
// END OF THIS KEYWORD NOTES
// ============================================================
