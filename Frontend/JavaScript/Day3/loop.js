

// ==========================================================
// JAVASCRIPT LOOPS
// ==========================================================

// Loop kya hota hai?
// Loop ka use kisi code ko baar-baar execute karne ke liye hota hai.
// Agar hume same code multiple times execute karna ho,
// to hum loop ka use karte hain.
//
// Loops ke fayde:
// 1. Repeated code likhne ki zarurat nahi hoti.
// 2. Code short aur readable banta hai.
// 3. Time save hota hai.
// 4. Arrays aur data ko iterate karne mein help karta hai.
//
// JavaScript mein important loops:
// 1. For Loop
// 2. While Loop
// 3. Do While Loop
//
// Loop control statements:
// 1. Break
// 2. Continue


// ==========================================================
// 1. FOR LOOP
// ==========================================================

// Definition:
// For loop ka use tab kiya jata hai jab hume pata ho
// ki code ko kitni baar execute karna hai.
//
// Syntax:
//
// for (initialization; condition; update) {
//     // Code
// }
//
// Initialization:
// Loop variable ko initialize karta hai. Ye ek baar execute hota hai.
//
// Condition:
// Har iteration se pehle condition check hoti hai.
// Condition true hone par loop execute hota hai.
//
// Update:
// Har iteration ke baad variable ki value change hoti hai.
//
// Working:
// 1. Initialization
// 2. Condition check
// 3. Code execute
// 4. Update
// 5. Condition dobara check
// 6. Condition false hone par loop stop
//
// Example:

for (let i = 1; i <= 10; i++) {
    console.log(`Items ${i} = ${i}`);
}


// ==========================================================
// 2. FOR LOOP DRY RUN
// ==========================================================

// Dry Run kya hota hai?
// Dry run ka matlab code ko manually step-by-step execute karna
// aur har variable ki value track karna.
//
// Code:

// for (let i = 1; i <= 3; i++) {
//     console.log(i);
// }
//
// Dry Run:
//
// Initialization: i = 1
//
// Iteration 1:
// i = 1
// Condition: 1 <= 3 -> true
// Output: 1
// Update: i = 2
//
// Iteration 2:
// i = 2
// Condition: 2 <= 3 -> true
// Output: 2
// Update: i = 3
//
// Iteration 3:
// i = 3
// Condition: 3 <= 3 -> true
// Output: 3
// Update: i = 4
//
// Iteration 4:
// i = 4
// Condition: 4 <= 3 -> false
// Loop stop.
//
// Output:
// 1
// 2
// 3


// ==========================================================
// 3. REVERSE FOR LOOP
// ==========================================================

// Definition:
// Reverse loop mein loop variable ko reverse direction mein
// change kiya jata hai.
//
// Normal loop:
// i++
//
// Reverse loop:
// i--
//
// Example: 10 se 1 tak print karna.

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// Explanation:
// i = 10 se start hoga.
// Jab tak i >= 1 hai, loop execute hoga.
// Har iteration mein i ki value 1 decrease hogi.


// ==========================================================
// 4. FOR LOOP WITH DIFFERENT INCREMENT
// ==========================================================

// i += 2 ka matlab i ki value 2 se increase karna.
// i += 3 ka matlab i ki value 3 se increase karna.

for (let i = 1; i <= 10; i += 2) {
    console.log(i);
}

// Output:
// 1
// 3
// 5
// 7
// 9


// ==========================================================
// 5. WHILE LOOP
// ==========================================================

// Definition:
// While loop condition true hone tak code ko repeatedly
// execute karta hai.
//
// Syntax:
//
// initialization;
//
// while (condition) {
//     // Code
//     update;
// }
//
// Initialization:
// Loop variable ki starting value.
//
// Condition:
// Condition true hone par code execute hota hai.
//
// Update:
// Loop variable ko change karta hai.
//
// Important:
// While loop mein initialization aur update manually
// manage karna hota hai.
//
// Agar update nahi kiya, to infinite loop ho sakta hai.
//
// Example:

