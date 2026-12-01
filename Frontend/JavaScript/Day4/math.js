// // Function to convert a number to its positive equivalent using a simple multiplication by -1
// function convertToPositiveNumber(num){
//     return num * -1;
// }
// console.log(convertToPositiveNumber(-5)); // Output: 5
// console.log(convertToPositiveNumber(10)); // Output: -10



// // Using Math.abs() to get the absolute value of a number using built-in JavaScript function
// let positiveNumber = Math.abs(-15);
// console.log(positiveNumber); // Output: 15


// // abs kya hota hai ?
// // abs ka matlab hota hai absolute value. Absolute value kisi bhi number ka distance hota hai zero se, bina sign ke. Yani agar number negative hai to uska absolute value positive hoga aur agar number positive hai to uska absolute value wahi rahega.

// // Math.PI ka use karte hai pi value ko get karne ke liye. Pi ka value approximately 3.14159 hota hai aur ye circle ke circumference aur diameter ke ratio ko represent karta hai.
// console.log(Math.PI);   // Output: 3.141592653589793

// // Math.pow() ka use karte hai kisi number ko power me raise karne ke liye. Yani agar aapko 2 ka power 4 chahiye to aap Math.pow(2,4) likh sakte hai. Ye function do arguments leta hai: base aur exponent.
// console.log(Math.pow(2,4)); // Output: 16

// // Math.sqrt() ka use karte hai kisi number ka square root nikalne ke liye. Yani agar aapko 16 ka square root chahiye to aap Math.sqrt(16) likh sakte hai. Ye function ek argument leta hai: number jiska square root nikalna hai.
// console.log(Math.sqrt(16)); // Output: 4

// // Math.min() ka use karte hai kisi set of numbers me se minimum value nikalne ke liye. Yani agar aapko 2, 4, 5, 1-6, -7 me se minimum value chahiye to aap Math.min(2,4,5,1-6,-7) likh sakte hai. Ye function multiple arguments leta hai aur unme se minimum value return karta hai.
// console.log(Math.min(2,4,5,1-6,-7)); // Output: -7

// // Math.max() ka use karte hai kisi set of numbers me se maximum value nikalne ke liye. Yani agar aapko 2, 4, 5, 1-6, -7 me se maximum value chahiye to aap Math.max(2,4,5,1-6,-7) likh sakte hai. Ye function multiple arguments leta hai aur unme se maximum value return karta hai.
// console.log(Math.max(2,4,5,1-6,-7)); // Output: 5


// // Math.random() ka use karte hai random number generate karne ke liye. Ye function 0 (inclusive) aur 1 (exclusive) ke beech me ek random decimal number return karta hai. Yani agar aapko 0 aur 1 ke beech me random number chahiye to aap Math.random() likh sakte hai.
// console.log(Math.random()); // Output: Random number between 0 and 1 (e.g., 0.123456789)

// // jab aapko 1 aur 2 ke beech me random number chahiye to aap Math.random()+1 likh sakte hai. Ye function 1 (inclusive) aur 2 (exclusive) ke beech me ek random decimal number return karega.
// console.log(Math.random()+1);// Output: Random number between 1 and 2 (e.g., 1.123456789)

// // Math.floor() ka use karte hai kisi decimal number ko nearest lower integer me convert karne ke liye. Yani agar aapko 4.7 ko nearest lower integer me convert karna hai to aap Math.floor(4.7) likh sakte hai. Ye function ek argument leta hai: number jisko floor karna hai.
// console.log(Math.floor(4.7)); // Output: 4

// // Math.ceil() ka use karte hai kisi decimal number ko nearest higher integer me convert karne ke liye. Yani agar aapko 4.3 ko nearest higher integer me convert karna hai to aap Math.ceil(4.3) likh sakte hai. Ye function ek argument leta hai: number jisko ceil karna hai.
// console.log(Math.ceil(4.3)); // Output: 5

// // Math.round() ka use karte hai kisi decimal number ko nearest integer me round karne ke liye. Yani agar aapko 4.5 ko nearest integer me round karna hai to aap Math.round(4.5) likh sakte hai. Ye function ek argument leta hai: number jisko round karna hai.
// console.log(Math.round(4.5)); // Output: 5
// console.log(Math.round(4.2)); // Output: 4



// // Math.floor() ka use karte hai kisi decimal number ko nearest lower integer me convert karne ke liye. Yani agar aapko 4.7 ko nearest lower integer me convert karna hai to aap Math.floor(4.7) likh sakte hai. Ye function ek argument leta hai: number jisko floor karna hai.
// let results=Math.floor(Math.random()+1);
// console.log(results); // Output: Random number between 1 and 2 (e.g., 1)

// Range ki baat kare to agar aapko 1 aur 10 ke beech me random number chahiye to aap Math.random()*(max-min+1)+min likh sakte hai. Yani agar aapko 1 aur 10 ke beech me random number chahiye to aap Math.random()*(10-1+1)+1 likh sakte hai. Ye function 1 (inclusive) aur 10 (inclusive) ke beech me ek random decimal number return karega. Aur agar aapko isko integer me convert karna hai to aap Math.floor() ka use kar sakte hai.

//Math.floor(Math.random()*(max-min+1))+min; isko samjhaye to ye formula kaam karta hai is tarah se:
// 1. Math.random() ek random decimal number generate karta hai between 0 (inclusive) and 1 (exclusive).
// 2. (max-min+1) is range ka size calculate karta hai. Yani agar aapko 1 aur 10 ke beech me random number chahiye to ye 10-1+1=10 hoga.
// 3. Math.random()*(max-min+1) is random decimal number ko range ke size se multiply karta hai. Yani agar aapko 1 aur 10 ke beech me random number chahiye to ye 0 se 10 ke beech me ek random decimal number generate karega.
// 4. +min is random decimal number ko minimum value se add karta hai. Yani agar aapko 1 aur 10 ke beech me random number chahiye to ye 0 se 10 ke beech me ek random decimal number generate karega aur usme 1 add karega jisse ye 1 se 10 ke beech me ek random decimal number generate karega.

let min=1;
let max=10;
let randomNumber=Math.floor(Math.random()*(max-min+1))+min;
console.log(randomNumber); // Output: Random number between 1 and 10 (inclusive)