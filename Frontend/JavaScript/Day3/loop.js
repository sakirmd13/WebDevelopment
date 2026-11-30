// ==========================================
// 1. For loop
// ==========================================
// Definition:
// For loop ek code block ko fixed/repeated number of times execute karta hai.
// Syntax:
// for (initialization; condition; update) {
//     // repeated code
// }

// Steps:
// 1. Initialization: loop variable ko ek baar create aur initialize karta hai.
// 2. Condition: loop chalne se pehle check hoti hai.
// 3. Code block: condition true hone par ek baar execute hota hai.
// 4. Update: code block ke baad loop variable ko change karta hai.
// 5. Repeat: condition dobara check hoti hai; false par loop stop ho jata hai.

// Example:
// for (let i = 1; i <= 10; i++) {
//     console.log(`items ${i} = ${i}`);
// }


// ==========================================
// 2. While loop
// ==========================================
// Definition:
// While loop condition true hone tak code block ko baar-baar execute karta hai.
// Syntax:
// initialization;
// while (condition) {
//     // repeated code
//     update;
// }

// Agar initialization ya update sahi na ho, loop infinite chal sakta hai.

// Example:
// let i = 0;
// while (i <= 5) {
//     console.log(`items ${i} = ${i}`);
//     i++;
// }


// ==========================================
// 3. Do while loop
// ==========================================
// Definition:
// Do while loop code block ko kam se kam ek baar execute karta hai,
// phir condition check karke dobara chalata hai agar condition true ho.
// Syntax:
// initialization;
// do {
//     // repeated code
//     update;
// } while (condition);

// Example with condition true:
// let i = 0;
// do {
//     console.log(`items ${i} = ${i}`);
//     i++;
// } while (i <= 5);

// Example with condition false:
// let j = 0;
// do {
//     console.log(`items ${j} = ${j}`);
//     j++;
// } while (j <= -5);
// Output: ek baar chalega, kyunki do block condition se pehle execute hota hai.


// ==========================================
// 4. Break statement
// ==========================================
// Definition:
// Break loop ko immediately stop aur exit kar deta hai.

// Example:
// for (let i = 0; i <= 5; i++) {
//     if (i === 3) {
//         break;
//     }
//     console.log(`items ${i} = ${i}`);
// }


// ==========================================
// 5. Continue statement
// ==========================================
// Definition:
// Continue current iteration ko skip karta hai aur loop ke next iteration par
// pahunchata hai.

// Example 1: ek value ko skip karna
// for (let i = 0; i <= 5; i++) {
//     if (i === 3) {
//         continue;
//     }
//     console.log(`items ${i} = ${i}`);
// }

// Example 2: multiple values ko skip karna
// for (let i = 0; i <= 10; i++) {
//     if (i === 3 || i === 7 || i === 9) {
//         continue;
//     }
//     console.log(`items ${i} = ${i}`);
// }

// Example 3: odd numbers ko skip karke even numbers print karna
// for (let i = 0; i <= 10; i++) {
//     if (i % 2 !== 0) {
//         continue;
//     }
//     console.log(`items ${i} = ${i}`);
// }


// ==========================================
// 6. 5 ka multiplication table
// ==========================================
// Definition:
// For loop ka use 5 ke numbers ko 1 se 10 tak multiply karke table banane ke liye hota hai.
//
// 1. let j = 1: loop variable ko initialize karta hai.
// 2. j <= 10: jab tak condition true hai, loop chalega.
// 3. j++: har iteration ke baad j ki value 1 badhata hai.
// 4. console.log(): 5 aur j ke multiplication ko print karta hai.
for (let j = 1; j <= 10; j++) {
    console.log(`5 * ${j} = ${5 * j}`);
}