
// ============================================================
// 1. REDUCE METHOD KYA HOTA HAI?
// ============================================================

// Maan lo tumhare paas marks ki list hai:
// [2, 3, 4, 5, 6, 7]
//
// Tumhe in sab marks ka total nikalna hai.
//
// reduce() array ke har element par kaam karta hai
// aur ek final result return karta hai.
//
// Simple example:
// Ek basket mein pehle 0 marks hain.
// Har student ke marks basket mein add karte jao.
// Aakhir mein basket mein total marks honge.
//
// reduce() mein basket ko ACCUMULATOR kehte hain.


// ============================================================
// 2. FOREACH SE TOTAL NIKALNA
// ============================================================

let marks = [2, 3, 4, 5, 6, 7];

let totalMarks = 0;

// forEach() array ke har number par chalega.
marks.forEach((currentMark) => {

  // Har baar current mark ko total mein add karo.
  totalMarks = totalMarks + currentMark;
});

console.log("Total using forEach:", totalMarks);

// Output: 27


// ============================================================
// 3. ACCUMULATOR KYA HOTA HAI?
// ============================================================

// Accumulator ek aisi variable hai jo har step ka result
// apne paas sambhal kar rakhti hai.
//
// Example:
// Pehle accumulator = 0
// 0 + 2 = 2
// 2 + 3 = 5
// 5 + 4 = 9
// 9 + 5 = 14
// 14 + 6 = 20
// 20 + 7 = 27
//
// Final accumulator = 27
//
// reduce() syntax:
//
// array.reduce((accumulator, currentValue) => {
//     // calculation
//     return accumulator;
// }, initialValue);
//
// accumulator:
// Ab tak ka result sambhal kar rakhta hai.
//
// currentValue:
// Array ka current element hota hai.
//
// initialValue:
// Accumulator ki starting value hoti hai.


// ============================================================
// 4. REDUCE SE TOTAL NIKALNA
// ============================================================

const total_Marks = marks.reduce((accumulator, currentValue) => {

  // Current number ko accumulator mein add karo.
  accumulator = accumulator + currentValue;

  // Updated accumulator return karna zaroori hai.
  // Returned value next round mein accumulator banegi.
  return accumulator;

}, 0); // Initial value: accumulator ki shuruaat 0 se hogi.

console.log("Total using reduce:", total_Marks);

// Output: 27


// ============================================================
// 5. REDUCE KA STEP-BY-STEP DRY RUN
// ============================================================

// Array: [2, 3, 4, 5, 6, 7]
// Initial accumulator: 0
//
// Round 1:
// accumulator = 0
// currentValue = 2
// return 0 + 2 = 2
//
// Round 2:
// accumulator = 2
// currentValue = 3
// return 2 + 3 = 5
//
// Round 3:
// accumulator = 5
// currentValue = 4
// return 5 + 4 = 9
//
// Round 4:
// accumulator = 9
// currentValue = 5
// return 9 + 5 = 14
//
// Round 5:
// accumulator = 14
// currentValue = 6
// return 14 + 6 = 20
//
// Round 6:
// accumulator = 20
// currentValue = 7
// return 20 + 7 = 27
//
// Final result: 27


// ============================================================
// 6. ARRAY OF OBJECTS SE TOTAL MARKS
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

// Har student ke object mein se marks property nikalenge.
// Accumulator mein marks ka total store hoga.

const totalStudentMarks = students.reduce((initialMarks, currentStudent) => {

  // initialMarks = ab tak ke marks ka total
  // currentStudent = current student ka object
  //
  // currentStudent.marks se current student ke marks milenge.

  return initialMarks + currentStudent.marks;

}, 0); // Starting total 0 hai.

console.log("Total student marks:", totalStudentMarks);

// Output: 321


// ============================================================
// 7. ATTENDANCE COUNT USING FOREACH
// ============================================================

// Maan lo ye students ki attendance list hai.
const attendance = [
  "present",
  "absent",
  "present",
  "present",
  "present",
  "absent",
  "absent",
];

// Humein count karna hai:
// Kitne students present hain?
// Kitne students absent hain?

// Ek empty object banaya.
// Ismein attendance status aur uska count store hoga.
let attendanceCount = {};

attendance.forEach((status) => {

  // Check karo ki object mein ye status pehle se hai ya nahi.
  if (attendanceCount[status]) {

    // Agar status pehle se hai, to uska count 1 se badhao.
    attendanceCount[status] = attendanceCount[status] + 1;

  } else {

    // Agar status pehli baar mila, to count 1 se start karo.
    attendanceCount[status] = 1;
  }
});

console.log("Attendance using forEach:", attendanceCount);

// Output:
// {
//   present: 4,
//   absent: 3
// }


// ============================================================
// 8. ATTENDANCE COUNT USING REDUCE
// ============================================================

// Ab wahi counting reduce() se karenge.
//
// Accumulator yahan number nahi, balki object hai.
// Is object mein attendance ke counts store honge.
//
// Initial value {} ek empty object hai.

