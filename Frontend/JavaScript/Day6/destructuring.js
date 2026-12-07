
"use strict";

// Is file mein Array Destructuring ka example nahi hai.
// Yahan Object Destructuring, Object Rest/Spread aur array methods par focus hai.

// ======================================================
// 1. OBJECT REST: ...rest
// ======================================================

let student = {
  name: "Sakir",
  rollNo: 43,
  subject: ["P", "C", "M", "B"],
};

// Object ke saare remaining properties ko ek naye object mein collect karna
let { ...students } = student;
console.log(students);

// name ko alag variable mein nikaalo.
// ...restData mein baaki properties aa jayengi.
let { name, ...restData } = student;

console.log("Name:", name);
console.log("Remaining data:", restData);

// rollNo ko alag variable mein nikaalo.
// ...restDatas mein name aur subject aa jayenge.
let { rollNo, ...restDatas } = student;

console.log("Roll number:", rollNo);
console.log("Remaining data:", restDatas);

// ======================================================
// 2. VARIABLE RENAME / ALIAS IN DESTRUCTURING
// ======================================================

// Property ka naam rollNo hai, lekin variable ka naam Roll rakhna hai.
let { rollNo: Roll } = student;

console.log("Roll:", Roll);

// Dhyan do:
// rollNo: Roll ka matlab rollNo property ko Roll variable mein assign karna hai.
// Is syntax se rollNo naam ka naya variable create nahi hota.
//
// Aam uljhan: rollNo: Roll ko do variables banana samajhna.
// Asal mein rollNo object ki key hai aur Roll naya variable hai.
// Property key aur variable ka naam alag rakhna ho to colon ka yehi kaam hai.
// Sahi matching-key example: const { rollNo } = student;
// Sahi alias example: const { rollNo: studentRoll } = student;
// Dono udaharan sirf comment hain; inhe chalane ke liye code mein paste na karo,
// kyunki is file mein rollNo pehle se declare ho chuka hai.

// ======================================================
// 3. PROPERTY RENAME + REST
// ======================================================

student["Address"] = "Tajpur";

console.log("Updated student:", student);

// Address property ko add variable mein nikaalo.
// Baaki properties ...restdata mein collect hongi.
let { Address: add, ...restdata } = student;

console.log("Address:", add);
console.log("Remaining properties:", restdata);

// Error: Address naam ka variable declare nahi hua.
// console.log(Address);

// ======================================================
// 4. DESTRUCTURING DEFAULT VALUE
// ======================================================

// student object mein fee property nahi hai.
// Isliye fee variable ko default value 300 milegi.
let { fee = 300, ...all } = student;

console.log("Fee:", fee);
console.log("All other properties:", all);

// Default value sirf tab use hoti hai jab property missing ho
// ya uski value undefined ho.
// Agar value null ho, to default value use nahi hoti.

// Aam galti:
// const { fee = 300 } = { fee: null };
// Nateeja: fee null hi rahegi; default sirf missing ya undefined par lagta hai.
// Galat umeed: null ko bhi 300 se badal diya jayega.
// Sahi soch: null ko invalid maana hai to alag se null check karo;
// destructuring default ko null-check mat samjho.

let studentWithFee = {
  name: "Sakir",
  fee: null,
};

let { fee: studentFee = 300 } = studentWithFee;
console.log("Fee with null value:", studentFee); // null


// ======================================================
// 5. OBJECT SPREAD: ...object
// ======================================================

// Do objects ko combine karna.
let obj1 = {
  name: "Sakir",
  rollNo: 43,
};

const subjects = ["P", "C", "M", "B"];

let obj2 = {
  subject: subjects,
  aadhaarLastDigits: 6789,
};

let obj3 = { ...obj1, ...obj2 };

console.log("Combined object:", obj3);

