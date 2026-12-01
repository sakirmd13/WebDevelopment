
/*
=========================================================
              JAVASCRIPT FUNCTIONS
=========================================================

Function kya hota hai?

Function ek reusable block of code hota hai jo kisi
specific task ko perform karta hai.

Hum function ka code ek baar likhte hain aur use
multiple times call kar sakte hain.

Functions ka use:
1. Code reuse karne ke liye.
2. Code ko organized rakhne ke liye.
3. Repeated code ko avoid karne ke liye.
4. Code ko maintain karne ke liye.
5. Program ko modular banane ke liye.

Function ke main parts:
1. Function definition
2. Function name
3. Parameters
4. Function body
5. Function call
6. Arguments
7. Return value

=========================================================
1. FUNCTION DECLARATION
=========================================================

Function Declaration kya hota hai?

Jab hum function ko function keyword ke saath
directly declare karte hain, use Function Declaration
kehte hain.

Syntax:

function functionName(parameters) {
    // Code
}

functionName(arguments);

---------------------------------------------------------
*/

// Function Declaration

function add(num1, num2) {

    // num1 aur num2 function ke parameters hain
    // Ye function dono numbers ko add karega

    return num1 + num2;
}

// Function Call
// 3 aur 4 arguments hain

console.log("Addition:", add(3, 4)); // 7


/*
=========================================================
2. FUNCTION PARAMETERS AUR ARGUMENTS
=========================================================

Parameters:
Parameters wo variables hote hain jo function definition
ke andar receive kiye jaate hain.

Arguments:
Arguments wo actual values hoti hain jo function call
karne ke time pass ki jaati hain.

*/

// num1 aur num2 = Parameters

function multiply(num1, num2) {
    return num1 * num2;
}

// 5 aur 3 = Arguments

console.log("Multiplication:", multiply(5, 3)); // 15


/*
=========================================================
3. FUNCTION WITHOUT PARAMETERS
=========================================================

Jab function ko kisi external value ki zarurat nahi hoti,
tab hum function ko bina parameters ke bana sakte hain.

*/

function greeting() {
    console.log("Hello, Welcome to JavaScript");
}

// Function Call

greeting();


/*
=========================================================
4. FUNCTION WITH PARAMETERS
=========================================================

Jab function ko input values ki zarurat hoti hai,
tab hum parameters use karte hain.

*/

function student(name, age) {

    // name aur age function ke parameters hain

    console.log("Student Name:", name);
    console.log("Student Age:", age);
}

student("Sakir", 24);


/*
=========================================================
5. DEFAULT PARAMETERS
=========================================================

Default Parameter kya hota hai?

Jab function call karte waqt kisi parameter ki value
pass nahi ki jaati, tab default parameter ki value
use hoti hai.

Syntax:

function functionName(parameter = defaultValue) {
    // Code
}

*/

function user(name = "Guest") {

    // Agar name pass nahi kiya jayega
    // to Guest print hoga

    console.log("User Name:", name);
}

user("Sakir"); // Sakir

user(); // Guest


/*
=========================================================
6. RETURN STATEMENT
=========================================================

Return kya hota hai?

return function ke result ko function ke bahar bhejta hai.

Return ke baad function execution us function ke andar
terminate ho jaata hai.

return aur console.log() same nahi hote.

console.log():
Sirf output ko console mein display karta hai.

return:
Result ko function ke bahar bhejta hai jise hum
variable, calculation ya doosre function mein use kar sakte hain.

*/

function sum(num1, num2) {

    // Result calculate kiya

    let result = num1 + num2;

    // Result function ke bahar return kiya

    return result;
}

// Return value ko variable mein store kar sakte hain

let total = sum(10, 20);

console.log("Total:", total); // 30


/*
=========================================================
7. CONSOLE.LOG() VS RETURN
=========================================================

console.log():
Output ko console mein display karta hai.
Lekin value ko automatically calling code ko return nahi karta.

return:
Value ko function ke calling code tak bhejta hai.

*/

// console.log() example

function printSum(a, b) {

    console.log(a + b);
}

