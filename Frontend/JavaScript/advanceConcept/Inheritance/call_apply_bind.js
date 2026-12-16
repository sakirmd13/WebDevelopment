
// ============================================================
// CALL(), APPLY() AUR BIND()
// ============================================================

// Aaj hum JavaScript ke 3 important methods samjhenge:
//
// 1. call()
// 2. apply()
// 3. bind()
//
// In teeno ka main kaam hai kisi function ke andar
// this ki value ko apne according set karna.
//
// E-commerce ya real-life example mein:
// Alag-alag users ka data hai aur humein ek hi function
// se sabhi users ka naam aur location print karna hai.
//
// ============================================================
// STEP 1: OBJECTS CREATE KARNA
// ============================================================

// user1 ek object hai.
// Is object mein name aur roll properties hain.

let user1 = {
  name: "sakir",
  roll: 43,
};

// user2 bhi ek alag object hai.

let user2 = {
  name: "Wait",
  roll: 44,
};

// user3 bhi ek alag object hai.

let user3 = {
  name: "Adil",
  roll: 44,
};

// user4 object mein name, roll aur country teen properties hain.

let user4 = {
  name: "Danish",
  roll: 66,

  // IMPORTANT:
  // Tumhara sawal hai ki ye country wali line kaam kyu nahi kar rahi?
  //
  // country: "Dubai" object ke andar ek property create karti hai.
  //
  // Lekin neeche prinName() function mein country naam ka
  // parameter bhi hai.
  //
  // Function ke andar tum country parameter ko use kar rahe ho:
  // ${country}
  //
  // JavaScript automatically this.country ko country parameter
  // ki jagah use nahi karta.
  //
  // this.name ka matlab hai current object ki name property.
  // Lekin country ka matlab hai function ka parameter.
  //
  // Isliye user4.country = "Dubai" hone ke bawajood
  // prinName.call(user4) mein country parameter undefined rahega.
  //
  // Agar object ki property use karni hoti to function mein
  // this.country likhna padta.
  //
  // Lekin tumhare original code mein this.country nahi likha hai.
  // Isliye maine tumhara function change nahi kiya hai.

  country: "Dubai",
};

// user5 mein country property nahi hai.

let user5 = {
  name: "Danish",
  roll: 66,
};

// ============================================================
// STEP 2: FUNCTION CREATE KARNA
// ============================================================

function prinName(country,state) {

  // Is function mein do parameters hain:
  //
  // country -> pehla argument receive karega.
  // state   -> doosra argument receive karega.
  //
  // this.name -> call/apply/bind se set kiye gaye object
  //              ki name property access karega.
  //
  // IMPORTANT DIFFERENCE:
  //
  // this.name:
  // Current this object ki name property.
  //
  // country:
  // Function ka pehla parameter.
  //
  // state:
  // Function ka doosra parameter.

  console.log(`Hi , I am ${this.name} from ${country}, state ${state}`);
}

// ============================================================
// STEP 3: CALL METHOD
// ============================================================

// KYA HAI?
// call() ek function method hai.
//
// KYU USE KARTE HAIN?
// Jab humein kisi function ko turant execute karna ho
// aur uske andar this ki value apne according set karni ho.
//
// KAISE USE KARTE HAIN?
// functionName.call(thisValue, argument1, argument2)
//
// Pehla argument:
// this ki value set karta hai.
//
// Uske baad ke arguments:
// Function ke parameters mein pass hote hain.

// ------------------------------------------------------------
// CALL EXAMPLE 1
// ------------------------------------------------------------

prinName.call(user1);

// Execution:
// this = user1
// country = undefined
// state = undefined
//
// Kyunki humne sirf user1 pass kiya hai.
// Country aur state arguments pass nahi kiye.
//
// Output:
// Hi , I am sakir from undefined, state undefined

// ------------------------------------------------------------
// CALL EXAMPLE 2
// ------------------------------------------------------------

prinName.call(user2);

// Execution:
// this = user2
// country = undefined
// state = undefined
//
// Output:
// Hi , I am Wait from undefined, state undefined

// ------------------------------------------------------------
// CALL EXAMPLE 3
// ------------------------------------------------------------

prinName.call(user3, "pakistan");

// Execution:
// this = user3
// country = "pakistan"
// state = undefined
//
// call() mein pehla argument this set karta hai.
// Uske baad "pakistan" country parameter mein jayega.
//
// Output:
// Hi , I am Adil from pakistan, state undefined

// ------------------------------------------------------------
// CALL EXAMPLE 4
// ------------------------------------------------------------

prinName.call(user4);

