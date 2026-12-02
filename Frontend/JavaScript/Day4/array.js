
// ======================================================
// JAVASCRIPT ARRAYS - COMPLETE HINGLISH GUIDE
// ======================================================

// Array ek non-primitive data type hai.
// Array multiple values ko ek single variable mein store karta hai.
// Array ordered collection hota hai.
// Array ka index 0 se start hota hai.
// Array mein different data types ki values store kar sakte hain.
// Array dynamic hota hai, yani elements add/remove kar sakte hain.

// Syntax:
// let arrayName = [element1, element2, element3];


// ======================================================
// 1. ARRAY DECLARATION AND INITIALIZATION
// ======================================================

// Array create karne ke liye square brackets [] use hote hain.

let fruits = ["Apple", "Banana", "Orange"];

console.log(fruits);

// Different data types ek hi array mein store kar sakte hain.

let mixedArray = [
  "Sakir",
  24,
  true,
  null,
  undefined,
  { city: "Samastipur" },
  [10, 20, 30]
];

console.log(mixedArray);


// Empty array create karna.

let emptyArray = [];

console.log(emptyArray);


// Array constructor se bhi array create kar sakte hain.

let numbers = new Array(10, 20, 30);

console.log(numbers);


// ======================================================
// 2. ARRAY INDEXING
// ======================================================

// Array indexing 0 se start hoti hai.
// First element ka index 0 hota hai.
// Second element ka index 1 hota hai.
// Last element ka index array.length - 1 hota hai.

let vegetables = ["Potato", "Tomato", "Onion"];

console.log(vegetables[0]); // Potato
console.log(vegetables[1]); // Tomato
console.log(vegetables[2]); // Onion

// Invalid index access karne par undefined milta hai.

console.log(vegetables[3]); // undefined


// ======================================================
// 3. ARRAY LENGTH
// ======================================================

// length property array ke elements ki count batati hai.

console.log(vegetables.length); // 3

// Last element access karne ka tarika.

console.log(vegetables[vegetables.length - 1]); // Onion

// at() method se bhi last element access kar sakte hain.

console.log(vegetables.at(-1)); // Onion
console.log(vegetables.at(-2)); // Tomato
console.log(vegetables.at(0));  // Potato


// ======================================================
// 4. ARRAY MODIFICATION
// ======================================================

// Index ka use karke existing element update kar sakte hain.

let colors = ["Red", "Green", "Blue"];

colors[1] = "Yellow";

console.log(colors);
// ["Red", "Yellow", "Blue"]


// Array mein new index par value assign kar sakte hain.
// Beech mein empty slots ban sakte hain.

colors[4] = "Black";

console.log(colors);
// ["Red", "Yellow", "Blue", empty, "Black"]


// ======================================================
// 5. ARRAY LOOPING - FOR LOOP
// ======================================================

// for loop ka use array ke har element ko access karne ke liye hota hai.

let students = ["Sakir", "Wasid", "Danish"];

for (let i = 0; i < students.length; i++) {
  console.log(students[i]);
}

// Reverse order mein array access karna.

for (let i = students.length - 1; i >= 0; i--) {
  console.log(students[i]);
}


// ======================================================
// 6. FOR...OF LOOP
// ======================================================

// for...of loop directly array ke elements provide karta hai.
// Ismein manually index manage karne ki zaroorat nahi hoti.

let courses = ["HTML", "CSS", "JavaScript", "React"];

for (let course of courses) {
  console.log(course);
}


// ======================================================
// 7. FOR...IN LOOP
// ======================================================

// for...in loop array ke enumerable keys/indexes provide karta hai.
// Array ke liye normally for ya for...of preferred hai.

for (let index in courses) {
  console.log(index);          // Index
  console.log(courses[index]); // Element
}


// ======================================================
// 8. FOREACH METHOD
// ======================================================

// forEach() array ke har element par callback function execute karta hai.
// Ye original array ko automatically modify nahi karta.
// forEach() khud koi naya array return nahi karta.

let names = ["Sakir", "Wasid", "Danish"];

names.forEach(function(name, index) {
  console.log(index, name);
});

// Arrow function ke saath.

names.forEach((name, index) => {
  console.log(index, name);
});


// ======================================================
// 9. PUSH METHOD
// ======================================================

// push() array ke end mein new element add karta hai.
// Original array modify hota hai.
// New array length return hoti hai.