let i = 1;

while (i <= 5) {

    console.log(`Items ${i} = ${i}`);

    // Har iteration ke baad i ki value increase hogi
    i++;
}


// ==========================================================
// 6. WHILE LOOP REVERSE
// ==========================================================

// 10 se 1 tak print karna.

let num = 10;

while (num >= 1) {

    console.log(num);

    // Value ko decrease karna
    num--;
}


// ==========================================================
// 7. DO WHILE LOOP
// ==========================================================

// Definition:
// Do While loop mein code block pehle execute hota hai,
// uske baad condition check hoti hai.
//
// Isliye Do While loop minimum ek baar execute hota hai,
// chahe condition false hi kyu na ho.
//
// Syntax:
//
// initialization;
//
// do {
//     // Code
//     update;
// } while (condition);
//
// Working:
// 1. Code execute
// 2. Update
// 3. Condition check
// 4. True -> repeat
// 5. False -> stop
//
// Example:

let j = 1;

do {

    console.log(`Items ${j} = ${j}`);

    j++;

} while (j <= 5);


// ==========================================================
// 8. DO WHILE WITH FALSE CONDITION
// ==========================================================

// Definition:
// Do While loop condition false hone par bhi
// ek baar execute hota hai.
//
// Example:

let k = 10;

do {

    console.log("Executed:", k);

    k++;

} while (k <= 5);

// Output:
// Executed: 10
//
// Kyunki do block condition check hone se pehle execute hota hai.


// ==========================================================
// 9. BREAK STATEMENT
// ==========================================================

// Definition:
// Break statement loop ko immediately stop kar deta hai.
//
// Jab break execute hota hai, loop se bahar aa jate hain.
//
// Syntax:
//
// if (condition) {
//     break;
// }
//
// Example:

for (let i = 1; i <= 10; i++) {

    if (i === 5) {

        // i ki value 5 hone par loop stop ho jayega
        break;
    }

    console.log(i);
}

// Output:
// 1
// 2
// 3
// 4


// ==========================================================
// 10. BREAK WITH WHILE LOOP
// ==========================================================

let a = 1;

while (a <= 10) {

    if (a === 6) {
        break;
    }

    console.log(a);

    a++;
}


// ==========================================================
// 11. CONTINUE STATEMENT
// ==========================================================

// Definition:
// Continue statement current iteration ko skip karta hai
// aur loop ki next iteration par move karta hai.
//
// Break:
// Loop ko completely stop kar deta hai.
//
// Continue:
// Sirf current iteration skip karta hai.
//
// Example: 3 ko skip karna.

for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue;
    }

    console.log(i);
}

// Output:
// 1
// 2
// 4
// 5


// ==========================================================
// 12. CONTINUE WITH MULTIPLE VALUES
// ==========================================================

// Multiple values ko skip karna.
//
// || (OR) operator ka use condition mein hota hai.
//
// Agar kisi bhi condition ki value true hoti hai,
// continue execute hota hai.

for (let i = 1; i <= 10; i++) {

    if (i === 3 || i === 7 || i === 9) {
        continue;
    }

    console.log(i);
}


// ==========================================================
// 13. CONTINUE WITH EVEN NUMBERS
// ==========================================================

// Definition:
// Odd numbers ko skip karke even numbers print karna.
//
// % (Modulus) operator remainder return karta hai.
//
// i % 2:
// Agar remainder 0 hai -> Even
// Agar remainder 1 hai -> Odd
//
// i % 2 !== 0:
// Odd number.
//
// Continue:
// Odd number ko skip karega.

for (let i = 1; i <= 10; i++) {

    if (i % 2 !== 0) {
        continue;
    }

    console.log("Even:", i);
}


// ==========================================================
// 14. ODD NUMBERS
// ==========================================================