let result1 = printSum(2, 3);

console.log(result1); // 5, phir undefined


// return example

function calculateSum(a, b) {

    return a + b;
}

let result2 = calculateSum(2, 3);

console.log(result2); // 5


/*
=========================================================
8. RETURN KE BAAD CODE
=========================================================

return execute hone ke baad same function ka
remaining code execute nahi hota.

*/

function test() {

    console.log("First");

    return 10;

    // Ye code execute nahi hoga

    console.log("Second");
}

console.log(test());


/*
=========================================================
9. FUNCTION DECLARATION HOISTING
=========================================================

Hoisting kya hoti hai?

JavaScript execution ke dauraan kuch declarations ko
scope ke andar pehle se available karne ka behavior
hoisting kehlata hai.

Function Declaration ko uski definition se pehle call
kiya ja sakta hai.

*/

console.log("Before:", subtract(10, 5));

// Function Declaration

function subtract(num1, num2) {
    return num1 - num2;
}

// Function declaration hoisting ki wajah se
// upar wala function call valid hai.


/*
=========================================================
10. NESTED FUNCTION
=========================================================

Nested Function kya hota hai?

Jab ek function ke andar doosra function define kiya
jaata hai, use Nested Function kehte hain.

*/

function outerFunction() {

    console.log("Outer Function");

    // Outer Function ke andar Inner Function

    function innerFunction() {

        console.log("Inner Function");
    }

    // Inner Function ko outer function ke andar call kiya

    innerFunction();
}

// Outer Function Call

outerFunction();


/*
=========================================================
11. FUNCTION EXPRESSION
=========================================================

Function Expression kya hota hai?

Jab hum function ko kisi variable ke andar assign karte
hain, use Function Expression kehte hain.

Function Expression mein function anonymous bhi ho sakta hai,
yaani function ka apna naam nahi hota.

Syntax:

let variableName = function(parameters) {
    // Code
};

variableName(arguments);

---------------------------------------------------------
*/

// Function Expression

let addition = function(num1, num2) {

    // Function ke andar calculation

    return num1 + num2;
};

// Function Call

console.log("Addition:", addition(3, 4)); // 7


/*
=========================================================
12. FUNCTION DECLARATION VS FUNCTION EXPRESSION
=========================================================

Function Declaration:

function add(a, b) {
    return a + b;
}

Function Expression:

let add = function(a, b) {
    return a + b;
};

---------------------------------------------------------

Function Declaration:
1. function keyword ke saath directly declare hota hai.
2. Iski definition se pehle call kiya ja sakta hai.
3. Function declaration hoisting ke through available hota hai.

Function Expression:
1. Function ko variable mein assign kiya jaata hai.
2. Variable initialization se pehle call nahi kar sakte.
3. let aur const ke saath use karne par
   initialization se pehle Temporal Dead Zone (TDZ) hota hai.

---------------------------------------------------------
*/

// Function Declaration

console.log(declaration(5, 5));

function declaration(a, b) {
    return a + b;
}


// Function Expression

// Is function ko initialization se pehle call karna
// valid nahi hoga.

// console.log(expression(5, 5));

let expression = function(a, b) {
    return a + b;
};

console.log(expression(5, 5));


/*
=========================================================
13. ANONYMOUS FUNCTION
=========================================================

Anonymous Function kya hota hai?

Jis function ka apna function name nahi hota,
use Anonymous Function kehte hain.

Anonymous function ko commonly Function Expression
aur callbacks mein use kiya jaata hai.

*/

let greet = function() {

    // Is function ka apna naam nahi hai

    console.log("Hello JavaScript");
};

greet();


/*
=========================================================
14. NAMED FUNCTION EXPRESSION
=========================================================

Named Function Expression kya hota hai?

Jab function expression ke function ke paas apna name
bhi hota hai, use Named Function Expression kehte hain.

*/

let factorial = function fact(number) {

    // Recursion ke through factorial calculate karna

    if (number === 1) {
        return 1;
    }

    return number * fact(number - 1);
};

