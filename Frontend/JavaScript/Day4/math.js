
// ======================================================
// JAVASCRIPT MATH OBJECT - COMPLETE HINGLISH NOTES
// ======================================================


// ======================================================
// 1. Math.abs()
// ======================================================

// abs ka matlab Absolute Value hota hai.

// Absolute value kisi number ka zero se distance hota hai,
// bina positive ya negative sign ko consider kiye.

// Negative number ko positive banata hai.
// Positive number ko same rakhta hai.

console.log(Math.abs(-15)); // 15
console.log(Math.abs(15));  // 15
console.log(Math.abs(-5.5)); // 5.5

// Important:
// Multiplication by -1 sign reverse karta hai,
// jabki Math.abs() absolute value return karta hai.

console.log(-5 * -1); // 5
console.log(10 * -1); // -10


// ======================================================
// 2. Math.PI
// ======================================================

// PI ek mathematical constant hai.
// Iski approximate value 3.141592653589793 hai.

// Circle ke circumference aur diameter ka ratio PI hota hai.

console.log(Math.PI);

// Circle circumference formula:
// C = 2 * PI * radius

let radius = 5;

let circumference = 2 * Math.PI * radius;

console.log(circumference);

// Circle area formula:
// Area = PI * radius * radius

let area = Math.PI * radius ** 2;

console.log(area);


// ======================================================
// 3. Math.pow()
// ======================================================

// Kisi number ki power calculate karta hai.

// Syntax:
// Math.pow(base, exponent)

// Base = jis number ki power nikalni hai.
// Exponent = kitni power nikalni hai.

console.log(Math.pow(2, 4)); // 16
console.log(Math.pow(3, 3)); // 27
console.log(Math.pow(5, 2)); // 25

// Modern JavaScript mein ** operator bhi use kar sakte hain.

console.log(2 ** 4); // 16
console.log(3 ** 3); // 27


// ======================================================
// 4. Math.sqrt()
// ======================================================

// Square root calculate karta hai.

// Square root ka matlab:
// Aisa number jiska square original number ke equal ho.

console.log(Math.sqrt(16)); // 4
console.log(Math.sqrt(25)); // 5
console.log(Math.sqrt(81)); // 9

// Negative number ka square root real number nahi hota.
// Isliye JavaScript NaN return karta hai.

console.log(Math.sqrt(-16)); // NaN


// ======================================================
// 5. Math.cbrt()
// ======================================================

// Cube root calculate karta hai.

console.log(Math.cbrt(8));   // 2
console.log(Math.cbrt(27));  // 3
console.log(Math.cbrt(64));  // 4
console.log(Math.cbrt(-8));  // -2


// ======================================================
// 6. Math.min()
// ======================================================

// Multiple numbers mein se minimum yani sabse chhota number return karta hai.

console.log(Math.min(10, 20, 5, 40)); // 5
console.log(Math.min(-2, -5, 10));    // -5

// Array ke numbers mein minimum find karna.

let numbers = [10, 20, 5, 40, 2];

console.log(Math.min(...numbers)); // 2

// Spread operator (...) array ke elements ko arguments mein convert karta hai.


// ======================================================
// 7. Math.max()
// ======================================================

// Multiple numbers mein se maximum yani sabse bada number return karta hai.

console.log(Math.max(10, 20, 5, 40)); // 40
console.log(Math.max(-2, -5, 10));    // 10

// Array ke numbers mein maximum find karna.

console.log(Math.max(...numbers)); // 40


// ======================================================
// 8. Math.random()
// ======================================================

// Random decimal number generate karta hai.

// Output range:
// 0 inclusive aur 1 exclusive.

// 0 aa sakta hai.
// Lekin 1 kabhi nahi aata.

console.log(Math.random());

// Example output: 0.456789


// ======================================================
// 9. Math.floor()
// ======================================================

// Decimal number ko nearest lower integer ki taraf round karta hai.

console.log(Math.floor(4.7));  // 4
console.log(Math.floor(4.2));  // 4
console.log(Math.floor(-4.2)); // -5

// floor() hamesha neeche ke integer ki taraf jaata hai, zero ki taraf zaroori nahi.
// Isliye -4.2 ka floor -5 hai; decimal hissa sirf kaatna floor ka matlab nahi.


// ======================================================
// 10. Math.ceil()
// ======================================================

// Decimal number ko nearest higher integer ki taraf round karta hai.

console.log(Math.ceil(4.2));  // 5
console.log(Math.ceil(4.7));  // 5
console.log(Math.ceil(-4.2)); // -4

// ceil() hamesha upar ke integer ki taraf jaata hai.
// Negative number -4.2 ke liye upar wala integer -4 hai.


// ======================================================
// 11. Math.round()
// ======================================================

// Nearest integer return karta hai.

console.log(Math.round(4.2));  // 4
console.log(Math.round(4.5));  // 5
console.log(Math.round(4.8));  // 5

// Negative number ke examples.

console.log(Math.round(-4.5)); // -4
console.log(Math.round(-4.8)); // -5

