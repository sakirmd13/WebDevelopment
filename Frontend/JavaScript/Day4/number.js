
// ======================================================
// JAVASCRIPT STRING METHODS - HINGLISH NOTES
// ======================================================

let str = "Hello World";


// ======================================================
// 1. length
// ======================================================

// String mein total characters count karta hai.
// length property hai, method nahi.

console.log(str.length); // 11

let name = "Sakir";

console.log(name.length); // 5


// ======================================================
// 2. toUpperCase()
// ======================================================

// String ke saare characters ko uppercase mein convert karta hai.

console.log(str.toUpperCase()); // HELLO WORLD


// ======================================================
// 3. toLowerCase()
// ======================================================

// String ke saare characters ko lowercase mein convert karta hai.

console.log(str.toLowerCase()); // hello world


// ======================================================
// 4. includes()
// ======================================================

// Check karta hai ki specified text string mein present hai ya nahi.

// Present = true
// Not present = false

console.log(str.includes("Hello")); // true
console.log(str.includes("hello")); // false
console.log(str.includes("JavaScript")); // false

// includes() case-sensitive hota hai.


// ======================================================
// 5. startsWith()
// ======================================================

// Check karta hai ki string specified text se start hoti hai ya nahi.

console.log(str.startsWith("Hello")); // true
console.log(str.startsWith("World")); // false


// ======================================================
// 6. endsWith()
// ======================================================

// Check karta hai ki string specified text se end hoti hai ya nahi.

console.log(str.endsWith("World")); // true
console.log(str.endsWith("Hello")); // false

let fileName = "example.pdf";

console.log(fileName.endsWith(".pdf")); // true
console.log(fileName.endsWith(".png")); // false


// ======================================================
// 7. indexOf()
// ======================================================

// Specified text ka first matching index return karta hai.
// Match nahi milne par -1 return karta hai.

console.log(str.indexOf("Hello")); // 0
console.log(str.indexOf("World")); // 6
console.log(str.indexOf("JavaScript")); // -1

// First occurrence ka index return karta hai.

let text = "Hello World Hello";

console.log(text.indexOf("Hello")); // 0


// ======================================================
// 8. lastIndexOf()
// ======================================================

// Specified text ka last matching index return karta hai.

console.log(text.lastIndexOf("Hello")); // 12


// ======================================================
// 9. replace()
// ======================================================

// Specified text ko new text se replace karta hai.
// Default string replacement mein first matching occurrence replace hoti hai.

let message = "Hello World";

console.log(message.replace("World", "JavaScript"));
// Hello JavaScript

let message2 = "Hello World World";

console.log(message2.replace("World", "JS"));
// Hello JS World

// replace() string ko badal kar nayi string deta hai; message2 khud nahi badalta.
// String se dhoondhne par pehli exact, case-sensitive match hi badalti hai.
// Doosri "World" bhi badalni ho to replaceAll() chahiye.
// Galat umeed: replace("world", "JS") se "World" badal jayega.
// Sahi: matching letters ka case bilkul milao, ya case-insensitive RegExp samjho.


// ======================================================
// 10. replaceAll()
// ======================================================

// String ke saare matching occurrences replace karta hai.

let message3 = "Hello World, Welcome to the World";

console.log(message3.replaceAll("World", "JavaScript"));
// Hello JavaScript, Welcome to the JavaScript

// replace() aur replaceAll() case-sensitive hote hain.

console.log(message3.replaceAll("world", "JS"));
// Original string return hogi kyunki exact match nahi mila.

// replaceAll() sabhi exact matches badalta hai, lekin ye bhi nayi string deta hai.
// message3 ko khud update karna ho to result ko wapas assign karo
// (sirf let variable ke liye); const ko reassign nahi kar sakte.


// ======================================================
// 11. trim()
// ======================================================

// String ke starting aur ending spaces remove karta hai.

let userName = "   Sakir   ";

console.log(userName.trim()); // "Sakir"


// ======================================================
// 12. trimStart()
// ======================================================

// Sirf starting ke spaces remove karta hai.

console.log(userName.trimStart()); // "Sakir   "


// ======================================================
// 13. trimEnd()
// ======================================================

// Sirf ending ke spaces remove karta hai.

console.log(userName.trimEnd()); // "   Sakir"

// trim() shuru aur aakhir ka whitespace hatata hai, beech ke spaces nahi.
// Ye userName ko mutate nahi karta; nateeja use karna ho to variable mein rakho.
// Galat umeed: userName.trim() chalaane ke baad userName khud "Sakir" ban jayega.
// Sahi soch: const cleanName = userName.trim(); // udaharan sirf comment hai.


