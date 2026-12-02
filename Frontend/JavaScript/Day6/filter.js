
"use strict";

// ============================================================
// 1. FILTER METHOD
// ============================================================

// filter() kya hota hai?
// filter() ek JavaScript Array Method hai.
// Iska use array mein se condition ke according elements select
// karne ke liye hota hai.
//
// Real-life example:
// Maan lo school mein 10 students hain.
// Teacher ko sirf un students ki list chahiye jinke marks 33 se kam hain.
// To hum filter() method use kar sakte hain.
//
// filter() condition check karta hai:
// true  = Element new array mein add hoga.
// false = Element new array mein add nahi hoga.
//
// Syntax:
// array.filter((value) => {
//     return condition;
// });
//
// Important:
// filter() original array ko change nahi karta.
// Ye ek NEW ARRAY return karta hai.


// ============================================================
// 2. STUDENTS ARRAY
// ============================================================

const students = [
  {
    id: 1,
    name: "Aarav Sharma",
    age: 20,
    course: "B.Tech",
    marks: 30,
  },
  {
    id: 2,
    name: "Priya Verma",
    age: 19,
    course: "BCA",
    marks: 92,
  },
  {
    id: 3,
    name: "Rohan Singh",
    age: 21,
    course: "B.Sc",
    marks: 78,
  },
  {
    id: 4,
    name: "Ananya Gupta",
    age: 20,
    course: "B.Com",
    marks: 88,
  },
  {
    id: 5,
    name: "Kabir Mehta",
    age: 22,
    course: "BBA",
    marks: 33,
  },
];

console.log("Original Students:", students);


// ============================================================
// 3. USING FOREACH METHOD
// ============================================================

// forEach() kya hota hai?
// forEach() array ke har element par ek-ek karke function execute karta hai.
//
// forEach() khud koi new array return nahi karta.
// Agar humein new array banana hai, to manually empty array banakar
// push() method se elements add karne padte hain.
//
// Step 1: Ek empty array create kiya.
let failedStudent = [];

// Step 2: forEach() se har student ko check karenge.
students.forEach((student) => {

  // Step 3: Check karenge ki student ke marks 33 se kam ya equal hain.
  if (student.marks <= 33) {

    // Step 4: Condition true hui to student ko empty array mein add karenge.
    failedStudent.push(student);
  }
});

// Step 5: Final result print karenge.
console.log("Failed Students Using forEach:", failedStudent);


// ============================================================
// 4. USING FILTER METHOD
// ============================================================

// Ab wahi kaam filter() se karenge.
//
// filter() automatically new array return karta hai.
// Isliye humein manually empty array aur push() use karne ki
// zarurat nahi padti.

const failedStudents = students.filter((student) => {

  // student current object ko represent karta hai.
  // Har student ke marks check honge.
  // Agar marks 33 ya usse kam hain, to true return hoga.
  // Agar marks 33 se zyada hain, to false return hoga.

  return student.marks <= 33;
});

console.log("Failed Students Using filter:", failedStudents);


// ============================================================
// 5. FILTER WITH DIFFERENT CONDITIONS
// ============================================================

// Example 1: Sirf 18 ya usse zyada age wale students.
const adultStudents = students.filter((student) => {
  return student.age >= 18;
});

console.log("Adult Students:", adultStudents);


// Example 2: Sirf B.Tech course wale students.
const btechStudents = students.filter((student) => {
  return student.course === "B.Tech";
});

console.log("B.Tech Students:", btechStudents);


// Example 3: Sirf 80 se zyada marks wale students.
const topStudents = students.filter((student) => {
  return student.marks > 80;
});

console.log("Top Students:", topStudents);


// Example 4: Sirf passed students.
// Yahan passing marks 33 hain.
const passedStudents = students.filter((student) => {
  return student.marks >= 33;
});

console.log("Passed Students:", passedStudents);


// Example 5: Sirf 20 years age wale students.
const studentsAge20 = students.filter((student) => {
  return student.age === 20;
});

console.log("Students Age 20:", studentsAge20);


// ============================================================
// 6. FILTER WITH ARROW FUNCTION SHORT SYNTAX
// ============================================================

// Agar arrow function ke andar sirf ek expression hai,
// to curly braces {} aur return keyword hata sakte hain.
//
// Long syntax:
const failedStudents2 = students.filter((student) => {
  return student.marks <= 33;
});

// Short syntax:
const failedStudents3 = students.filter(
  (student) => student.marks <= 33
);

console.log("Long Syntax:", failedStudents2);
console.log("Short Syntax:", failedStudents3);

// Dono ka output same hoga.


// ============================================================
// 7. METHOD CHAINING
// ============================================================

// Chaining kya hoti hai?
// Jab hum ek method ke result par doosra method apply karte hain,
// to usse Method Chaining kehte hain.
//
// Real-life example:
// 1. Sabhi students mein se failed students select karna.
// 2. Selected students mein se sirf unke names nikalna.
//
// Iske liye:
// filter() = Students select karega.
// map()    = Students ke names return karega.


// ------------------------------------------------------------
// STEP 1: FILTER
// ------------------------------------------------------------

// Sabse pehle failed students select karenge.

const failedStudentsData = students.filter((student) => {
  return student.marks < 33;
});

console.log("Step 1 - Failed Students:", failedStudentsData);


// ------------------------------------------------------------
// STEP 2: MAP
// ------------------------------------------------------------

// Ab failed students ke objects mein se sirf name nikalenge.