// Ek hi number par farq dekho:
// 4.2 par floor=4, ceil=5, round=4.
// -4.2 par floor=-5, ceil=-4, round=-4.
// Math.round() mein .5 par barabari ho to nateeja positive direction ki taraf jaata hai,
// isliye Math.round(-4.5) ka nateeja -4 hota hai, -5 nahi.
// Aam galti: Math.floor(-4.2) ko decimal hissa kaatne ka tareeka samajhna.
// Sirf decimal hissa kaatna ho to Math.trunc(-4.2) -4 deta hai;
// trunc() aur floor() alag kaam karte hain.


// ======================================================
// 12. Math.trunc()
// ======================================================

// Decimal part remove karta hai.
// Ye number ko zero ki taraf truncate karta hai.

console.log(Math.trunc(4.9));  // 4
console.log(Math.trunc(4.1));  // 4
console.log(Math.trunc(-4.9)); // -4


// ======================================================
// 13. Math.sign()
// ======================================================

// Number ka sign check karta hai.

// Positive number = 1
// Negative number = -1
// Zero = 0

console.log(Math.sign(10));  // 1
console.log(Math.sign(-10)); // -1
console.log(Math.sign(0));   // 0


// ======================================================
// 14. Math.hypot()
// ======================================================

// Multiple numbers ke squares ke sum ka square root return karta hai.

// Formula:
// sqrt(a² + b²)

console.log(Math.hypot(3, 4)); // 5

// Right-angle triangle mein hypotenuse calculate karne ke kaam aata hai.


// ======================================================
// 15. Math.log()
// ======================================================

// Natural logarithm calculate karta hai.
// Natural logarithm ka base e hota hai.

console.log(Math.log(1)); // 0
console.log(Math.log(Math.E)); // 1


// ======================================================
// 16. Math.log10()
// ======================================================

// Base 10 logarithm calculate karta hai.

console.log(Math.log10(100));  // 2
console.log(Math.log10(1000)); // 3


// ======================================================
// 17. Math.log2()
// ======================================================

// Base 2 logarithm calculate karta hai.

console.log(Math.log2(8));  // 3
console.log(Math.log2(16)); // 4


// ======================================================
// 18. Math.exp()
// ======================================================

// e ki power calculate karta hai.

console.log(Math.exp(1)); // Approximately 2.71828
console.log(Math.exp(2)); // Approximately 7.389


// ======================================================
// 19. Math.random() WITH RANGE
// ======================================================

// Random integer generate karne ka formula:

// Math.floor(Math.random() * (max - min + 1)) + min

// Example: 1 se 10 tak random integer.

let min = 1;
let max = 10;

let randomNumber = Math.floor(
  Math.random() * (max - min + 1)
) + min;

console.log(randomNumber);

// Example: 50 se 100 tak random integer.

let randomValue = Math.floor(
  Math.random() * (100 - 50 + 1)
) + 50;

console.log(randomValue);


// ======================================================
// 20. RANDOM DECIMAL NUMBER IN RANGE
// ======================================================

// Min aur max ke beech random decimal generate karna.

let minValue = 10;
let maxValue = 20;

let randomDecimal =
  Math.random() * (maxValue - minValue) + minValue;

console.log(randomDecimal);


// ======================================================
// 21. Math.sin(), Math.cos(), Math.tan()
// ======================================================

// Trigonometry calculations ke liye use hote hain.
// In methods mein angle radians mein dena hota hai.

// Degree ko radians mein convert karna:
// radians = degrees * (PI / 180)

let degree = 30;

let radians = degree * (Math.PI / 180);

console.log(Math.sin(radians));
console.log(Math.cos(radians));
console.log(Math.tan(radians));


// ======================================================
// 22. Math constants
// ======================================================

// PI constant.

console.log(Math.PI);

// Euler's number.

console.log(Math.E);

// Natural logarithm of 2.

console.log(Math.LN2);

// Natural logarithm of 10.

console.log(Math.LN10);

// Base 2 logarithm of E.

console.log(Math.LOG2E);

// Base 10 logarithm of E.

console.log(Math.LOG10E);

// Square root of 2.

console.log(Math.SQRT2);

// Square root of 1/2.

console.log(Math.SQRT1_2);


// ======================================================
// 23. Math.random() - Dice Game
// ======================================================

// Dice mein 1 se 6 tak random number aata hai.

let dice = Math.floor(Math.random() * 6) + 1;

console.log("Dice:", dice);


// ======================================================
// 24. Math.random() - OTP Generator
// ======================================================

// 6 digit random numeric OTP generate karna.
// Ye demo purpose ke liye hai.
// Real authentication OTP ke liye Math.random() secure nahi hai.

let otp = Math.floor(100000 + Math.random() * 900000);

console.log("OTP:", otp);


// ======================================================
// 25. Math.random() - Random Array Element
// ======================================================

// Array mein se random element select karna.

let fruits = ["Apple", "Mango", "Banana", "Orange"];

let randomIndex = Math.floor(Math.random() * fruits.length);

console.log(fruits[randomIndex]);


// ======================================================
// END OF MATH OBJECT
// ======================================================
