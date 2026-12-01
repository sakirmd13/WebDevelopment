
// ==========================================================
// JAVASCRIPT CONDITIONAL STATEMENTS
// ==========================================================

// Conditional Statements kya hote hain?
//
// Conditional Statements ka use decision-making ke liye hota hai.
// Ye condition ke result (true ya false) ke basis par
// decide karte hain ki kaunsa code execute hoga.
//
// Example:
// Agar user login hai -> Dashboard show karo.
// Agar login nahi hai -> Login page show karo.
//
// Conditional Statements ke types:
//
// 1. if
// 2. if...else
// 3. if...else if...else
// 4. Nested if...else
// 5. switch...case
// 6. Ternary Operator


// ==========================================================
// 1. IF STATEMENT
// ==========================================================

// Definition:
//
// if statement tab execute hota hai jab condition true hoti hai.
//
// Syntax:
//
// if (condition) {
//     // Condition true hone par code execute hoga
// }
//
// Working:
//
// 1. Condition check hoti hai.
// 2. Condition true -> if block execute hoga.
// 3. Condition false -> if block skip ho jayega.
//
// Example:

if (true) {
    console.log("Condition is True");
}

// Output:
// Condition is True


// ----------------------------------------------------------
// IF WITH FALSE CONDITION
// ----------------------------------------------------------

// Condition false hone par if block execute nahi hota.

if (false) {
    console.log("This code will not execute");
}


// ----------------------------------------------------------
// IF WITH VARIABLE
// ----------------------------------------------------------

// Variable ki value ko condition mein use kar sakte hain.

const isLoggedIn = true;

if (isLoggedIn) {

    // Agar isLoggedIn true hai to ye execute hoga

    console.log("User is Logged In");
}


// ----------------------------------------------------------
// IF WITH COMPARISON OPERATOR
// ----------------------------------------------------------

// Comparison Operators ka result Boolean hota hai.
// Boolean ka matlab true ya false.
//
// Example:
//
// 10 > 5 -> true
// 10 < 5 -> false

const age = 24;

if (age >= 18) {

    console.log("You are eligible to vote");
}


// ==========================================================
// 2. IF...ELSE STATEMENT
// ==========================================================

// Definition:
//
// if...else statement ka use tab hota hai jab
// hume true aur false dono conditions ke liye
// alag-alag code execute karna ho.
//
// if:
// Condition true hone par execute hota hai.
//
// else:
// Condition false hone par execute hota hai.
//
// Syntax:
//
// if (condition) {
//     // True block
// } else {
//     // False block
// }
//
// Example:

if (false) {

    console.log("In the True Block");

} else {

    console.log("In the False Block");
}

// Output:
// In the False Block


// ----------------------------------------------------------
// IF...ELSE WITH BOOLEAN VARIABLE
// ----------------------------------------------------------

const isOnline = false;

if (isOnline) {

    console.log("User is Online");

} else {

    console.log("User is Offline");
}


// ----------------------------------------------------------
// IF...ELSE WITH TEMPERATURE
// ----------------------------------------------------------

const temperature = 40;

if (temperature >= 30) {

    console.log("It is Warm");

} else {

    console.log("It is Cool");
}


// ----------------------------------------------------------
// IF...ELSE WITH AGE
// ----------------------------------------------------------

const userAge = 16;

if (userAge >= 18) {

    console.log("You are an Adult");

} else {

    console.log("You are a Minor");
}


// ==========================================================
// 3. IF...ELSE IF...ELSE
// ==========================================================

// Definition:
//
// Jab hume multiple conditions check karni hoti hain,
// tab if...else if...else use karte hain.
//
// Working:
//
// 1. Sabse pehle if condition check hoti hai.
// 2. True -> uska block execute hota hai.
// 3. False -> next else if condition check hoti hai.
// 4. Pehli true condition execute hone ke baad
//    baaki conditions skip ho jaati hain.
// 5. Agar koi condition true nahi hoti,
//    to else block execute hota hai.
//
// Syntax:
//
// if (condition1) {
//     // Code
// } else if (condition2) {
//     // Code
// } else if (condition3) {
//     // Code
// } else {
//     // Default code
// }
//
// Example:

const marks = 85;

if (marks >= 90) {

    console.log("Grade A+");

} else if (marks >= 80) {

    console.log("Grade A");

} else if (marks >= 70) {

    console.log("Grade B");

} else if (marks >= 60) {

    console.log("Grade C");

} else if (marks >= 50) {

    console.log("Grade D");

} else {

    console.log("Fail");
}

// Output:
// Grade A


// ----------------------------------------------------------
// IF...ELSE IF...ELSE WITH DAY
// ----------------------------------------------------------

// === Strict Equality Operator
//
// === value aur data type dono compare karta hai.
//
// Example:
// 5 === 5 -> true
// 5 === "5" -> false

let day = "Thursday";

if (day === "Monday") {

    console.log("1st Day of the Week");

} else if (day === "Tuesday") {

    console.log("2nd Day of the Week");

} else if (day === "Wednesday") {

    console.log("3rd Day of the Week");

} else if (day === "Thursday") {

    console.log("4th Day of the Week");

} else if (day === "Friday") {

    console.log("5th Day of the Week");

} else if (day === "Saturday") {

    console.log("6th Day of the Week");

} else if (day === "Sunday") {

    console.log("7th Day of the Week");

} else {

    console.log("Wrong Day");
}


// ==========================================================
// 4. NESTED IF...ELSE
// ==========================================================

// Definition:
//
// Nested ka matlab ek block ke andar doosra block.
//
// Nested if ka matlab ek if statement ke andar
// doosra if statement.
//
// Inner condition tabhi check hoti hai jab outer
// condition ka relevant block execute hota hai.
//
// Syntax:
//
// if (condition1) {
//
//     if (condition2) {
//         // Code
//     } else {
//         // Code
//     }
//
// } else {
//     // Code
// }
//
// Example:

const loggedIn = true;
const hasSubscription = true;

if (loggedIn) {

    // Outer condition true hai

    if (hasSubscription) {

        // Inner condition bhi true hai

        console.log("You can access Premium Content");

    } else {

        console.log("You don't have Premium Content");
    }

} else {

    console.log("Please Login");
}


// ----------------------------------------------------------
// NESTED IF WITH MULTIPLE CONDITIONS
// ----------------------------------------------------------

const loginStatus = true;
const subscriptionStatus = false;
const wantsUpgrade = true;

if (loginStatus) {

    // User login hai

    if (subscriptionStatus) {

        console.log("You can access Premium Content");

    } else {

        // Subscription nahi hai

        if (wantsUpgrade) {

            console.log("Please Upgrade Your Subscription");

        } else {

            console.log("You don't have Premium Content");
        }
    }

} else {

    console.log("Please Login");
}


// ==========================================================
// 5. NESTED IF KO SIMPLIFY KARNA
// ==========================================================

// Definition:
//
// Deep Nested Conditions ko kabhi-kabhi
// else if ya logical operators ke through simplify kar sakte hain.
//
// Isse code readable aur maintainable banta hai.
//
// Example:
//
// Nested condition:

const userLogin = true;
const userSubscription = false;
const upgradePreference = true;

if (userLogin) {

    if (userSubscription) {

        console.log("Premium Access");

    } else if (upgradePreference) {

        console.log("Please Upgrade");

    } else {

        console.log("No Premium Access");
    }

} else {

    console.log("Please Login");
}


// ----------------------------------------------------------
// SAME LOGIC USING ELSE IF
// ----------------------------------------------------------

const login = true;
const subscription = false;
const upgrade = true;

if (!login) {

    console.log("Please Login");

} else if (subscription) {

    console.log("Premium Access");

} else if (upgrade) {

    console.log("Please Upgrade");

} else {

    console.log("No Premium Access");
}