console.log("Factorial:", factorial(5)); // 120

// fact() function ka internal name hai.
// Is example mein fact() ko function ke andar call kiya hai.
// Outside function, factorial variable se call karte hain.


/*
=========================================================
15. ARROW FUNCTION
=========================================================

Arrow Function kya hota hai?

Arrow Function JavaScript mein function likhne ka
shorter syntax hai.

Arrow Function ko => (Arrow Operator) ke through likhte hain.

Arrow Function ko Function Expression ke roop mein
variable ke andar assign kiya ja sakta hai.

Syntax:

let functionName = (parameters) => {
    // Code
};

functionName(arguments);

---------------------------------------------------------
*/

// Normal Function Expression

let normalAdd = function(num1, num2) {
    return num1 + num2;
};

console.log(normalAdd(3, 4)); // 7


// Arrow Function

let arrowAdd = (num1, num2) => {
    return num1 + num2;
};

console.log(arrowAdd(3, 4)); // 7


/*
=========================================================
16. ARROW FUNCTION SYNTAX 1
=========================================================

Single Parameter + Single Expression

Jab Arrow Function mein:
1. Sirf ek parameter ho.
2. Sirf ek expression ho.

Tab hum parentheses aur curly braces ko hata sakte hain.

Syntax:

parameter => expression

---------------------------------------------------------
*/

// Single Parameter

let square = num => num * num;

console.log("Square:", square(5)); // 25

// Yahan:
// num => num * num

// Parentheses nahi lagaye kyunki single parameter hai.
// Curly braces nahi lagaye kyunki single expression hai.
// return keyword nahi lagaya kyunki implicit return hai.


/*
=========================================================
17. ARROW FUNCTION SYNTAX 2
=========================================================

Multiple Parameters + Single Expression

Jab Arrow Function mein multiple parameters hote hain,
tab parameters ke around parentheses lagana zaroori hai.

Syntax:

(parameter1, parameter2) => expression

---------------------------------------------------------
*/

let sumNumbers = (num1, num2) => num1 + num2;

console.log("Sum:", sumNumbers(10, 20)); // 30

// Multiple parameters hone par parentheses required hain.


/*
=========================================================
18. ARROW FUNCTION SYNTAX 3
=========================================================

Multiple Statements + Explicit Return

Jab Arrow Function ke andar multiple statements hote hain,
tab curly braces lagana zaroori hai.

Aur curly braces ke saath return bhi explicitly likhna hota hai.

Syntax:

(parameters) => {
    // Statements
    return result;
}

---------------------------------------------------------
*/

let calculate = (num1, num2) => {

    // First calculation

    let addition = num1 + num2;

    // Second calculation

    let multiplication = num1 * num2;

    // Result return karna

    return addition + multiplication;
};

console.log("Calculate:", calculate(3, 4)); // 19


/*
=========================================================
19. ARROW FUNCTION WITHOUT PARAMETERS
=========================================================

Jab Arrow Function mein koi parameter nahi hota,
tab empty parentheses () lagana zaroori hai.

Syntax:

() => expression

---------------------------------------------------------
*/

let welcome = () => console.log("Welcome to JavaScript");

welcome();


/*
=========================================================
20. IMPLICIT RETURN VS EXPLICIT RETURN
=========================================================

Implicit Return:

Jab Arrow Function mein curly braces nahi hote,
aur expression directly likha hota hai,
tab value automatically return hoti hai.

Explicit Return:

Jab curly braces use karte hain,
tab return keyword explicitly likhna hota hai.

---------------------------------------------------------
*/

// Implicit Return

let implicitSum = (a, b) => a + b;

console.log(implicitSum(5, 5)); // 10


// Explicit Return

let explicitSum = (a, b) => {
    return a + b;
};

console.log(explicitSum(5, 5)); // 10


/*
=========================================================
21. ARROW FUNCTION MEIN OBJECT RETURN
=========================================================

Arrow Function se directly object return karte waqt
object ko parentheses () ke andar wrap karna hota hai.

Kyun?

Curly braces {} ko JavaScript Arrow Function ke block
ke roop mein interpret kar sakta hai.

---------------------------------------------------------
*/