// Same key dono objects mein ho, to baad mein aane wale object
// ki value pehle wali value ko overwrite kar deti hai.
// Duplicate key ki do values ek saath store nahi hoti.
// Object rest (...baaki) pattern mein aakhri jagah aata hai.
// Galat syntax: const { ...remaining, name } = student;
// Nateeja: SyntaxError, kyunki rest ke baad aur property nahi likh sakte.
// Sahi: const { name, ...remaining } = student;
// Yahan name alag variable mein nikla aur baaki keys remaining object mein gayin.
// Spread { ...obj } properties ko nayi jagah failata hai;
// rest { key, ...rest } pehle nikali key ko chhodkar baaki jama karta hai.

let obj5 = {
  name: "Sakir",
  rollNo: 43,
};

let obj6 = {
  subject: subjects,
  aadhaarLastDigits: 6789,
  name: "Wasid",
};

let obj7 = { ...obj5, ...obj6 };

console.log("Name after merging:", obj7.name); // "Wasid"
console.log("Merged object:", obj7);


// ======================================================
// 6. LET VS CONST: REASSIGNMENT
// ======================================================

// let variable ko dobara kisi naye array se assign kar sakte hain.
let arr1 = [2, 3, 46, 7, "Sakir"];

arr1 = [11, 22, 33, 44, 55];

console.log("Reassigned array:", arr1);

// const variable ko dobara kisi naye array se assign nahi kar sakte.
// Error: Assignment to constant variable.
// const arr2 = [2, 3, 46, 7, "Sakir"];
// arr2 = [11, 22, 33, 44, 55];

// Lekin const array ke andar ke elements change kar sakte hain.
const arr2 = [2, 3, 46, 7, "Sakir"];

arr2[4] = "Wahid";

console.log("Modified const array:", arr2);


// ======================================================
// 7. OBJECT REASSIGNMENT VS PROPERTY UPDATE
// ======================================================

// let object ko poora naya object assign kar sakte hain.
let studentData = {
  name: "Sakir",
  roll: 43,
};

studentData = {
  address: "Tajpur",
};

console.log("Reassigned object:", studentData);
// Ab studentData mein sirf naya object hai.
// Purane object ki properties is variable se access nahi hongi.

// const object ko poora naya object assign nahi kar sakte.
// Error: Assignment to constant variable.
// const studentData1 = { name: "Sakir", roll: 43 };
// studentData1 = { address: "Tajpur" };

// Lekin const object ki properties update, add, ya delete kar sakte hain.
const studentData1 = {
  name: "Sakir",
  roll: 43,
};

studentData1.name = "Danish";
studentData1.roll = 44;

console.log("Updated properties:", studentData1);

// Property add karna
studentData1["Address"] = "Tajpur";
console.log("After adding address:", studentData1);

// Property delete karna
delete studentData1.Address;
console.log("After deleting address:", studentData1);

// Property ko null karna property delete karna nahi hai.
// Key object mein rahegi, bas uski value null hogi.
studentData1.Address = null;
console.log("Address set to null:", studentData1);


// ======================================================
// 8. OPTIONAL CHAINING: ?. 
// ======================================================

// Optional chaining ka use tab hota hai jab kisi property tak
// pahunchne ke liye beech mein koi value null ya undefined ho sakti hai.

// Normal access:
const person = {
  name: "Sakir",
  address: {
    city: "Tajpur",
    pinCode: 848130,
  },
};

console.log(person.address.city); // "Tajpur"

// Agar Address null ho, to .street access karne se TypeError aayega.
// console.log(studentData1.Address.street);

// ?. check karta hai:
// Agar left side null ya undefined hai, to error throw karne ke bajaye
// expression undefined return karta hai.
console.log(studentData1.Address?.street); // undefined

// Optional chaining property missing hone par bhi safe hai.
console.log(studentData1.contact?.phone); // undefined

// Optional chaining ko tab use karo jab property optional ho sakti hai.
// Lekin ye galat data ko automatically fix nahi karta;
// sirf null/undefined ke through property access karne ka error rokta hai.