// ======================================================
// 14. slice()
// ======================================================

// String ka specified part extract karta hai.
// Original string change nahi hoti.

// Syntax:
// string.slice(startIndex, endIndex)

// End index include nahi hota.

let word = "JavaScript";

console.log(word.slice(0, 4)); // Java
console.log(word.slice(4, 10)); // Script

// Negative index bhi use kar sakte hain.

console.log(word.slice(-6)); // Script

// slice() mein end index include nahi hota; slice(0, 4) index 0 se 3 tak deta hai.
// Negative index string ke aakhir se gina jaata hai; -1 aakhri character hai.
// Hadd se baahar index ko string ki boundary tak maana jaata hai;
// start index end se aage ho to nayi khaali string milti hai.
// slice() nayi string deta hai; word apni purani value par rehta hai.


// ======================================================
// 15. substring()
// ======================================================

// String ka specified part extract karta hai.
// End index include nahi hota.

// Negative values ko 0 treat karta hai.

console.log(word.substring(0, 4)); // Java
console.log(word.substring(4, 10)); // Script

// slice() aur substring() ka difference:
// slice() negative indexes support karta hai.
// substring() negative indexes ko 0 treat karta hai.


// ======================================================
// 16. charAt()
// ======================================================

// Specified index ka character return karta hai.

console.log(word.charAt(0)); // J
console.log(word.charAt(4)); // S


// ======================================================
// 17. at()
// ======================================================

// Specified index ka character return karta hai.
// Negative indexing support karta hai.

console.log(word.at(0));  // J
console.log(word.at(-1)); // t
console.log(word.at(-2)); // p


// ======================================================
// 18. charCodeAt()
// ======================================================

// Specified index ke character ka UTF-16 code unit return karta hai.

console.log("A".charCodeAt(0)); // 65
console.log("a".charCodeAt(0)); // 97


// ======================================================
// 19. split()
// ======================================================

// String ko array mein convert karta hai.
// Specified separator ke according split karta hai.

let fullName = "Md Sakir";

console.log(fullName.split(" "));
// ["Md", "Sakir"]

let fruits = "Apple,Mango,Banana";

console.log(fruits.split(","));
// ["Apple", "Mango", "Banana"]

// Empty string separator har UTF-16 code unit par split karta hai.

console.log("Hello".split(""));
// ["H", "e", "l", "l", "o"]


// ======================================================
// 20. concat()
// ======================================================

// Multiple strings ko combine karta hai.

let firstName = "Md";
let lastName = "Sakir";

console.log(firstName.concat(" ", lastName));
// Md Sakir

// Modern JavaScript mein template literals bhi use kar sakte hain.

console.log(`${firstName} ${lastName}`);


// ======================================================
// 21. repeat()
// ======================================================

// String ko specified number of times repeat karta hai.

console.log("Hello ".repeat(3));
// Hello Hello Hello


// ======================================================
// 22. padStart()
// ======================================================

// String ki starting mein characters add karta hai
// jab tak specified length complete na ho.

let numberText = "5";

console.log(numberText.padStart(3, "0")); // 005


// ======================================================
// 23. padEnd()
// ======================================================

// String ke end mein characters add karta hai.

console.log(numberText.padEnd(3, "0")); // 500


// ======================================================
// 24. String()
// ======================================================

// Kisi value ko string mein convert karta hai.

console.log(String(100));  // "100"
console.log(String(true)); // "true"
console.log(String(null)); // "null"


// ======================================================
// 25. PRACTICAL EXAMPLE - EMAIL CHECK
// ======================================================

let email = "example@gmail.com";

console.log(email.includes("@"));
console.log(email.endsWith(".com"));

// Note:
// Ye basic string checks hain, complete email validation nahi.


// ======================================================
// 26. PRACTICAL EXAMPLE - FILE EXTENSION CHECK
// ======================================================

let file = "profile.png";

let isValidFile =
  file.endsWith(".jpg") ||
  file.endsWith(".jpeg") ||
  file.endsWith(".png");

console.log(isValidFile); // true


// ======================================================
// 27. PRACTICAL EXAMPLE - USERNAME CLEANING
// ======================================================

let inputName = "   MD SAKIR   ";

let cleanedName = inputName.trim().toLowerCase();

console.log(cleanedName); // md sakir


// ======================================================
// 28. PRACTICAL EXAMPLE - WORD COUNT
// ======================================================

let sentence = "JavaScript is very interesting";

let words = sentence.trim().split(/\s+/);

console.log(words);
console.log("Total Words:", words.length);


// ======================================================
// END OF STRING METHODS
// ======================================================