// Execution:
// this = user4
// country = undefined
// state = undefined
//
// IMPORTANT:
// user4 object ke andar country: "Dubai" hai.
//
// Lekin function mein ${country} likha hai,
// ${this.country} nahi.
//
// Isliye object ki country property automatically access
// nahi hogi.
//
// Output:
// Hi , I am Danish from undefined, state undefined

// ============================================================
// STEP 4: APPLY METHOD
// ============================================================

// KYA HAI?
// apply() bhi call() ki tarah function ko execute karta hai
// aur this ki value set karta hai.
//
// KYU USE KARTE HAIN?
// Jab function ke arguments ko array ke andar pass karna ho.
//
// KAISE USE KARTE HAIN?
// functionName.apply(thisValue, [argument1, argument2])
//
// call() aur apply() mein main difference:
//
// call():
// Arguments alag-alag pass karte hain.
//
// apply():
// Arguments array ke andar pass karte hain.

// ------------------------------------------------------------
// APPLY EXAMPLE 1
// ------------------------------------------------------------

prinName.apply(user2);

// Execution:
// this = user2
// country = undefined
// state = undefined
//
// Yahan bhi arguments pass nahi kiye gaye.
//
// Output:
// Hi , I am Wait from undefined, state undefined

// ------------------------------------------------------------
// APPLY EXAMPLE 2
// ------------------------------------------------------------

prinName.apply(user3);

// Execution:
// this = user3
// country = undefined
// state = undefined

// Output:
// Hi , I am Adil from undefined, state undefined

// ------------------------------------------------------------
// APPLY EXAMPLE 3
// ------------------------------------------------------------

prinName.apply(user4, ["bangla desh"]);

// Execution:
// this = user4
//
// Array ke andar ek hi argument hai:
// country = "bangla desh"
//
// state = undefined
//
// IMPORTANT:
// user4.country ki value "Dubai" hai.
// Lekin yahan country parameter mein "bangla desh"
// pass kiya gaya hai.
//
// Function ${country} ko print karega,
// isliye "bangla desh" print hoga.
//
// Output:
// Hi , I am Danish from bangla desh, state undefined

// ------------------------------------------------------------
// APPLY EXAMPLE 4
// ------------------------------------------------------------

prinName.apply(user5, ["bangla desh", "afganistan"]);

// Execution:
// this = user5
//
// Array ka first item:
// country = "bangla desh"
//
// Array ka second item:
// state = "afganistan"
//
// Output:
// Hi , I am Danish from bangla desh, state afganistan

// ============================================================
// STEP 5: BIND METHOD
// ============================================================

// KYA HAI?
// bind() ek naya function return karta hai.
//
// KYU USE KARTE HAIN?
// Jab humein this ki value aur kuch arguments pehle se
// fix karne hon, lekin function ko baad mein execute karna ho.
//
// KAISE USE KARTE HAIN?
// const newFunction = functionName.bind(
//   thisValue,
//   argument1,
//   argument2
// )
//
// IMPORTANT DIFFERENCE:
//
// call():
// Function ko turant execute karta hai.
//
// apply():
// Function ko turant execute karta hai.
//
// bind():
// Naya function return karta hai.
// Khud original function ko turant execute nahi karta.

// ------------------------------------------------------------
// BIND EXAMPLE
// ------------------------------------------------------------

const newFun =prinName.bind(user1,"india","delhi")

// Yahan bind() ne ek naya function return kiya hai.
//
// this = user1
// country = "india"
// state = "delhi"
//
// Lekin abhi prinName() execute nahi hua hai.
//
// newFun ke andar ek function reference store hai.

console.log(newFun)

// console.log(newFun) se function execute nahi hoga.
// Ye function ko console mein display karega.
//
// Browser console mein function ka representation dikh sakta hai.

// Ab newFun() call kar rahe hain.
//
// Kyunki bind() ne this aur arguments pehle se fix kar diye hain,
// isliye ab function execute hoga.
//
// this.name = "sakir"
// country = "india"
// state = "delhi"
//
// Output:
// Hi , I am sakir from india, state delhi

newFun()

// ============================================================
// FINAL REVISION
// ============================================================

// call():
// Function turant execute hota hai.
// Arguments comma se alag-alag pass hote hain.
//
// apply():
// Function turant execute hota hai.
// Arguments array ke andar pass hote hain.
//
// bind():
// Naya function return hota hai.
// Function ko baad mein execute kar sakte hain.
//
// ============================================================
// IMPORTANT: THIS AUR PARAMETERS KA DIFFERENCE
// ============================================================

// this.name:
// Object ki name property.
//
// country:
// Function ka pehla parameter.
//
// state:
// Function ka doosra parameter.
//
// Object ki property automatically function parameter nahi banti.
//
// Isi wajah se user4 ke country: "Dubai" ko
// prinName.call(user4) automatically use nahi kar raha.