// Odd numbers print karne ke liye
// i % 2 !== 0 condition use kar sakte hain.

for (let i = 1; i <= 10; i++) {

    if (i % 2 !== 0) {
        console.log("Odd:", i);
    }
}


// ==========================================================
// 15. EVEN NUMBERS
// ==========================================================

// Even numbers print karne ke liye
// i % 2 === 0 condition use karte hain.

for (let i = 1; i <= 10; i++) {

    if (i % 2 === 0) {
        console.log("Even:", i);
    }
}


// ==========================================================
// 16. MULTIPLICATION TABLE
// ==========================================================

// Definition:
// Loop ka use multiplication table print karne ke liye hota hai.
//
// 1. j = 1 -> Starting value.
// 2. j <= 10 -> Condition.
// 3. j++ -> Har iteration mein 1 increase.
// 4. 5 * j -> Multiplication.
//
// Example: 5 ka table.

for (let j = 1; j <= 10; j++) {

    console.log(`5 * ${j} = ${5 * j}`);
}


// ==========================================================
// 17. USER-DEFINED MULTIPLICATION TABLE
// ==========================================================

// Kisi bhi number ka table print karna.
//
// Is example mein number variable ke through
// table ko dynamic banaya gaya hai.

let tableNumber = 7;

for (let i = 1; i <= 10; i++) {

    console.log(`${tableNumber} * ${i} = ${tableNumber * i}`);
}


// ==========================================================
// 18. SUM OF NUMBERS
// ==========================================================

// Definition:
// Loop ke through multiple numbers ko add karke
// ek total value calculate karna.
//
// total = total + i
// Ya
// total += i
//
// Example: 1 se 10 tak numbers ka sum.

let total = 0;

for (let i = 1; i <= 10; i++) {

    // Har number ko total mein add karna
    total += i;
}

console.log("Total Sum:", total);

// Output: 55


// ==========================================================
// 19. SUM OF EVEN NUMBERS
// ==========================================================

// 1 se 10 tak even numbers ka sum.

let evenSum = 0;

for (let i = 1; i <= 10; i++) {

    if (i % 2 === 0) {

        // Sirf even numbers add honge
        evenSum += i;
    }
}

console.log("Even Sum:", evenSum);

// Output: 30


// ==========================================================
// 20. SUM OF ODD NUMBERS
// ==========================================================

// 1 se 10 tak odd numbers ka sum.

let oddSum = 0;

for (let i = 1; i <= 10; i++) {

    if (i % 2 !== 0) {

        // Sirf odd numbers add honge
        oddSum += i;
    }
}

console.log("Odd Sum:", oddSum);

// Output: 25


// ==========================================================
// 21. FACTORIAL USING FOR LOOP
// ==========================================================

// Definition:
// Factorial kisi positive integer ke us number se lekar
// 1 tak ke sabhi integers ka product hota hai.
//
// Example:
// 5! = 5 * 4 * 3 * 2 * 1 = 120
//
// factorial = 1 se initialize karte hain.
// Kyunki multiplication mein 1 identity value hoti hai.
//
// Example:

let factorial = 1;

for (let i = 5; i >= 1; i--) {

    // Har number ko factorial ke saath multiply karna
    factorial *= i;
}

console.log("Factorial:", factorial);

// Output: 120


// ==========================================================
// 22. FACTORIAL OF USER-DEFINED NUMBER
// ==========================================================

// Kisi bhi number ka factorial calculate karna.

let factorialNumber = 4;
let factorialResult = 1;

for (let i = 1; i <= factorialNumber; i++) {

    factorialResult *= i;
}

console.log(`${factorialNumber}! = ${factorialResult}`);


// ==========================================================
// 23. NESTED FOR LOOP
// ==========================================================

// Definition:
// Jab ek loop ke andar doosra loop use kiya jata hai,
// use Nested Loop kehte hain.
//
// Outer Loop:
// Outer loop rows ya main iterations control karta hai.
//
// Inner Loop:
// Inner loop har outer iteration ke andar execute hota hai.
//
// Example:

for (let i = 1; i <= 3; i++) {

    // Outer Loop

    console.log("Outer:", i);

    for (let j = 1; j <= 2; j++) {

        // Inner Loop
        console.log("Inner:", j);
    }
}


// ==========================================================
// 24. NESTED FOR LOOP DRY RUN
// ==========================================================

// Code:
//
// for (let i = 1; i <= 2; i++) {
//     for (let j = 1; j <= 3; j++) {
//         console.log(i, j);
//     }
// }
//
// Dry Run:
//
// Outer i = 1
// Inner j = 1 -> Output 1 1
// Inner j = 2 -> Output 1 2
// Inner j = 3 -> Output 1 3
//
// Inner loop complete.
//
// Outer i = 2
// Inner j = 1 -> Output 2 1
// Inner j = 2 -> Output 2 2
// Inner j = 3 -> Output 2 3
//
// Inner loop complete.
//
// Total iterations:
// Outer Loop = 2
// Inner Loop = 3
// Total executions = 2 * 3 = 6


// ==========================================================
// 25. NESTED LOOP - STAR PATTERN
// ==========================================================

// Definition:
// Nested Loop ka use patterns print karne mein bhi hota hai.
//
// Outer Loop:
// Rows control karta hai.
//
// Inner Loop:
// Har row mein stars print karta hai.
//
// Example:

for (let i = 1; i <= 5; i++) {

    // Outer loop rows control karta hai

    for (let j = 1; j <= 5; j++) {

        // Inner loop stars print karta hai
        console.log("*");
    }
}


// ==========================================================
// 26. STAR PATTERN - HORIZONTAL ROW
// ==========================================================

// Har row mein stars ko ek line mein print karna.
//
// JavaScript mein console.log() har call ke baad newline
// deta hai. Isliye browser console mein pattern ke liye
// console.log() se direct horizontal printing possible
// nahi hoti in this simple form.
//
// Node.js mein process.stdout.write() use kar sakte hain.
// Browser mein string ko collect karke print kar sakte hain.
//
// Browser-compatible example:

for (let i = 1; i <= 5; i++) {

    let row = "";

    for (let j = 1; j <= 5; j++) {

        row += "* ";
    }

    console.log(row);
}


// ==========================================================
// 27. RIGHT TRIANGLE STAR PATTERN
// ==========================================================

// Output:
//
// *
// * *
// * * *
// * * * *
// * * * * *

for (let i = 1; i <= 5; i++) {

    let row = "";

    for (let j = 1; j <= i; j++) {

        row += "* ";
    }

    console.log(row);
}


// ==========================================================
// 28. REVERSE STAR TRIANGLE
// ==========================================================

// Output:
//
// * * * * *
// * * * *
// * * *
// * *
// *

for (let i = 5; i >= 1; i--) {

    let row = "";

    for (let j = 1; j <= i; j++) {

        row += "* ";
    }

    console.log(row);
}


// ==========================================================
// 29. RECTANGLE PATTERN
// ==========================================================

// Output:
//
// * * * * *
// * * * * *
// * * * * *

for (let i = 1; i <= 3; i++) {

    let row = "";

    for (let j = 1; j <= 5; j++) {

        row += "* ";
    }

    console.log(row);
}


// ==========================================================
// 30. NESTED WHILE LOOP
// ==========================================================

// Definition:
// Jab ek while loop ke andar doosra while loop use hota hai,
// use Nested While Loop kehte hain.
//
// Example:

let rowNumber = 1;

while (rowNumber <= 3) {

    let columnNumber = 1;

    while (columnNumber <= 3) {

        console.log(rowNumber, columnNumber);

        columnNumber++;
    }

    rowNumber++;
}


// ==========================================================
// 31. LOOP THROUGH ARRAY USING FOR LOOP
// ==========================================================