let fruitsList = ["Apple", "Banana"];

let newLength = fruitsList.push("Orange");

console.log(fruitsList);
console.log(newLength); // 3


// ======================================================
// 10. POP METHOD
// ======================================================

// pop() array ka last element remove karta hai.
// Removed element return karta hai.

let removedFruit = fruitsList.pop();

console.log(fruitsList);
console.log(removedFruit); // Orange


// ======================================================
// 11. UNSHIFT METHOD
// ======================================================

// unshift() array ke starting mein new element add karta hai.
// New array length return hoti hai.

fruitsList.unshift("Mango");

console.log(fruitsList);


// ======================================================
// 12. SHIFT METHOD
// ======================================================

// shift() array ka first element remove karta hai.
// Removed element return karta hai.

let firstFruit = fruitsList.shift();

console.log(fruitsList);
console.log(firstFruit);


// ======================================================
// 13. SPLICE METHOD
// ======================================================

// splice() array ke andar elements add, remove ya replace karta hai.
// Ye original array ko modify karta hai.

// Syntax:
// array.splice(startIndex, deleteCount, item1, item2, ...)

// A. Elements remove karna.

let mobileBrands = ["Apple", "Samsung", "Vivo", "Oppo"];

mobileBrands.splice(1, 2);

console.log(mobileBrands);
// ["Apple", "Oppo"]


// B. Elements add karna.

let cities = ["Patna", "Delhi", "Mumbai"];

cities.splice(1, 0, "Samastipur");

console.log(cities);
// ["Patna", "Samastipur", "Delhi", "Mumbai"]


// C. Elements replace karna.

let languages = ["HTML", "CSS", "JavaScript"];

languages.splice(1, 1, "Tailwind CSS");

console.log(languages);
// ["HTML", "Tailwind CSS", "JavaScript"]


// ======================================================
// 14. SLICE METHOD
// ======================================================

// slice() array ka selected portion return karta hai.
// Original array modify nahi hota.

// Syntax:
// array.slice(startIndex, endIndex)

// End index include nahi hota.

let programmingLanguages = [
  "JavaScript",
  "Python",
  "Java",
  "C++",
  "PHP"
];

let selectedLanguages = programmingLanguages.slice(1, 4);

console.log(selectedLanguages);
// ["Python", "Java", "C++"]

console.log(programmingLanguages);
// Original array unchanged.


// ======================================================
// 15. SPLICE VS SLICE
// ======================================================

// splice():
// - Original array modify karta hai.
// - Add, remove aur replace kar sakta hai.

// slice():
// - Original array modify nahi karta.
// - Selected portion ka new array return karta hai.


// ======================================================
// 16. CONCAT METHOD
// ======================================================

// concat() multiple arrays ko combine karta hai.
// Original arrays modify nahi hote.

let frontend = ["HTML", "CSS"];
let backend = ["Python", "Node.js"];

let fullStack = frontend.concat(backend);

console.log(fullStack);


// ======================================================
// 17. INCLUDES METHOD
// ======================================================

// includes() check karta hai ki array mein value present hai ya nahi.
// Result true ya false hota hai.

let techStack = ["HTML", "CSS", "JavaScript"];

console.log(techStack.includes("CSS")); // true
console.log(techStack.includes("React")); // false


// ======================================================
// 18. INDEXOF METHOD
// ======================================================

// indexOf() element ka first matching index return karta hai.
// Element nahi milne par -1 return karta hai.

let subjects = ["Math", "Science", "English", "Math"];

console.log(subjects.indexOf("Math")); // 0
console.log(subjects.indexOf("English")); // 2
console.log(subjects.indexOf("Hindi")); // -1


// ======================================================
// 19. LASTINDEXOF METHOD
// ======================================================

// lastIndexOf() element ka last matching index return karta hai.

console.log(subjects.lastIndexOf("Math")); // 3


// ======================================================
// 20. FIND METHOD
// ======================================================

// find() first element return karta hai jo condition satisfy kare.
// Agar match nahi milta to undefined return karta hai.

let marks = [35, 45, 60, 80, 90];

let firstPassedMark = marks.find((mark) => mark >= 50);

console.log(firstPassedMark); // 60


// ======================================================
// 21. FINDINDEX METHOD
// ======================================================

// findIndex() first matching element ka index return karta hai.
// Match nahi milne par -1 return karta hai.

let passedIndex = marks.findIndex((mark) => mark >= 50);

