
/*
========================================================
                JAVASCRIPT FUNCTIONS
========================================================

Definition:
A function is a reusable block of code that performs
a specific task when it is called.

Hinglish:
Function ek reusable code block hota hai jo kisi
specific task ko perform karta hai.

Why do we use functions?
1. Code Reusability
2. Code Organization
3. Avoid Code Repetition
4. Maintainability
5. Modularity

Basic Steps:
1. Function Create / Declare
2. Function ke andar logic likhna
3. Function Call karna
*/


// ======================================================
// 1. BASIC FUNCTION
// ======================================================

// Function Declaration:
// function keyword ka use karke function banate hain.
// greet function ka naam hai.
// {} ke andar function ka logic likha jata hai.

function greet() {
    console.log("Hi");
}

// Function Call:
// Function call karne par function ke andar ka code execute hota hai.

greet();


// ======================================================
// 2. FUNCTION WITH PARAMETERS AND ARGUMENTS
// ======================================================

// Definition:
// Parameters are variables declared inside a function
// to receive values.

// Arguments are actual values passed to a function
// when it is called.

// Hinglish:
// Parameter = Function ke andar input receive karne wale variables.
// Argument = Function call karte waqt di gayi actual values.

// studentname, math, science, hindi = Parameters
// "Sakir", 33, 34, 35 = Arguments

function totalMarksDemo(studentname, math, science, hindi) {
    console.log(`${studentname} total Marks ${math + science + hindi}`);
}

// Function call with arguments
totalMarksDemo("Sakir", 33, 34, 35);


// ======================================================
// 3. FUNCTION WITH MULTIPLE ARGUMENTS
// ======================================================

// Why do we use parameters?
// Parameters ki help se same function ko different values
// ke saath baar-baar use kar sakte hain.

// Isse code repetition kam hota hai.

function totalMarksDemo2(studentname, math, science, hindi) {
    console.log(`${studentname} total Marks ${math + science + hindi}`);
}

totalMarksDemo2("Sakir", 33, 34, 35);
totalMarksDemo2("Wahid", 80, 75, 90);
totalMarksDemo2("Danish", 60, 70, 85);


// ======================================================
// 4. GREETING FUNCTION
// ======================================================

// Definition:
// Greeting function different users ko greeting message
// display karne ke liye use kiya ja sakta hai.

// username and greeting = Parameters

function greetingMsg(username, greeting) {
    console.log(`${username} ${greeting}`);
}

// Function calls with different arguments

greetingMsg("Sakir", "Hello");
greetingMsg("Wahid", "Hi");
greetingMsg("Danish", "Hey");


// ======================================================
// 5. DEFAULT PARAMETERS
// ======================================================

// Definition:
// Default parameter is a value assigned to a parameter
// when no argument or undefined is passed.

// Hinglish:
// Agar function call karte waqt argument nahi diya jata,
// toh parameter apni default value use karta hai.

// greeting = "Hi" is a default parameter.

function greetingMsgDefault(username, greeting = "Hi") {
    console.log(`${username} ${greeting}`);
}

// Custom greeting pass kiya gaya
greetingMsgDefault("Sakir", "Hello");

// Greeting argument pass nahi kiya
// Default value "Hi" use hogi
greetingMsgDefault("Wahid");

// Greeting argument pass nahi kiya
// Default value "Hi" use hogi
greetingMsgDefault("Danish");


// ======================================================
// 6. CONSOLE.LOG() VS RETURN
// ======================================================

// console.log():
// console mein value display karta hai.

// return:
// Function se value bahar bhejta hai.
// Returned value ko variable mein store kar sakte hain
// aur further calculations mein use kar sakte hain.

// Without return, function automatically undefined return karta hai
// (unless another return statement is executed).


// Example using console.log()

function printTotal(math, science, hindi) {
    console.log(math + science + hindi);
}

printTotal(33, 34, 35);


// Example using return

function totalMarks(math, science, hindi) {
    return math + science + hindi;
}

// Function call ka returned result variable mein store hoga.
let total = totalMarks(33, 34, 35);

console.log(total);


// ======================================================
// 7. RETURN FUNCTION
// ======================================================

// Definition:
// return statement function se value ko bahar bhejta hai.