const attendanceCount2 = attendance.reduce((accumulator, currentStatus) => {

  // Agar currentStatus pehle se object mein hai,
  // to uska count 1 se badhao.
  if (accumulator[currentStatus]) {

    accumulator[currentStatus] = accumulator[currentStatus] + 1;

  } else {

    // Agar pehli baar mila, to count 1 rakho.
    accumulator[currentStatus] = 1;
  }

  // Updated object ko next round ke liye return karo.
  return accumulator;

}, {});

console.log("Attendance using reduce:", attendanceCount2);

// Output:
// {
//   present: 4,
//   absent: 3
// }


// ============================================================
// 9. SHORT-CIRCUIT KYA HOTA HAI?
// ============================================================

// Short-circuit ka simple meaning:
// JavaScript expression ko aage check karna tab rok deta hai
// jab result pehle hi decide ho chuka ho.
//
// || ko OR operator kehte hain.
//
// OR ka rule:
// Agar left side truthy hai, to JavaScript wahi value return karta hai.
// Agar left side falsy hai, to JavaScript right side check karta hai.
//
// Falsy values mein ye common values aati hain:
// false
// 0
// ""
// null
// undefined
// NaN
//
// Important:
// || hamesha true ya false return nahi karta.
// Ye operands mein se koi ek value return karta hai.


// Example 1: Left side truthy hai.
console.log("Sakir" || "Default");

// Output: "Sakir"
// "Sakir" truthy hai, isliye right side check nahi hoti.


// Example 2: Left side falsy hai.
console.log("" || "Default");

// Output: "Default"
// Empty string falsy hai, isliye right side return hoti hai.


// Example 3: Zero falsy hai.
console.log(0 || 100);

// Output: 100


// ============================================================
// 10. ACCUMULATOR[currentStatus] || 0 KA MATLAB
// ============================================================

// Ye line:
// accumulator[currentStatus] = (accumulator[currentStatus] || 0) + 1;
//
// Iska matlab:
// 1. Object mein current status ka count check karo.
// 2. Agar count truthy hai, to usi count ko use karo.
// 3. Agar count missing hai ya 0 hai, to 0 use karo.
// 4. Usmein 1 add karo.
// 5. Updated count ko object mein save karo.
//
// Real-life example:
// Tumhare paas ek attendance register hai.
// Agar "present" ka count pehle se 3 hai, to 3 + 1 = 4.
// Agar "absent" pehli baar mila hai, to uska count 0 se start hoga.
// 0 + 1 = 1.

const attendanceCount3 = attendance.reduce((accumulator, currentStatus) => {

  // accumulator[currentStatus] ka matlab:
  // Object mein currentStatus key ki value access karna.
  //
  // || 0 ka matlab:
  // Agar value missing/falsy hai, to 0 use karo.
  //
  // + 1:
  // Current count mein ek add karo.

  accumulator[currentStatus] = (accumulator[currentStatus] || 0) + 1;

  // Har round ke baad updated object return karna hai.
  return accumulator;

}, {});

console.log("Attendance using short-circuit:", attendanceCount3);

// Output:
// {
//   present: 4,
//   absent: 3
// }


// ============================================================
// 11. REDUCE SE NUMBER ARRAY KA MAXIMUM VALUE
// ============================================================

// reduce() sirf addition ke liye nahi hota.
// Isse maximum number bhi nikal sakte hain.

const numbers = [12, 45, 7, 89, 23];

const maximumNumber = numbers.reduce((largest, currentNumber) => {

  // Agar current number ab tak ke largest se bada hai,
  // to current number ko largest bana do.
  if (currentNumber > largest) {
    return currentNumber;
  }

  // Warna purana largest return karo.
  return largest;

}, numbers[0]); // Pehle number se starting kar rahe hain.

console.log("Maximum number:", maximumNumber);

// Output: 89


// ============================================================
// 12. IMPORTANT POINTS
// ============================================================

// 1. reduce() array ko process karke ek final result return karta hai.

// 2. Accumulator har round ka result store karta hai.

// 3. currentValue array ka current element hota hai.

// 4. Initial value accumulator ki starting value hoti hai.

// 5. Initial value dena achhi practice hai.
//    Number total ke liye 0, object counting ke liye {} use kar sakte hain.

// 6. Callback ke andar accumulator return karna zaroori hai.
//    Return nahi karoge to next round mein expected accumulator nahi milega.

// 7. reduce() ka result number, string, object, array ya koi aur value ho sakta hai.

// 8. reduce() original array ko automatically modify nahi karta.
//    Lekin agar accumulator ek object/array hai aur tum usko directly
//    modify karte ho, to wahi accumulator object change hota hai.

// 9. || short-circuit operator hai.
//    Left side truthy hui to wahi return hoti hai.
//    Left side falsy hui to right side return hoti hai.

// 10. (accumulator[currentStatus] || 0) + 1
//     attendance counting ka short aur common pattern hai.