// Correct Syntax

let getUser = () => ({
    name: "Sakir",
    age: 24,
    role: "Developer"
});

console.log(getUser());


// Incorrect Syntax Example

// let getUser1 = () => {
//     name: "Sakir",
//     age: 24
// };

// Ye object return karne ka correct syntax nahi hai.
// Curly braces yahan function block samjhe jaate hain.


/*
=========================================================
22. ARROW FUNCTION VS NORMAL FUNCTION
=========================================================

Normal Function:

1. function keyword se likh sakte hain.
2. Apna this context hota hai.
3. Apna arguments object hota hai.
4. Constructor ke roop mein use ho sakta hai
   (agar constructable function ho).
5. Function Declaration hoisting available hoti hai.

Arrow Function:

1. => operator se likhte hain.
2. Apna this nahi hota.
3. Apna arguments object nahi hota.
4. Constructor ke roop mein use nahi ho sakta.
5. Arrow Function Expression ke roop mein variable
   initialization se pehle call nahi kar sakte.

---------------------------------------------------------
*/


/*
=========================================================
23. ARROW FUNCTION MEIN THIS
=========================================================

this kya hota hai?

this ek special keyword hai jo current execution context
ke context mein kisi object ya related context ko refer karta hai.

Normal Function:
this ka value function ko call karne ke tareeke par depend karta hai.

Arrow Function:
Arrow Function apna this create nahi karta.
Ye surrounding lexical context se this leta hai.

---------------------------------------------------------
*/

// Normal Function with Object

let person1 = {

    name: "Sakir",

    greet: function() {

        // Yahan this person1 ko refer karega
        // Kyunki greet method person1 ke through call ho raha hai

        console.log("Hello", this.name);
    }
};

person1.greet(); // Hello Sakir


// Arrow Function with Object

let person2 = {

    name: "Sakir",

    greet: () => {

        // Arrow Function apna this nahi banata.
        // Ye surrounding scope ka this use karta hai.
        // Isliye object ke method ke roop mein
        // Arrow Function ko this ke liye use nahi karna chahiye.

        console.log("Hello", this.name);
    }
};

person2.greet();


/*
=========================================================
24. ARROW FUNCTION MEIN ARGUMENTS
=========================================================

Normal Function ke paas apna arguments object hota hai.

Arrow Function ke paas apna arguments object nahi hota.

Arguments object function ke received arguments ko
access karne ke liye use hota hai.

---------------------------------------------------------
*/

// Normal Function

function showArguments() {

    // arguments object available hai

    console.log(arguments);
}

showArguments(10, 20, 30);


// Arrow Function

// Arrow Function ke paas apna arguments object nahi hai.

// let showArrowArguments = () => {
//     console.log(arguments);
// };

// showArrowArguments(10, 20, 30);

// Is tarah ka use standalone arrow function mein
// arguments ke liye nahi karna chahiye.


// Arrow Function mein rest parameter ka use kar sakte hain

let showNumbers = (...numbers) => {

    // Rest Parameter sabhi received arguments ko
    // ek array mein collect karta hai.

    console.log(numbers);
};

showNumbers(10, 20, 30, 40);


/*
=========================================================
25. ARROW FUNCTION CONSTRUCTOR NAHI HOTA
=========================================================

Normal Constructor Function ko new ke saath use kar sakte hain.

Arrow Function ko new ke saath use nahi kar sakte.

---------------------------------------------------------
*/

// Normal Constructor Function

function Employee(name) {

    // this new object ko refer karega

    this.name = name;
}

let emp1 = new Employee("Sakir");

console.log(emp1.name);


// Arrow Function Constructor nahi hota

// let EmployeeArrow = (name) => {
//     this.name = name;
// };

// let emp2 = new EmployeeArrow("Sakir");

// Error: Arrow Function constructor nahi hota.