// ==========================================================
// 6. SWITCH...CASE
// ==========================================================

// Definition:
//
// switch statement ka use ek expression ya value ko
// multiple exact case values ke saath compare karne ke liye hota hai.
//
// switch:
// Value ko check karta hai.
//
// case:
// Specific matching value.
//
// break:
// Switch block se bahar nikalta hai.
//
// default:
// Jab koi case match nahi hota,
// tab default block execute hota hai.
//
// Syntax:
//
// switch (expression) {
//
//     case value1:
//         // Code
//         break;
//
//     case value2:
//         // Code
//         break;
//
//     default:
//         // Default code
// }
//
// Example:

const num = 3;

switch (num) {

    case 1:
        console.log("One");
        break;

    case 2:
        console.log("Two");
        break;

    case 3:
        console.log("Three");
        break;

    default:
        console.log("Unknown Number");
}


// ----------------------------------------------------------
// SWITCH WITH STRING
// ----------------------------------------------------------

const userRole = "admin";

switch (userRole) {

    case "admin":
        console.log("Admin Dashboard");
        break;

    case "user":
        console.log("User Dashboard");
        break;

    case "guest":
        console.log("Guest Dashboard");
        break;

    default:
        console.log("Invalid Role");
}


// ----------------------------------------------------------
// SWITCH WITHOUT BREAK
// ----------------------------------------------------------

// Definition:
//
// Agar matching case ke baad break nahi lagate,
// to execution agle cases mein continue ho sakta hai.
//
// Is behavior ko Fall-through kehte hain.
//
// Example:

const value = 1;

switch (value) {

    case 1:
        console.log("One");

    case 2:
        console.log("Two");

    case 3:
        console.log("Three");

    default:
        console.log("Default");
}

// Output:
// One
// Two
// Three
// Default


// ----------------------------------------------------------
// SWITCH WITH MULTIPLE CASES
// ----------------------------------------------------------

// Multiple cases ko same code se handle kar sakte hain.
// Jab cases ke beech break nahi hota,
// to matching case se neeche wale block tak execution chalta hai.
//
// Example:

const weekendDay = "Saturday";

switch (weekendDay) {

    case "Saturday":
    case "Sunday":

        console.log("Weekend");
        break;

    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":

        console.log("Weekday");
        break;

    default:

        console.log("Invalid Day");
}


// ==========================================================
// 7. TERNARY OPERATOR
// ==========================================================

// Definition:
//
// Ternary Operator conditional statement ka short form hai.
//
// Isme 3 parts hote hain:
//
// 1. Condition
// 2. True expression
// 3. False expression
//
// Syntax:
//
// condition ? trueExpression : falseExpression;
//
// Working:
//
// Condition true -> true expression.
// Condition false -> false expression.
//
// Example:

const age1 = 20;

const result = age1 >= 18 ? "Adult" : "Minor";

console.log(result);


// ----------------------------------------------------------
// TERNARY WITH IF...ELSE COMPARISON
// ----------------------------------------------------------

// Normal if...else:

const age2 = 15;

if (age2 >= 18) {

    console.log("Adult");

} else {

    console.log("Minor");
}


// Same logic using Ternary Operator:

const age3 = 15;

const ageResult = age3 >= 18 ? "Adult" : "Minor";

console.log(ageResult);


// ----------------------------------------------------------
// TERNARY WITH MULTIPLE CONDITIONS
// ----------------------------------------------------------

// Nested Ternary:
// Multiple conditions ko ternary ke through bhi check kar sakte hain.
//
// Lekin bahut zyada nested ternary code ko difficult bana sakta hai.
// Readability ke liye if...else if better ho sakta hai.

const marks1 = 75;

const grade = marks1 >= 90 ? "A+" :
              marks1 >= 80 ? "A" :
              marks1 >= 70 ? "B" :
              marks1 >= 60 ? "C" :
              "Fail";

console.log("Grade:", grade);


// ==========================================================
// 8. LOGICAL OPERATORS
// ==========================================================