// Definition:
// Array ke elements ko ek-ek karke access karne ke liye
// loop ka use karte hain.
//
// Array:
// Multiple values ko ek variable mein store karta hai.
//
// Index:
// Array ke elements ka position.
// Index 0 se start hota hai.
//
// Example:

let fruits = ["Apple", "Banana", "Mango", "Orange"];

for (let i = 0; i < fruits.length; i++) {

    // i array ka index hai
    // fruits[i] array ka current element hai

    console.log("Index:", i, "Fruit:", fruits[i]);
}


// ==========================================================
// 32. ARRAY USING WHILE LOOP
// ==========================================================

let colors = ["Red", "Green", "Blue"];

let index = 0;

while (index < colors.length) {

    console.log(colors[index]);

    index++;
}


// ==========================================================
// 33. ARRAY USING DO WHILE LOOP
// ==========================================================

let names = ["Sakir", "Wasid", "Adil"];

let nameIndex = 0;

do {

    // Array element access karna

    console.log(names[nameIndex]);

    nameIndex++;

} while (nameIndex < names.length);


// ==========================================================
// 34. LOOP ARRAY REVERSE
// ==========================================================

// Array ko reverse direction mein access karna.

let numbers = [10, 20, 30, 40, 50];

for (let i = numbers.length - 1; i >= 0; i--) {

    console.log(numbers[i]);
}


// ==========================================================
// 35. ARRAY SUM USING LOOP
// ==========================================================

// Array ke sabhi numbers ka sum calculate karna.

let values = [10, 20, 30, 40, 50];

let arraySum = 0;

for (let i = 0; i < values.length; i++) {

    arraySum += values[i];
}

console.log("Array Sum:", arraySum);


// ==========================================================
// 36. ARRAY EVEN NUMBERS
// ==========================================================

// Array ke andar even numbers find karna.

let data = [1, 2, 3, 4, 5, 6, 7, 8];

for (let i = 0; i < data.length; i++) {

    if (data[i] % 2 === 0) {

        console.log("Even:", data[i]);
    }
}


// ==========================================================
// 37. ARRAY ODD NUMBERS
// ==========================================================

// Array ke andar odd numbers find karna.

let oddData = [1, 2, 3, 4, 5, 6, 7, 8];

for (let i = 0; i < oddData.length; i++) {

    if (oddData[i] % 2 !== 0) {

        console.log("Odd:", oddData[i]);
    }
}


// ==========================================================
// 38. INFINITE LOOP
// ==========================================================

// Definition:
// Infinite Loop ek aisa loop hai jo kabhi stop nahi hota,
// kyunki uski condition hamesha true rehti hai
// ya loop variable ko properly update nahi kiya jaata.
//
// Example:
//
// while (true) {
//     console.log("Infinite Loop");
// }
//
// Ye loop continuously execute hota rahega.
//
// Another Example:
//
// for (let i = 1; i <= 5;) {
//     console.log(i);
// }
//
// Yahan i update nahi ho raha,
// isliye condition hamesha true rahegi.
//
// Infinite loop se bachne ke liye:
// 1. Loop variable ko update karo.
// 2. Condition ko properly check karo.
// 3. Break condition ko carefully use karo.
//
// Infinite loop examples ko run karne se bachna chahiye
// jab tak tumhe loop stop karne ka tareeka pata na ho.


// ==========================================================
// 39. BREAK VS CONTINUE
// ==========================================================

// BREAK:
//
// Break loop ko completely terminate kar deta hai.
//
// CONTINUE:
//
// Continue current iteration ko skip karta hai
// aur next iteration start karta hai.
//
// Example:

// Break

for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        break;
    }

    console.log("Break:", i);
}

// Output:
// 1
// 2


// Continue

for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue;
    }

    console.log("Continue:", i);
}

// Output:
// 1
// 2
// 4
// 5


// ==========================================================
// 40. FOR VS WHILE VS DO WHILE
// ==========================================================