/*
=========================================================
26. CALLBACK FUNCTION
=========================================================

Callback Function kya hota hai?

Jab hum kisi function ko doosre function ke argument
ke roop mein pass karte hain, use callback kehte hain.

Callback function ko doosra function execute kar sakta hai.

---------------------------------------------------------
*/

// Callback Function

function processData(callback) {

    // Callback function ko call kiya

    callback();
}

// Callback ko argument ke roop mein pass kiya

processData(function() {

    console.log("Callback executed");
});


// Arrow Callback

processData(() => {

    console.log("Arrow Callback executed");
});


/*
=========================================================
27. ARROW FUNCTION WITH setTimeout
=========================================================

setTimeout ek built-in JavaScript function hai jo
specified delay ke baad callback execute karta hai.

---------------------------------------------------------
*/

setTimeout(() => {

    // Ye callback 2 seconds ke baad execute hoga

    console.log("Executed after 2 seconds");

}, 2000);


/*
=========================================================
28. ARROW FUNCTION WITH ARRAY METHODS
=========================================================

Arrow Functions ko Array Methods ke saath commonly use karte hain.

Important Array Methods:

1. map()
2. filter()
3. forEach()
4. find()
5. reduce()

---------------------------------------------------------
*/

// Array

let numbers = [1, 2, 3, 4, 5];


// forEach()

// forEach array ke har element par callback execute karta hai.
// Ye array ko iterate karne ke liye use hota hai.

numbers.forEach(num => {

    console.log("Number:", num);
});


// map()

// map har element par operation perform karta hai
// aur ek naya array return karta hai.

let doubled = numbers.map(num => num * 2);

console.log("Doubled:", doubled);


// filter()

// filter condition ke according elements select karta hai.
// Aur ek naya array return karta hai.

let evenNumbers = numbers.filter(num => num % 2 === 0);

console.log("Even Numbers:", evenNumbers);


// find()

// find condition match karne wala pehla element return karta hai.
// Agar koi element nahi mila, to undefined return hota hai.

let foundNumber = numbers.find(num => num > 3);

console.log("Found:", foundNumber);


// reduce()

// reduce array ke elements ko ek single value mein
// combine karne ke liye use hota hai.

let totalNumbers = numbers.reduce((total, num) => {

    // total accumulator hai
    // num current element hai

    return total + num;

}, 0);

console.log("Total:", totalNumbers);


/*
=========================================================
29. FUNCTION DECLARATION / EXPRESSION / ARROW
=========================================================

Function Declaration:

function add(a, b) {
    return a + b;
}

---------------------------------------------------------

Function Expression:

let add = function(a, b) {
    return a + b;
};

---------------------------------------------------------

Arrow Function:

let add = (a, b) => a + b;

---------------------------------------------------------

Arrow Function Multiple Statements:

let add = (a, b) => {
    let result = a + b;
    return result;
};

---------------------------------------------------------
*/


/*
=========================================================
30. COMMON MISTAKES
=========================================================

Mistake 1:

Function ko call karna bhool jaana.

function greet() {
    console.log("Hello");
}

// Sirf definition likhne se function execute nahi hota.
// greet(); likhna zaroori hai.


---------------------------------------------------------

Mistake 2:

Return ko bhool jaana.

function sum(a, b) {
    a + b;
}

// Function result ko return nahi karega.
// Is function ka result undefined hoga.


---------------------------------------------------------

Mistake 3:

Arrow Function mein curly braces use karna
aur return nahi likhna.

let sum = (a, b) => {
    a + b;
};

// Ye automatically return nahi karega.
// Curly braces ke saath explicit return chahiye.


---------------------------------------------------------

Mistake 4:

Multiple Parameters mein parentheses hata dena.

let sum = a, b => a + b;

// Invalid Syntax

// Correct:

let sum = (a, b) => a + b;


---------------------------------------------------------

Mistake 5:

Arrow Function mein object return karte waqt
parentheses nahi lagana.

let user = () => ({
    name: "Sakir"
});

// Object ko parentheses ke andar wrap karna
// direct object return ke liye important hai.


=========================================================
                END OF FUNCTION NOTES
=========================================================
*/