// Definition:
//
// Logical Operators multiple conditions ko combine
// ya invert karne ke liye use hote hain.
//
// Important Logical Operators:
//
// 1. && -> AND
// 2. || -> OR
// 3. !  -> NOT


// ----------------------------------------------------------
// AND OPERATOR (&&)
// ----------------------------------------------------------

// AND Operator:
// Dono conditions true hone par result true hota hai.
//
// Condition 1 && Condition 2
//
// true && true -> true
// true && false -> false
// false && true -> false
// false && false -> false

const userAge1 = 22;
const hasID = true;

if (userAge1 >= 18 && hasID) {

    console.log("You are Eligible");

} else {

    console.log("You are Not Eligible");
}


// ----------------------------------------------------------
// OR OPERATOR (||)
// ----------------------------------------------------------

// OR Operator:
// Koi ek condition true hone par result true hota hai.
//
// true || true -> true
// true || false -> true
// false || true -> true
// false || false -> false

const isAdmin = false;
const isManager = true;

if (isAdmin || isManager) {

    console.log("Access Granted");

} else {

    console.log("Access Denied");
}


// ----------------------------------------------------------
// NOT OPERATOR (!)
// ----------------------------------------------------------

// NOT Operator:
// Boolean result ko opposite kar deta hai.
//
// !true -> false
// !false -> true

const isActive = false;

if (!isActive) {

    console.log("Account is Inactive");

} else {

    console.log("Account is Active");
}


// ==========================================================
// 9. COMPARISON OPERATORS
// ==========================================================

// Definition:
//
// Comparison Operators do values ko compare karte hain.
//
// Comparison ka result Boolean hota hai.
// Boolean -> true ya false.
//
// Operators:
//
// >   Greater Than
// <   Less Than
// >=  Greater Than or Equal
// <=  Less Than or Equal
// ==  Loose Equality
// === Strict Equality
// !=  Loose Inequality
// !== Strict Inequality


// Greater Than

console.log(10 > 5); // true


// Less Than

console.log(10 < 5); // false


// Greater Than or Equal

console.log(10 >= 10); // true


// Less Than or Equal

console.log(5 <= 10); // true


// Loose Equality
// == value compare karta hai aur type conversion ho sakta hai.

console.log(5 == "5"); // true


// Strict Equality
// === value aur type dono compare karta hai.

console.log(5 === "5"); // false


// Loose Inequality

console.log(5 != "5"); // false


// Strict Inequality

console.log(5 !== "5"); // true


// ==========================================================
// 10. TRUTHY AND FALSY VALUES
// ==========================================================

// Definition:
//
// JavaScript mein values ko condition ke andar
// Boolean context mein evaluate kiya jaata hai.
//
// Kuch values true behave karti hain (Truthy).
// Kuch values false behave karti hain (Falsy).
//
// Falsy Values:
//
// 1. false
// 2. 0
// 3. -0
// 4. 0n
// 5. ""
// 6. null
// 7. undefined
// 8. NaN
//
// Baaki commonly used values truthy hoti hain,
// jaise non-empty strings, non-zero numbers, objects aur arrays.
//
// Example:

if (0) {

    console.log("Truthy");

} else {

    console.log("Falsy");
}


// ----------------------------------------------------------
// TRUTHY VALUE
// ----------------------------------------------------------

if ("Hello") {

    console.log("Truthy Value");
}


// ----------------------------------------------------------
// FALSY VALUE
// ----------------------------------------------------------

if ("") {

    console.log("Truthy");

} else {

    console.log("Falsy");
}


// ----------------------------------------------------------
// TRUTHY AND FALSY WITH VARIABLES
// ----------------------------------------------------------

const username = "";

if (username) {

    console.log("Username Available");

} else {

    console.log("Username Missing");
}


// ----------------------------------------------------------
// TRUTHY VALUES EXAMPLES
// ----------------------------------------------------------

// Non-empty String -> Truthy