console.log(passedIndex); // 2


// ======================================================
// 22. FILTER METHOD
// ======================================================

// filter() condition satisfy karne wale sabhi elements ka
// new array return karta hai.
// Original array modify nahi hota.

let allMarks = [25, 45, 60, 80, 30, 90];

let passedStudents = allMarks.filter((mark) => mark >= 40);

console.log(passedStudents);
// [45, 60, 80, 90]


// ======================================================
// 23. MAP METHOD
// ======================================================

// map() array ke har element par operation perform karta hai.
// Result ek new array mein return karta hai.
// Original array modify nahi hota.

let prices = [100, 200, 300, 400];

let updatedPrices = prices.map((price) => price + 50);

console.log(updatedPrices);
// [150, 250, 350, 450]

console.log(prices);
// Original array unchanged.


// ======================================================
// 24. REDUCE METHOD
// ======================================================

// reduce() array ke elements ko combine karke single value banata hai.
// Example: sum, total price, average, etc.

// Syntax:
// array.reduce((accumulator, currentValue) => {}, initialValue)

// Accumulator: ab tak ka accumulated result.
// CurrentValue: current element.

let numbersList = [10, 20, 30, 40];

let total = numbersList.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);

console.log(total); // 100


// ======================================================
// 25. SOME METHOD
// ======================================================

// some() check karta hai ki kam se kam ek element condition
// satisfy karta hai ya nahi.
// Result boolean hota hai.

let studentMarks = [25, 35, 60, 20];

let hasPassed = studentMarks.some((mark) => mark >= 40);

console.log(hasPassed); // true


// ======================================================
// 26. EVERY METHOD
// ======================================================

// every() check karta hai ki array ke sabhi elements
// condition satisfy karte hain ya nahi.

let marksList = [50, 60, 70, 80];

let allPassed = marksList.every((mark) => mark >= 40);

console.log(allPassed); // true


// ======================================================
// 27. SORT METHOD
// ======================================================

// sort() array ke elements ko sort karta hai.
// Ye original array modify karta hai.
// Default sorting string ke according hoti hai.

let namesList = ["Wasid", "Sakir", "Aman", "Danish"];

namesList.sort();

console.log(namesList);


// Numbers ko ascending order mein sort karna.

let numberList = [40, 100, 5, 25, 10];

numberList.sort((a, b) => a - b);

console.log(numberList);
// [5, 10, 25, 40, 100]


// Numbers ko descending order mein sort karna.

numberList.sort((a, b) => b - a);

console.log(numberList);
// [100, 40, 25, 10, 5]


// ======================================================
// 28. REVERSE METHOD
// ======================================================

// reverse() array ka order reverse karta hai.
// Original array modify hota hai.

let reverseNumbers = [10, 20, 30, 40];

reverseNumbers.reverse();

console.log(reverseNumbers);
// [40, 30, 20, 10]


// ======================================================
// 29. FLAT METHOD
// ======================================================

// flat() nested arrays ko specified depth tak flatten karta hai.

let nestedNumbers = [1, 2, [3, 4], [5, 6]];

console.log(nestedNumbers.flat());
// [1, 2, 3, 4, 5, 6]

// Multiple nested levels ko flatten karna.

let deeplyNested = [1, [2, [3, [4]]]];

console.log(deeplyNested.flat(Infinity));
// [1, 2, 3, 4]


// ======================================================
// 30. FLATMAP METHOD
// ======================================================

// flatMap() pehle map karta hai aur phir result ko one-level
// flatten karta hai.

let values = [1, 2, 3];

let doubledValues = values.flatMap((value) => [value, value * 2]);

console.log(doubledValues);
// [1, 2, 2, 4, 3, 6]


// ======================================================
// 31. NESTED ARRAYS
// ======================================================

// Array ke andar doosra array store karna nested array kehlata hai.
// Iska use matrix, tables aur multi-dimensional data mein hota hai.

let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

console.log(matrix);

// Nested array access karna.

console.log(matrix[0][0]); // 1
console.log(matrix[1][1]); // 5
console.log(matrix[2][2]); // 9

// Nested loop se saare elements access karna.

for (let i = 0; i < matrix.length; i++) {

  for (let j = 0; j < matrix[i].length; j++) {

    console.log(matrix[i][j]);

  }

}


// ======================================================
// 32. ARRAY DESTRUCTURING
// ======================================================