// Why do we use return?
// 1. Result ko variable mein store karne ke liye.
// 2. Further calculations ke liye.
// 3. Ek function ka result doosre function mein use karne ke liye.
// 4. Reusable logic banane ke liye.

// Syntax:
//
// function functionName() {
//     return value;
// }
//
// let result = functionName();

function totalMarksReturn(math, science, hindi) {
    return math + science + hindi;
}

// Function call
let result = totalMarksReturn(33, 34, 35);

// Returned value result variable mein store ho gayi.
console.log(result);


// ======================================================
// 8. CALCULATE PERCENTAGE
// ======================================================

// Function 1:
// totalMarks() subjects ke marks ko add karke total return karta hai.

function totalMarksForPercentage(math, science, hindi) {
    return math + science + hindi;
}


// Function 2:
// calPercentage() student ka total aur percentage calculate karta hai.

// Parameters:
// studentname, math, science, hindi

function calPercentage(studentname, math, science, hindi) {

    // Step 1:
    // totalMarks() function ko call kiya.
    // Ye function total marks calculate karke return karega.

    let total = totalMarksForPercentage(math, science, hindi);

    // Step 2:
    // Percentage calculate kiya.
    // Total marks = 300 (3 subjects, each out of 100)

    let percentage = (total / 300) * 100;

    // Step 3:
    // Result console mein display kiya.

    console.log(`${studentname} percentage : ${percentage} total: ${total}`);
}


// Function call for Sakir
calPercentage("Sakir", 33, 34, 35);


// Function call for Wasit
calPercentage("Wasit", 99, 93, 95);


// Function call for Danish
calPercentage("Danish", 60, 70, 85);


// ======================================================
// 9. WHY RESPONSE IS UNDEFINED?
// ======================================================

// calPercentage() function sirf console.log() use karta hai.
// Is function mein return statement nahi hai.
//
// Jab hum function ka result kisi variable mein store karte hain,
// toh undefined milta hai.
//
// Example:

let response = calPercentage("Wasit", 99, 93, 95);

// calPercentage() function ne koi value return nahi ki.
// Isliye response = undefined.

console.log(response);


// ======================================================
// 10. CALCULATE PERCENTAGE WITH RETURN
// ======================================================

// Is version mein function result return karega,
// sirf console mein print nahi karega.
//
// Hum total aur percentage ko function ke bahar bhi use kar sakte hain.

function calculateStudentResult(studentname, math, science, hindi) {

    // Step 1: Total marks calculate karna
    let total = totalMarksForPercentage(math, science, hindi);

    // Step 2: Percentage calculate karna
    let percentage = (total / 300) * 100;

    // Step 3: Return an object containing all result data
    return {
        studentname: studentname,
        total: total,
        percentage: percentage
    };
}

// Function call
let studentResponse = calculateStudentResult("Sakir", 33, 34, 35);

// Returned object ko display karna
console.log(studentResponse);

// Returned object ki individual properties access karna
console.log(studentResponse.studentname);
console.log(studentResponse.total);
console.log(studentResponse.percentage);


// ======================================================
// 11. FINAL SUMMARY
// ======================================================

// Function:
// Reusable block of code.

// Function Declaration:
// Function banana aur uska logic likhna.

// Function Call:
// Function ko execute karna.

// Parameter:
// Function definition mein input receive karne wala variable.

// Argument:
// Function call mein pass ki gayi actual value.

// Default Parameter:
// Parameter ki default value.

// return:
// Function se value bahar bhejna.

// console.log():
// Console mein output display karna.

// Reusability:
// Same function ko different arguments ke saath multiple times use karna.

// Function Composition:
// Ek function ke andar doosre function ko use karna.
// Example: calPercentage() ke andar totalMarks().

// Local Variable:
// Function ke andar declare kiya gaya variable.

// undefined:
// Jab kisi variable ko value nahi milti ya function
// explicitly value return nahi karta, toh kai cases mein
// undefined milta hai.



// ============================================================
// 1. FUNCTION DECLARATION
// ============================================================

// Definition:
// Function Declaration ek tarika hai jisme hum function keyword
// ka use karke directly function ko declare karte hain.
//
// Hinglish:
// Function Declaration mein hum function keyword ka use karke
// function banate hain aur usko ek naam dete hain.
//
// Syntax:
//
// function functionName(parameters) {
//     // code
// }
//
// functionName(arguments);