if ("Sakir") {
    console.log("String is Truthy");
}


// Non-zero Number -> Truthy

if (10) {
    console.log("Number is Truthy");
}


// Empty Array -> Truthy

if ([]) {
    console.log("Array is Truthy");
}


// Empty Object -> Truthy

if ({}) {
    console.log("Object is Truthy");
}


// ==========================================================
// 11. NULLISH AND OPTIONAL CONDITIONS (BASIC)
// ==========================================================

// Nullish Coalescing Operator (??)
//
// ?? tab right side ki value return karta hai
// jab left side null ya undefined ho.
//
// Ye false, 0 aur empty string ko nullish nahi samajhta.
//
// Example:

const userName = null;

const displayName = userName ?? "Guest";

console.log(displayName); // Guest


// ----------------------------------------------------------
// NULLISH VS OR
// ----------------------------------------------------------

// OR (||):
// Falsy values par fallback deta hai.
//
// Nullish (??):
// Sirf null aur undefined par fallback deta hai.

const score = 0;

console.log(score || 100); // 100

console.log(score ?? 100); // 0


// ==========================================================
// 12. REAL-WORLD EXAMPLE: LOGIN SYSTEM
// ==========================================================

// Definition:
//
// Conditions ka use real applications mein
// authentication aur authorization ke liye hota hai.
//
// Authentication:
// User ka login status check karna.
//
// Authorization:
// User ko kis resource ka access milega.
//
// Example:

const isUserLoggedIn = true;
const isVerified = true;

if (!isUserLoggedIn) {

    console.log("Please Login");

} else if (!isVerified) {

    console.log("Please Verify Your Account");

} else {

    console.log("Welcome to Dashboard");
}


// ==========================================================
// 13. REAL-WORLD EXAMPLE: E-COMMERCE DISCOUNT
// ==========================================================

// Discount calculate karne ke liye conditions.
//
// Total Amount:
// 5000 ya usse zyada -> 20% discount.
// 3000 ya usse zyada -> 10% discount.
// 1000 ya usse zyada -> 5% discount.
// Otherwise -> No Discount.

const orderAmount = 4000;

if (orderAmount >= 5000) {

    console.log("20% Discount");

} else if (orderAmount >= 3000) {

    console.log("10% Discount");

} else if (orderAmount >= 1000) {

    console.log("5% Discount");

} else {

    console.log("No Discount");
}


// ==========================================================
// 14. REAL-WORLD EXAMPLE: ATM
// ==========================================================

// ATM mein withdrawal check karne ke liye
// conditions ka use kar sakte hain.

const balance = 10000;
const withdrawalAmount = 5000;

if (withdrawalAmount <= 0) {

    console.log("Invalid Withdrawal Amount");

} else if (withdrawalAmount > balance) {

    console.log("Insufficient Balance");

} else {

    console.log("Withdrawal Successful");
}


// ==========================================================
// 15. REAL-WORLD EXAMPLE: NUMBER CHECKING
// ==========================================================

// Positive, Negative aur Zero check karna.
//
// Condition:
// Number > 0 -> Positive.
// Number < 0 -> Negative.
// Number === 0 -> Zero.

const number = -5;

if (number > 0) {

    console.log("Positive Number");

} else if (number < 0) {

    console.log("Negative Number");

} else {

    console.log("Zero");
}


// ==========================================================
// 16. REAL-WORLD EXAMPLE: EVEN AND ODD
// ==========================================================

// Modulus Operator (%):
// Remainder calculate karta hai.
//
// Even:
// Number % 2 === 0.
//
// Odd:
// Number % 2 !== 0.

const checkNumber = 8;

if (checkNumber % 2 === 0) {

    console.log("Even Number");

} else {

    console.log("Odd Number");
}


// ==========================================================
// 17. REAL-WORLD EXAMPLE: GRADE SYSTEM
// ==========================================================