// Array destructuring se elements ko variables mein extract kar sakte hain.

let userDetails = ["Sakir", 24, "Developer"];

let [userName, userAge, userRole] = userDetails;

console.log(userName);
console.log(userAge);
console.log(userRole);

// Kisi element ko skip karna.

let [first, , third] = userDetails;

console.log(first);
console.log(third);


// ======================================================
// 33. SPREAD OPERATOR
// ======================================================

// Spread operator (...) array ke elements ko expand karta hai.

// Array copy karna.

let originalArray = [10, 20, 30];

let copiedArray = [...originalArray];

console.log(copiedArray);

// Arrays combine karna.

let arrayOne = [1, 2, 3];
let arrayTwo = [4, 5, 6];

let combinedArray = [...arrayOne, ...arrayTwo];

console.log(combinedArray);


// ======================================================
// 34. REST PARAMETER
// ======================================================

// Rest parameter multiple arguments ko ek array mein collect karta hai.

function calculateTotal(...values) {

  return values.reduce((total, value) => total + value, 0);

}

console.log(calculateTotal(10, 20, 30, 40)); // 100


// ======================================================
// 35. ARRAY OF OBJECTS
// ======================================================

// Real-world applications mein objects ke arrays bahut common hain.
// Example: students, users, products, employees.

let employees = [
  {
    id: 1,
    name: "Sakir",
    salary: 25000
  },
  {
    id: 2,
    name: "Wasid",
    salary: 30000
  },
  {
    id: 3,
    name: "Danish",
    salary: 35000
  }
];

// Object array access karna.

console.log(employees[0].name);
console.log(employees[1].salary);

// Loop se employees print karna.

for (let employee of employees) {
  console.log(employee.name, employee.salary);
}

// filter se salary 30000 ya usse zyada wale employees.

let highSalaryEmployees = employees.filter((employee) => {
  return employee.salary >= 30000;
});

console.log(highSalaryEmployees);

// map se sirf employees ke names nikalna.

let employeeNames = employees.map((employee) => employee.name);

console.log(employeeNames);


// ======================================================
// 36. ARRAY COPY - REFERENCE VS SHALLOW COPY
// ======================================================

// Direct assignment same array reference share karta hai.

let firstArray = [10, 20, 30];

let secondArray = firstArray;

secondArray[0] = 100;

console.log(firstArray);  // [100, 20, 30]
console.log(secondArray); // [100, 20, 30]


// Spread operator shallow copy create karta hai.

let thirdArray = [10, 20, 30];

let fourthArray = [...thirdArray];

fourthArray[0] = 100;

console.log(thirdArray);  // [10, 20, 30]
console.log(fourthArray); // [100, 20, 30]


// Nested arrays mein shallow copy ke andar nested reference shared rehta hai.

let nestedOriginal = [[1, 2], [3, 4]];

let nestedCopy = [...nestedOriginal];

nestedCopy[0][0] = 100;

console.log(nestedOriginal);
// [[100, 2], [3, 4]]


// Deep copy ke liye structuredClone() use kar sakte hain.
// Supported data types aur environments ke liye.

let deepOriginal = [[1, 2], [3, 4]];

let deepCopy = structuredClone(deepOriginal);

deepCopy[0][0] = 100;

console.log(deepOriginal); // [[1, 2], [3, 4]]
console.log(deepCopy);     // [[100, 2], [3, 4]]


// ======================================================
// 37. ARRAY CONVERSION
// ======================================================

// Array ko string mein convert karna.

let programming = ["HTML", "CSS", "JavaScript"];

console.log(programming.toString());
// HTML,CSS,JavaScript

// join() custom separator ke saath string banata hai.

console.log(programming.join(" - "));
// HTML - CSS - JavaScript


// ======================================================
// 38. ARRAY CHECK
// ======================================================

// typeof array ka output object hota hai.

console.log(typeof programming); // object

// Array.isArray() array check karne ka correct method hai.

console.log(Array.isArray(programming)); // true
console.log(Array.isArray({}));          // false


// ======================================================
// 39. EMPTY ARRAY
// ======================================================

// Empty array ki length zero hoti hai.

let emptyList = [];

console.log(emptyList.length); // 0

// Empty array JavaScript mein truthy hota hai.

console.log(Boolean(emptyList)); // true


// ======================================================
// END OF JAVASCRIPT ARRAYS
// ======================================================