// Example:

function addNumbers(num1, num2) {
    return num1 + num2;
}

console.log("Add:", addNumbers(3, 4));


// ============================================================
// 2. FUNCTION EXPRESSION
// ============================================================

// Definition:
// Function Expression mein hum function ko kisi variable ke
// andar assign karte hain.
//
// Hinglish:
// Function Expression mein function ko ek variable ke andar
// store ya assign kiya jata hai.
//
// Is example mein function ka naam nahi hai, isliye ise
// Anonymous Function Expression bhi kaha jata hai.
//
// Syntax:
//
// let variableName = function(parameters) {
//     // code
// };
//
// variableName(arguments);


// Example:

let add = function (num1, num2) {
    return num1 + num2;
};

console.log("Add:", add(3, 4));


// ============================================================
// 3. FUNCTION DECLARATION VS FUNCTION EXPRESSION
// ============================================================

// Function Declaration:
//
// function addNumbers(num1, num2) {
//     return num1 + num2;
// }
//
// Function Expression:
//
// let add = function(num1, num2) {
//     return num1 + num2;
// };
//
// Difference:
//
// 1. Function Declaration mein hum directly function declare
//    karte hain using function keyword.
//
// 2. Function Expression mein hum function ko variable ke
//    andar assign karte hain.
//
// 3. Function Declaration ko declaration se pehle bhi call
//    kar sakte hain, kyunki function declaration hoist hota hai
//    apne function body ke saath.
//
// 4. Function Expression ko let ya const ke saath declare karne
//    par initialization se pehle call nahi kar sakte.
//
// 5. Function Expression ko variable ke through access karte hain.
//
// 6. Dono functions mein parameters, arguments, return aur
//    reusable logic ka use kar sakte hain.
//
// 7. Dono ka purpose reusable code banana hai.


// ============================================================
// 4. FUNCTION DECLARATION HOISTING
// ============================================================

// Hoisting:
// JavaScript mein function declaration ko uske declaration se
// pehle call karna possible hota hai.
//
// Reason:
// Function declaration ko JavaScript execution se pehle
// available kar deta hai, function body ke saath.
//
// Example:

console.log("Declaration:", declarationAdd(10, 20));

function declarationAdd(num1, num2) {
    return num1 + num2;
}


// ============================================================
// 5. FUNCTION EXPRESSION HOISTING
// ============================================================

// Function Expression ko let ya const ke saath declare karne
// par usko initialization se pehle access nahi kar sakte.
//
// Reason:
// let aur const variables Temporal Dead Zone (TDZ) mein hote hain
// initialization se pehle.
//
// TDZ:
// Declaration se lekar initialization tak ka wo time period
// jisme let aur const variables ko access nahi kar sakte.
//
// Example:
//
// console.log(expressionAdd(10, 20)); // ReferenceError
//
// let expressionAdd = function(num1, num2) {
//     return num1 + num2;
// };
//
// Is code ko run karne par ReferenceError aayega.
//
// Correct Example:

let expressionAdd = function (num1, num2) {
    return num1 + num2;
};

console.log("Expression:", expressionAdd(10, 20));


// ============================================================
// 6. ARROW FUNCTION
// ============================================================

// Definition:
// Arrow Function function expression ko likhne ka ek shorter
// syntax hai, jo ES6 mein introduce hua tha.
//
// Hinglish:
// Arrow Function function expression ka short aur simple
// syntax hota hai.
//
// Arrow Function mein => symbol ka use hota hai.
//
// Syntax:
//
// let functionName = (parameters) => {
//     // code
// };
//
// functionName(arguments);


// Example:

let sub = (num1, num2) => {
    return num1 - num2;
};

console.log("Sub:", sub(7, 3));


// NOTE:
// Tumhare original Sub function mein num1 + num2 tha.
// Agar function ka naam Sub hai, toh generally num1 - num2
// use karna zyada logical hai.


// ============================================================
// 7. ARROW FUNCTION SYNTAX 1
// ============================================================