// ======================================================
// 9. ARRAY MUTATING METHODS
// ======================================================

let arr3 = [1, 2, 3, 4, 5, 6];

console.log("Original array:", arr3);

// pop(): last element remove karta hai; original array change hota hai.
// arr3.pop();
// console.log(arr3);

// push(): end mein element add karta hai; original array change hota hai.
// arr3.push(9);
// console.log(arr3);

// shift(): first element remove karta hai; original array change hota hai.
// arr3.shift();
// console.log(arr3);

// unshift(): beginning mein element add karta hai; original array change hota hai.
// arr3.unshift(10);
// console.log(arr3);


// ======================================================
// 10. SPLICE: ADD, DELETE, REPLACE
// ======================================================

// Syntax:
// array.splice(startIndex, deleteCount, item1, item2, ...)

// startIndex include hota hai.
// splice() original array ko change karta hai.

// ADD: index 2 par 10 add karo; kuch delete nahi karna.
// arr3.splice(2, 0, 10);
// console.log(arr3);

// DELETE: index 2 se 2 elements delete karo.
// arr3.splice(2, 2);
// console.log(arr3);

// REPLACE: index 2 se 1 element delete karke 20 add karo.
// arr3.splice(2, 1, 20);
// console.log(arr3);


// ======================================================
// 11. SLICE: ARRAY KA PART NIKAALNA
// ======================================================

let arr4 = [1, 2, 3, 4, 5, 6];

// slice(start, end)
// start index include hota hai.
// end index include nahi hota.
// slice() original array ko change nahi karta.

let newArr = arr4.slice(1, 4);

console.log("Original array:", arr4); // [1, 2, 3, 4, 5, 6]
console.log("Sliced array:", newArr); // [2, 3, 4]


// ======================================================
// 12. INDEXOF
// ======================================================

// indexOf() matching value ka pehla index return karta hai.
// Value na mile to -1 return karta hai.

console.log(arr4.indexOf(2)); // 1
console.log(arr4.indexOf(9)); // -1


// ======================================================
// 13. FIND
// ======================================================

// find() pehla element return karta hai jo condition pass kare.
// Koi element match na kare to undefined return karta hai.

let result = arr4.find((value) => {
  return value === 3;
});

console.log("Found value:", result); // 3


// ======================================================
// 14. FLAT
// ======================================================

// flat() nested arrays ko ek level tak flatten karta hai.
// flat(Infinity) saare nested levels ko flatten karta hai.
// flat() original array ko change nahi karta; naya array return karta hai.

let arr5 = [1, 2, 3, 4, 5, 6, [7, 8, 9]];

console.log("Nested array:", arr5);
console.log("Flattened array:", arr5.flat(Infinity));


// ======================================================
// 15. MUTABILITY VS IMMUTABILITY
// ======================================================

// MUTABILITY:
// Kisi existing array/object ko directly change karna.
// Real-life example: whiteboard par likha text mita kar usi board par
// naya text likhna. Board wahi hai, uska content change hua.

const mutableStudent = {
  name: "Sakir",
  roll: 43,
};

mutableStudent.name = "Wasid"; // Existing object mutate hua.

console.log("Mutated object:", mutableStudent);


// IMMUTABILITY:
// Existing value ko change karne ke bajaye nayi value banana.
// Real-life example: purane document ko untouched rakhkar
// uski ek updated copy banana.

const originalStudent = {
  name: "Sakir",
  roll: 43,
};

const updatedStudent = {
  ...originalStudent,
  name: "Wasid",
};

console.log("Original object:", originalStudent);
console.log("New updated object:", updatedStudent);

// Important:
// Spread se banne wali copy shallow copy hoti hai.
// Nested object/array ho, to andar ki values share ho sakti hain.
// Isliye spread ko deep copy mat samajhna.
