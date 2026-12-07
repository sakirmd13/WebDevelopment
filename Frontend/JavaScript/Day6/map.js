
// ======================================================
// 1. NORMAL FOR...OF LOOP
// ======================================================

// Original prices ka array
const originalPrice = [333, 555, 777];

// Discounted prices rakhne ke liye ek empty array
const discountPrice = [];

// Har price ko ek-ek karke value mein lo
for (const value of originalPrice) {
  // 10% discount ka matlab: price ka 90% pay karna hai.
  // Isliye price ko 0.9 se multiply karte hain.
  discountPrice.push(value * 0.9);
}

console.log("Original prices:", originalPrice);
console.log("Discounted prices:", discountPrice);


// ======================================================
// 2. forEach() METHOD
// ======================================================

// forEach() har item ke liye callback function chalata hai.
// Ye khud se naya array return nahi karta.

const discountPriceForEach = [];

originalPrice.forEach((value) => {
  // Har value ka discounted price nikaal kar
  // apne banaye hue array mein push kar rahe hain.
  discountPriceForEach.push(value * 0.9);
});

console.log("forEach result:", discountPriceForEach);


// ======================================================
// 3. map() METHOD
// ======================================================

// map() har item par callback chalata hai.
// Callback ka return kiya hua result naye array mein aata hai.

const discountPriceMap = originalPrice.map((value) => {
  // Is value ka discounted price return karo.
  return value * 0.9;
});

console.log("map result:", discountPriceMap);

// map() ne naya array banaya.
// originalPrice ab bhi same hai.
console.log("Original array is unchanged:", originalPrice);

// Aam galti: block body { } likhkar return bhool jaana.
// Galat udaharan (sirf comment hai, chalne wala code nahi):
// const wrongPrices = originalPrice.map((value) => {
//   value * 0.9;
// });
// Nateeja: block body se value apne aap return nahi hoti.
// Callback har item ke liye undefined deta hai, isliye result mein
// [undefined, undefined, undefined] aata hai.
//
// Sahi udaharan (sirf comment hai):
// const rightPrices = originalPrice.map((value) => {
//   return value * 0.9;
// });
// Ek expression ho to braces hata kar implicit return bhi milta hai:
// const shortPrices = originalPrice.map((value) => value * 0.9);

// map() transformed values wala naya array return karta hai.
// forEach() callback chalata hai, lekin uska apna return value undefined hota hai;
// side effect, jaise pehle se bane array mein push karna, uska aam use hai.


// ======================================================
// 4. ARRAY OF OBJECTS
// ======================================================

// Har student ek object hai.
// Saare student objects ek array mein rakhe gaye hain.

const students = [
  { name: "Sakir", roll: 45 },
  { name: "Zakir", roll: 46 },
  { name: "Nakir", roll: 48 },
  { name: "Qakir", roll: 40 },
];


// ======================================================
// 5. forEach() SE STUDENT NAMES NIKAALNA
// ======================================================

// Names rakhne ke liye empty array
const studentNamesForEach = [];

students.forEach((student) => {
  // student ek-ek object hai.
  // student.name us object ka name deta hai.
  studentNamesForEach.push(student.name);
});

console.log("Names using forEach:", studentNamesForEach);


// ======================================================
// 6. map() SE STUDENT NAMES NIKAALNA
// ======================================================

// Har student object se sirf name return karo.
// map() un names se ek naya array bana dega.

const studentNames = students.map((student) => {
  return student.name;
});

console.log("Names using map:", studentNames);


// ======================================================
// 7. map() SE ROLL NUMBER 10 SE BADHANA
// ======================================================

// Har student ka roll number 10 se badhana hai.
// Humein original student objects ko change nahi karna.

// ...student ka matlab:
// student object ki saari existing properties ko
// ek naye object mein copy karo.
//
// roll: student.roll + 10 ka matlab:
// naye object mein roll property ki value badha kar rakho.
//
// Agar copied object mein pehle se roll property hai,
// to baad mein likhi hui roll property us value ko overwrite karegi.

const boostedRoll = students.map((student) => {
  return {
    ...student,
    roll: student.roll + 10,
  };
});

console.log("Roll numbers increased by 10:", boostedRoll);

// Original students ab bhi unchanged hain.
console.log("Original students:", students);


// ======================================================
// 8. SHORT ARROW FUNCTION VERSION
// ======================================================

// Jab arrow function ka body sirf ek expression return karta hai,
// to return aur curly braces hata sakte hain.
//
// ({ ... }) mein parentheses zaroori hain:
// ye JavaScript ko batate hain ki hum object return kar rahe hain.

const boostedRollShort = students.map((student) => ({
  ...student,
  roll: student.roll + 10,
}));

console.log("Short version result:", boostedRollShort);