// Single Parameter + Single Expression:
//
// Agar Arrow Function mein sirf ek parameter hai,
// toh parentheses () lagana optional hai.
//
// Agar function ke andar sirf ek expression hai,
// toh curly braces {} aur return keyword bhi omit kar sakte hain.
//
// Isse Implicit Return kehte hain.
//
// Implicit Return:
// Jab function bina return keyword ke automatically
// expression ki value return karta hai.
//
// Syntax:
//
// let functionName = parameter => expression;


// Example:

let sum = num1 => num1 + 4;

console.log("Sum:", sum(3));

// Output: 7


// ============================================================
// 8. ARROW FUNCTION SYNTAX 2
// ============================================================

// Multiple Parameters + Single Expression:
//
// Agar function mein multiple parameters hain,
// toh parentheses () lagana zaruri hai.
//
// Agar function mein sirf ek expression hai,
// toh curly braces {} aur return omit kar sakte hain.
//
// Syntax:
//
// let functionName = (num1, num2) => expression;


// Example:

let sum1 = (num1, num2) => num1 + num2;

console.log("Sum1:", sum1(3, 4));

// Output: 7


// ============================================================
// 9. ARROW FUNCTION SYNTAX 3
// ============================================================

// Multiple Statements:
//
// Agar function ke andar multiple statements hain,
// toh curly braces {} use karna zaruri hai.
//
// Agar value return karni hai, toh return keyword likhna hoga.
//
// Syntax:
//
// let functionName = (parameters) => {
//     statement1;
//     statement2;
//     return value;
// };
//
// Example:

let sum2 = (num1, num2) => {

    // Statement 1:
// Dono numbers ko add karna

    let result = num1 + num2;

    // Statement 2:
// Calculated value ko function ke bahar bhejna

    return result;
};

console.log("Sum2:", sum2(3, 4));

// Output: 7


// ============================================================
// 10. IMPLICIT RETURN VS EXPLICIT RETURN
// ============================================================

// Implicit Return:
//
// Jab Arrow Function mein curly braces {} nahi hote,
// toh expression ki value automatically return hoti hai.
//
// Ismein return keyword likhne ki zarurat nahi hoti.
//
// Example:

let implicitAdd = (num1, num2) => num1 + num2;

console.log(implicitAdd(5, 5));


// Explicit Return:
//
// Jab Arrow Function mein curly braces {} use karte hain,
// toh value return karne ke liye return keyword likhna hota hai.
//
// Example:

let explicitAdd = (num1, num2) => {
    return num1 + num2;
};

console.log(explicitAdd(5, 5));


// ============================================================
// 11. ARROW FUNCTION SE OBJECT RETURN KARNA
// ============================================================

// Agar Arrow Function se directly Object return karna hai,
// toh Object ko parentheses () ke andar wrap karna hota hai.
//
// Reason:
// JavaScript curly braces {} ko function body bhi samajh sakta hai.
//
// Example:

let getUser = () => ({
    name: "Sakir",
    role: "Developer"
});

console.log(getUser());


// ============================================================
// 12. ARROW FUNCTION KE IMPORTANT RULES
// ============================================================

// 1. Single Parameter:
//    Parentheses optional hote hain.
//
//    let square = num => num * num;
//
// 2. Multiple Parameters:
//    Parentheses required hote hain.
//
//    let add = (a, b) => a + b;
//
// 3. Zero Parameters:
//    Empty parentheses required hote hain.
//
//    let greet = () => "Hello";
//
// 4. Single Expression:
//    Implicit Return use kar sakte hain.
//
//    let add = (a, b) => a + b;
//
// 5. Multiple Statements:
//    Curly braces aur return keyword use karte hain
//    agar value return karni ho.
//
//    let add = (a, b) => {
//        let result = a + b;
//        return result;
//    };
//
// 6. Arrow Function ka apna this nahi hota.
//    Ye surrounding scope se this leta hai.
//
// 7. Arrow Function ka apna arguments object nahi hota.
//
// 8. Arrow Function ko constructor ke roop mein use nahi kar sakte.
//    Matlab new keyword ke saath call nahi kar sakte.
//
// 9. Arrow Function bhi Function Expression ka hi ek form hai.
//
// 10. Arrow Functions ka use callbacks aur array methods
//     mein bahut common hai.