// Marks ke basis par grade calculate karna.
//
// 90-100 -> A+
// 80-89 -> A
// 70-79 -> B
// 60-69 -> C
// 50-59 -> D
// Below 50 -> Fail
//
// Invalid Marks:
// 0 se kam ya 100 se zyada.

const studentMarks = 85;

if (studentMarks < 0 || studentMarks > 100) {

    console.log("Invalid Marks");

} else if (studentMarks >= 90) {

    console.log("Grade A+");

} else if (studentMarks >= 80) {

    console.log("Grade A");

} else if (studentMarks >= 70) {

    console.log("Grade B");

} else if (studentMarks >= 60) {

    console.log("Grade C");

} else if (studentMarks >= 50) {

    console.log("Grade D");

} else {

    console.log("Fail");
}


// ==========================================================
// 18. COMMON MISTAKES
// ==========================================================

// Mistake 1:
// if ke andar assignment operator = use karna.
//
// = Assignment Operator:
// Value assign karta hai.
//
// == Equality Operator:
// Values compare karta hai, coercion possible hai.
//
// === Strict Equality Operator:
// Value aur type compare karta hai.
//
// Correct comparison ke liye generally === use karo.
//
// ----------------------------------------------------------
//
// Mistake 2:
//
// if (10 = 5) {
//     console.log("True");
// }
//
// Ye invalid syntax hai.
// Assignment operator ke left side mein
// assignable expression hona chahiye.
//
// ----------------------------------------------------------
//
// Mistake 3:
//
// if (10 == "10") {
//     console.log("True");
// }
//
// Ye true hai, kyunki == type conversion kar sakta hai.
//
// Strict comparison:
//
// if (10 === "10") {
//     console.log("True");
// }
//
// Ye false hoga.
//
// ----------------------------------------------------------
//
// Mistake 4:
//
// if (condition) {
//     // Code
// }
// else if (condition) {
//     // Code
// }
// else {
//     // Code
// }
//
// Else if aur else ko apne matching if ke saath
// proper order mein likhna zaroori hai.
//
// ----------------------------------------------------------
//
// Mistake 5:
//
// const age = 20;
//
// if (age >= 18); {
//     console.log("Adult");
// }
//
// Extra semicolon if statement ko empty statement bana deta hai.
// Is example mein block condition se independent execute hoga.
//
// Correct:
//
// if (age >= 18) {
//     console.log("Adult");
// }
//
// ----------------------------------------------------------
//
// Mistake 6:
//
// switch (number) {
//     case 1:
//         console.log("One");
//     case 2:
//         console.log("Two");
// }
//
// Break na hone se fall-through ho sakta hai.
// Jab fall-through intended nahi ho, break use karo.
//
// ----------------------------------------------------------
//
// Mistake 7:
//
// Deep Nested Conditions.
//
// Bahut zyada nesting se code difficult ho sakta hai.
// Else-if chain, early return ya logical operators
// se code simplify karne ki koshish karo.


// ==========================================================
// 19. IF VS SWITCH VS TERNARY
// ==========================================================

// IF:
//
// Complex conditions check karne ke liye use hota hai.
//
// Example:
// if (age >= 18 && hasID) {
//     console.log("Eligible");
// }
//
// ----------------------------------------------------------
//
// ELSE IF:
//
// Multiple ranges ya conditions check karne ke liye.
//
// Example:
// if (marks >= 90) {
//     console.log("A");
// } else if (marks >= 80) {
//     console.log("B");
// }
//
// ----------------------------------------------------------
//
// SWITCH:
//
// Ek expression ki exact matching values check karne ke liye.
//
// Example:
// switch (role) {
//     case "admin":
//         console.log("Admin");
//         break;
// }
//
// ----------------------------------------------------------
//
// TERNARY:
//
// Simple condition ke liye shorter expression.
//
// Example:
// const result = age >= 18 ? "Adult" : "Minor";


// ==========================================================
// END OF JAVASCRIPT CONDITIONAL STATEMENTS NOTES
// ==========================================================