const failedStudentNames = failedStudentsData.map((student) => {
  return student.name;
});

console.log("Step 2 - Failed Student Names:", failedStudentNames);

// Output:
// ["Aarav Sharma"]


// ============================================================
// 8. FILTER + MAP METHOD CHAINING
// ============================================================

// Ab filter() aur map() ko ek hi statement mein use karenge.
//
// Step 1: filter() failed students return karega.
// Step 2: map() ko filter() ka returned array milega.
// Step 3: map() har selected student ka name return karega.
//
// Important:
// filter() ka output hi map() ka input banega.

const FailedStudents = students
  .filter((student) => {
    return student.marks < 33;
  })
  .map((student) => {
    return student.name;
  });

console.log("Chaining Result:", FailedStudents);

// Output:
// ["Aarav Sharma"]


// ============================================================
// 9. FILTER + MAP: STUDENT DETAILS
// ============================================================

// Agar humein sirf name nahi, balki name aur course dono chahiye,
// to map() ke andar ek new object return kar sakte hain.
//
// {} ka use new object create karne ke liye hota hai.

const failedStudentDetails = students
  .filter((student) => {
    return student.marks < 33;
  })
  .map((student) => {
    return {
      name: student.name,
      course: student.course,
      marks: student.marks,
    };
  });

console.log("Failed Student Details:", failedStudentDetails);


// ============================================================
// 10. FILTER + MAP + SPREAD OPERATOR
// ============================================================

// Spread operator (...) ka use existing object ki properties
// ko new object mein copy karne ke liye karte hain.
//
// Yahan:
// ...student = Student ki saari existing properties copy hongi.
// result = Student ki ek new property add hogi.
//
// Isse original student object modify nahi hota.
// Ye ek shallow copy banata hai.

const updatedFailedStudents = students
  .filter((student) => {
    return student.marks < 33;
  })
  .map((student) => {
    return {
      ...student,
      result: "Fail",
    };
  });

console.log("Updated Failed Students:", updatedFailedStudents);


// ============================================================
// 11. FILTER + MAP + CALCULATION
// ============================================================

// Sirf passed students select karo.
// Phir unke marks mein 5 bonus marks add karo.
//
// filter() = Passed students select karega.
// map()    = Unke marks mein 5 add karega.
//
// Spread operator existing properties ko copy karega.
// marks: student.marks + 5 purane marks ko updated marks se replace karega.

const bonusStudents = students
  .filter((student) => {
    return student.marks >= 33;
  })
  .map((student) => {
    return {
      ...student,
      marks: student.marks + 5,
    };
  });

console.log("Students With Bonus Marks:", bonusStudents);


// ============================================================
// 12. FILTER + MAP + UPPERCASE
// ============================================================

// Sirf B.Tech students select karo.
// Unke names ko uppercase mein convert karo.
//
// toUpperCase() string method hai.
// Ye string ke saare letters capital letters mein convert karta hai.

const btechStudentNames = students
  .filter((student) => {
    return student.course === "B.Tech";
  })
  .map((student) => {
    return student.name.toUpperCase();
  });

console.log("B.Tech Student Names:", btechStudentNames);


// ============================================================
// 13. FILTER + MAP + SORT
// ============================================================

// Pehle passed students select karenge.
// Phir unke names nikalenge.
// Uske baad names ko alphabetical order mein sort karenge.
//
// sort() original array ko modify karta hai.
// Yahan map() se naya array mila hai, isliye original students array
// par koi effect nahi padega.

const sortedPassedStudentNames = students
  .filter((student) => {
    return student.marks >= 33;
  })
  .map((student) => {
    return student.name;
  })
  .sort();

console.log("Sorted Passed Student Names:", sortedPassedStudentNames);


// ============================================================
// 14. FILTER VS MAP VS FOREACH
// ============================================================

// forEach():
// Har element par operation perform karta hai.
// Khud new array return nahi karta.
//
// map():
// Har element ko transform karta hai.
// New array return karta hai.
// Output array ki length original array ke equal hoti hai.
//
// filter():
// Condition ke according elements select karta hai.
// New array return karta hai.
// Output array ki length original se kam ya equal ho sakti hai.

const numbers = [10, 20, 30, 40, 50];


// forEach() example:
numbers.forEach((num) => {
  console.log("forEach:", num);
});


// map() example:
const doubleNumbers = numbers.map((num) => {
  return num * 2;
});

console.log("map:", doubleNumbers);


// filter() example:
const greaterNumbers = numbers.filter((num) => {
  return num > 30;
});

console.log("filter:", greaterNumbers);


// ============================================================
// 15. IMPORTANT POINTS
// ============================================================

// 1. filter() hamesha new array return karta hai.

// 2. filter() original array ko modify nahi karta.

// 3. Condition true hone par element select hota hai.

// 4. Condition false hone par element select nahi hota.

// 5. Agar koi element condition pass nahi karta,
//    to empty array [] return hota hai.

// 6. filter() ke andar return likhna zaroori hai
//    jab curly braces {} use karte hain.

// 7. Short arrow function mein return automatically hota hai
//    jab curly braces nahi lagate.

// 8. Method chaining mein ek method ka returned value
//    next method ko pass hota hai.

// 9. filter() aur map() dono original array ko modify nahi karte.
//    Lekin agar callback ke andar objects ko directly mutate karoge,
//    to original objects bhi change ho sakte hain.

// 10. filter() aur map() ko ek saath use karna common practice hai
//     jab pehle data select karna ho aur phir transform karna ho.