// FOR LOOP:
//
// Jab iterations ki count ya range known ho,
// tab for loop commonly use kiya jata hai.
//
// Syntax:
//
// for (initialization; condition; update) {
//     // Code
// }
//
// ----------------------------------------------------------
//
// WHILE LOOP:
//
// Jab loop kisi condition ke basis par chalana ho
// aur iterations ki count pehle se known na ho,
// tab while loop commonly use kiya jata hai.
//
// Syntax:
//
// initialization;
//
// while (condition) {
//     // Code
//     update;
// }
//
// ----------------------------------------------------------
//
// DO WHILE LOOP:
//
// Jab code ko minimum ek baar execute karna ho,
// chahe condition false hi kyu na ho,
// tab do while loop use kiya jata hai.
//
// Syntax:
//
// initialization;
//
// do {
//     // Code
//     update;
// } while (condition);
//
// ----------------------------------------------------------
//
// Difference:
//
// For Loop:
// Condition pehle check hoti hai.
// Initialization, condition aur update ek hi statement mein.
//
// While Loop:
// Condition pehle check hoti hai.
// Initialization aur update separate hote hain.
//
// Do While Loop:
// Code pehle execute hota hai.
// Condition baad mein check hoti hai.


// ==========================================================
// 41. COMMON LOOP MISTAKES
// ==========================================================

// Mistake 1: Update bhool jaana.
//
// let i = 1;
//
// while (i <= 5) {
//     console.log(i);
// }
//
// Is code mein i update nahi ho raha.
// Isliye infinite loop ho sakta hai.
//
// ----------------------------------------------------------
//
// Mistake 2: Wrong condition.
//
// for (let i = 1; i < 5; i++) {
//     console.log(i);
// }
//
// i < 5 ka output 1, 2, 3, 4 hoga.
// Agar 5 bhi chahiye to i <= 5 use karo.
//
// ----------------------------------------------------------
//
// Mistake 3: Semicolon ka galat use.
//
// for (let i = 1; i <= 5; i++); {
//     console.log(i);
// }
//
// For ke baad extra semicolon loop ko empty statement
// bana deta hai. Block loop ke saath execute nahi hota
// aur i block ke bahar available bhi nahi hota (let scope).
//
// ----------------------------------------------------------
//
// Mistake 4: Continue ke saath while update bhool jaana.
//
// let i = 0;
//
// while (i <= 5) {
//     if (i === 3) {
//         continue;
//     }
//     console.log(i);
//     i++;
// }
//
// Is code mein i === 3 hone par continue execute hoga
// aur i++ skip ho jayega.
// Isliye loop infinite ho sakta hai.
//
// Correct:
//
// let i = 0;
//
// while (i <= 5) {
//     if (i === 3) {
//         i++;
//         continue;
//     }
//     console.log(i);
//     i++;
// }


// ==========================================================
// 42. IMPORTANT LOOP OPERATORS
// ==========================================================

// Increment:
//
// i++
// i ki value 1 increase karta hai.
//
// i += 2
// i ki value 2 increase karta hai.
//
// ----------------------------------------------------------
//
// Decrement:
//
// i--
// i ki value 1 decrease karta hai.
//
// i -= 2
// i ki value 2 decrease karta hai.
//
// ----------------------------------------------------------
//
// Modulus:
//
// i % 2
// Remainder calculate karta hai.
//
// Even:
//
// i % 2 === 0
//
// Odd:
//
// i % 2 !== 0
//
// ----------------------------------------------------------
//
// Comparison:
//
// <   -> Less than
// >   -> Greater than
// <=  -> Less than or equal
// >=  -> Greater than or equal
// === -> Strict equality
// !== -> Strict inequality
//
// ----------------------------------------------------------
//
// Logical:
//
// && -> AND
// || -> OR
// !  -> NOT


// ==========================================================
// END OF JAVASCRIPT LOOPS NOTES
// ==========================================================

