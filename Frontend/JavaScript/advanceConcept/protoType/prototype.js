
// ============================================================
// 1. PROTOTYPE KYA HOTA HAI?
// ============================================================

// JavaScript ek prototype-based language hai.
// Iska matlab objects doosre objects se properties aur methods
// inherit kar sakte hain.

// Prototype ek object hota hai.
// Jab kisi object mein required property ya method nahi milta,
// JavaScript uske prototype mein search karti hai.

// Object ke andar ek internal link hota hai jise [[Prototype]]
// kaha jata hai.

// __proto__ us internal prototype ko access karne ka purana
// accessor hai. Modern code mein Object.getPrototypeOf()
// use karna prefer karte hain.


// ============================================================
// 2. EMPTY OBJECT
// ============================================================

let obj = {};

// Ek empty object create hua.
// Lekin iska matlab ye nahi ki iska prototype bhi empty hai.

// Normal object literal {} ka prototype Object.prototype hota hai.

console.log(obj);

// Prototype check karna.
console.log(Object.getPrototypeOf(obj) === Object.prototype); // true

// Object.prototype ke baad prototype chain null par khatam hoti hai.
console.log(Object.getPrototypeOf(Object.prototype)); // null


// ============================================================
// 3. NORMAL OBJECT
// ============================================================

let user = {
    name: "sakir",
    roll: 43,
};

// user object ke andar do properties hain:
// name aur roll.

// user ka prototype Object.prototype hai.

console.log(user);


// ============================================================
// 4. ARRAY AUR USKA PROTOTYPE
// ============================================================

let arry = [3, 46, 7, 8];

// Array bhi JavaScript mein ek object hai.
// Array ke apne methods Array.prototype se inherit hote hain.

// Example:
// push(), pop(), map(), filter(), forEach()

console.log(arry);

// arry ka direct prototype Array.prototype hai.
console.log(arry.__proto__ === Array.prototype); // true

// Array.prototype ka prototype Object.prototype hai.
console.log(arry.__proto__.__proto__ === Object.prototype); // true

// user ka direct prototype bhi Object.prototype hai.
// Isliye dono sides compare karne par true milega.

console.log(arry.__proto__.__proto__ === user.__proto__); // true

// Modern tarika:
console.log(Object.getPrototypeOf(arry) === Array.prototype); // true
console.log(Object.getPrototypeOf(user) === Object.prototype); // true


// ============================================================
// 5. ARRAY.PROTOTYPE MEIN CUSTOM METHOD BANANA
// ============================================================

// Kya hum Array.prototype mein apna method bana sakte hain?
// Haan, JavaScript mein technically possible hai.

// Array.prototype par method add karne se normal arrays
// us method ko prototype chain ke through access kar sakte hain.

Array.prototype.printItems = function(arr) {

    // Yahan arr parameter ke through array receive ho raha hai.

    for (let i = 0; i < arr.length; i++) {

        // Har iteration mein array ka current item print hoga.
        console.log(arr[i]);
    }
};

// Array.prototype check kar rahe hain.
// Ismein JavaScript ke built-in methods aur custom method milenge.

console.log(arry.__proto__);


// ============================================================
// 6. CUSTOM METHOD CALL KARNA
// ============================================================

arry.printItems(arry);

// Output:
// 3
// 46
// 7
// 8

// Yahan:
// arry = method call karne wala object
// printItems = method ka naam
// (arry) = function ko pass kiya gaya argument

// Is example mein same array ko extra argument ke roop mein
// pass karna pad raha hai.

let colors = ["red", "green", "yellow"];

// Extra argument pass karna pad raha hai.
colors.printItems(colors);

// Output:
// red
// green
// yellow


// ============================================================
// 7. EXTRA ARGUMENT HATANE KE LIYE THIS KA USE
// ============================================================

// Ab hum method ke andar this ka use karenge.
// Jab method ko colors1 ke through call karenge,
// toh normal function mein this colors1 ko refer karega.

// Isliye alag se array argument pass karne ki zaroorat nahi.

Array.prototype.printItemsOne = function() {

    // this.length ka matlab current array ki length hai.

    for (let i = 0; i < this.length; i++) {

        // this[i] current array ka item access karega.
        console.log(this[i]);
    }
};

console.log("===== With This Keyword ======");

let colors1 = ["red", "green", "yellow", "pink"];

// Yahan this = colors1 hoga.
// Ab extra argument pass nahi karna pad raha.

colors1.printItemsOne();

// Output:
// red
// green
// yellow
// pink


// ============================================================
// 8. STRING.PROTOTYPE
// ============================================================

// Jaise arrays ke liye Array.prototype hota hai,
// waise strings ke liye String.prototype hota hai.

// String.prototype mein custom method add kar rahe hain.

String.prototype.sakir = function() {

    console.log("Hello sakir ke custom method me apka sowagat hai ");
};

// String primitive par custom method call kar rahe hain.
// JavaScript temporary String wrapper ke through method access
// karne deti hai.

"asdad".sakir();

// Output:
// Hello sakir ke custom method me apka sowagat hai


// ============================================================
// 9. STRING SE FIRST TWO CHARACTERS RETURN KARNA
// ============================================================

String.prototype.returnFristTwoChar = function() {

    // this current string ko refer karega.
    // this[0] first character hai.
    // this[1] second character hai.

    return this[0] + this[1];
};

// Method string par call hoga.
console.log("asdad".returnFristTwoChar());

// Output:
// as

// Note:
// Agar string mein ek hi character hoga toh
// second character undefined hoga.
// Isliye is method ko production use ke liye
// empty aur short strings ke case mein improve karna hoga.


// ============================================================
// 10. OBJECT.PROTOTYPE
// ============================================================

// Object.prototype normal objects ki prototype chain ka
// common ancestor hota hai.

// Yahan Object.prototype par custom method add kar rahe hain.

// WARNING:
// Ye learning example hai.
// Real projects mein Object.prototype ko modify karna avoid karo.
// Isse bahut saare unrelated objects aur libraries affect ho sakte hain.

Object.prototype.allIsOne = function() {

    console.log("main object proto type hun");
};

// String primitive par bhi method accessible hai.
// Primitive property access ke waqt JavaScript boxing karti hai.

"asdasda".allIsOne();

// Array bhi Object.prototype se inherit karta hai.
arry.allIsOne();

// Dono calls mein output:
// main object proto type hun


// ============================================================
// 11. KYA FUNCTION PAR BHI OBJECT.PROTOTYPE KA METHOD MILEGA?
// ============================================================

// JavaScript mein functions bhi objects hote hain.
// Function object ki prototype chain mein Function.prototype
// aur uske baad Object.prototype aata hai.

function random() {

}

// Isliye function bhi allIsOne() access kar sakta hai.
random.allIsOne();

// Number(1) ek primitive number return karta hai.
// Property access ke waqt temporary Number wrapper ke through
// Object.prototype ka method access ho sakta hai.

Number(1).allIsOne();


// ============================================================
// 12. SHADOWING
// ============================================================

// Object.prototype mein pehle se toString() method available hai.

// Lekin agar hum apne object ke andar same naam ka method bana dein,
// toh JavaScript pehle apne object mein search karegi.

// Apne object mein method milne par prototype wala method
// use nahi hoga.

// Isi behavior ko property shadowing kehte hain.

let userS = {

    toString() {

        console.log("Ye mera khud ka method hai ");
    }
};

// Object ko print karne par Node.js apna object inspection
// behavior use kar sakta hai. Isse zaroori nahi ki custom
// toString() execute ho.

// Custom method ko explicitly call karne ke liye:
userS.toString();

// Output:
// Ye mera khud ka method hai


// ============================================================
// 13. PROTOTYPE CHAIN
// ============================================================

// Prototype chain ka matlab hai objects ke beech
// prototype links ki ek chain.

// Jab JavaScript ko kisi property ya method ki zaroorat hoti hai:
// Step 1: Sabse pehle current object mein search karti hai.
// Step 2: Nahi milne par uske prototype mein search karti hai.
// Step 3: Phir us prototype ke prototype mein search karti hai.
// Step 4: Aise search karte hue null tak pahunchti hai.
// Step 5: null par property search ruk jati hai.

let animal = {

    eat() {

        console.log("eat");
    }
};


// ============================================================
// 14. OBJECT.CREATE()
// ============================================================

// Object.create() ek naya object create karta hai.
// Iske andar diye gaye object ko naye object ka prototype
// bana deta hai.

// person ka prototype animal hoga.

let person = Object.create(animal);

// person ke andar apna walk method add kar rahe hain.
// Ye person ki own property hogi.

person.walk = function() {

    console.log("Walk");
};


// student ka prototype person hoga.
// Isliye student person ki properties aur animal ki
// inherited properties dono access kar sakta hai.

let student = Object.create(person);

// student ke andar apna study method add kar rahe hain.
student.study = function() {

    console.log("Study");
};


// student ka apna study method.
student.study(); // Study

// student person se walk inherit karta hai.
student.walk(); // Walk

// student ki chain mein person ke baad animal hai.
// Isliye eat bhi inherit hota hai.
student.eat(); // eat


// ============================================================
// 15. STUDENT KI PROTOTYPE CHAIN
// ============================================================

// student ke andar study() hai.
// person ke andar walk() hai.
// animal ke andar eat() hai.

// Prototype chain:
//
// student
//    |
//    v
// person
//    |
//    v
// animal
//    |
//    v
// Object.prototype
//    |
//    v
// null

console.log(Object.getPrototypeOf(student) === person); // true
console.log(Object.getPrototypeOf(person) === animal); // true
console.log(Object.getPrototypeOf(animal) === Object.prototype); // true


// ============================================================
// 16. HASOWNPROPERTY()
// ============================================================

// hasOwnProperty() check karta hai ki property
// current object ke andar khud available hai ya nahi.

// Inherited property ke liye false return karta hai.

// study student ki own property hai.
console.log(student.hasOwnProperty("study")); // true

// eat animal se inherit hua hai.
// student ki own property nahi hai.
console.log(student.hasOwnProperty("eat")); // false

// walk person se inherit hua hai.
console.log(student.hasOwnProperty("walk")); // false

// hasOwnProperty() Object.prototype se inherit hua hai.
// Modern JavaScript mein safer alternative:
console.log(Object.hasOwn(student, "study")); // true
console.log(Object.hasOwn(student, "eat")); // false


// ============================================================
// 17. OBJECT.GETPROTOTYPEOF()
// ============================================================

// Object.getPrototypeOf() kisi object ka direct prototype
// return karta hai.

// student ka direct prototype person hai.

console.log(Object.getPrototypeOf(student));

// Check karte hain.
console.log(Object.getPrototypeOf(student) === person); // true


// ============================================================
// 18. OBJECT.SETPROTOTYPEOF()
// ============================================================

// Object.setPrototypeOf() kisi existing object ka
// prototype change kar sakta hai.

// Abhi person ka prototype animal hai.
// Lekin ab hum uska prototype change kar rahe hain.

// Naya prototype object hai jisme hello method hai.

let newPrototype = {

    hello() {

        console.log("Hello");
    }
};

// person ka prototype ab animal nahi rahega.
// Ab person ka prototype newPrototype hoga.

console.log(Object.setPrototypeOf(person, newPrototype));

// Ab chain:
//
// student
//    |
//    v
// person
//    |
//    v
// newPrototype
//    |
//    v
// Object.prototype
//    |
//    v
// null

// IMPORTANT:
// student ka direct prototype ab bhi person hai.
// Lekin person ka prototype change ho gaya hai.

// Isliye student.eat() ab kaam nahi karega.
// Kyunki animal ab student ki prototype chain mein nahi hai.

// student.eat(); // TypeError: student.eat is not a function

// Naya inherited method available hai.
student.hello(); // Hello

// Prototype chain ko dobara check karo.
console.log(Object.getPrototypeOf(student) === person); // true
console.log(Object.getPrototypeOf(person) === newPrototype); // true

// Note:
// setPrototypeOf() learning ke liye useful hai.
// Production code mein baar-baar prototype change karna avoid karo.


// ============================================================
// 19. OBJECT.CREATE(NULL)
// ============================================================

// Object.create(null) ek aisa object create karta hai
// jiska prototype null hota hai.

// Isliye is object ko Object.prototype ke methods
// inherit nahi hote.

let obj1 = Object.create(null);

console.log(obj1);

// Prototype check karo.
console.log(Object.getPrototypeOf(obj1)); // null

// toString inherited nahi hai.
console.log(obj1.toString); // undefined

// obj1.hasOwnProperty bhi available nahi hoga.
// console.log(obj1.hasOwnProperty("name")); // TypeError

// Aise objects ko kabhi-kabhi dictionary/map jaisi
// simple key-value storage ke liye use kiya jata hai.


// ============================================================
// 20. OBJECT.CREATE({})
// ============================================================

// Object.create({}) mein ek empty object pass kar rahe hain.
// Naya object us empty object ko apna prototype banayega.

let obj2 = Object.create({});

console.log(obj2);

// Iska direct prototype ek empty object hai.
console.log(Object.getPrototypeOf(obj2));

// Us empty object ka prototype Object.prototype hai.
// Isliye inherited methods available hain.

console.log(typeof obj2.toString); // function

// IMPORTANT DIFFERENCE:
//
// Object.create(null)
// Prototype = null
//
// Object.create({})
// Prototype = ek empty object
//
// {}
// Prototype = Object.prototype


// ============================================================
// 21. CLASS AUR PROTOTYPE KA CONNECTION
// ============================================================

// Class JavaScript mein objects create karne ka
// structured syntax hai.

// Class use karne ke baad bhi JavaScript prototype-based
// inheritance ka hi use karti hai.

class users {

    // Class field:
    // Har object ke andar country ki apni property hogi.

    country = "india";

    constructor(name) {

        // Constructor ke through har object ki name property set hogi.
        this.name = name;
    }

    // Instance method:
    // Ye har object ke andar alag copy nahi hota.
    // Ye users.prototype par store hota hai.

    printName() {

        // this current object ko refer karega.
        console.log(this.name);
    }
}


// ============================================================
// 22. CLASS KE OBJECTS CREATE KARNA
// ============================================================

// new keyword:
// 1. Naya object create karta hai.
// 2. Uska prototype users.prototype se link karta hai.
// 3. Constructor ke this ko naye object se bind karta hai.
// 4. Constructor se object return karta hai.

const u1 = new users("sakir");
const u2 = new users("wasit");

// Dono objects ki apni name aur country properties hain.

console.log(u1);
console.log(u2);

// Expected:
// users { country: 'india', name: 'sakir' }
// users { country: 'india', name: 'wasit' }


// ============================================================
// 23. CLASS METHOD CALL KARNA
// ============================================================

// u1 aur u2 dono users.prototype se printName() inherit karte hain.

// u1 ke liye this = u1
// u2 ke liye this = u2

u1.printName(); // sakir
u2.printName(); // wasit


// ============================================================
// 24. CLASS METHOD KI SHARED COPY KA PROOF
// ============================================================

// Tumhara original example:
//
// console.log(u1.printName() === u2.printName());
//
// Isme dono methods execute honge:
// Pehle Sakir print hoga.
// Phir Wasit print hoga.
//
// Lekin printName() koi value return nahi karta.
// Isliye dono calls ka result undefined hoga.
//
// undefined === undefined
// Result true hoga.

// Original line:
console.log(u1.printName() === u2.printName());

// Output:
// sakir
// wasit
// true


// ============================================================
// 25. DONO OBJECTS SAME METHOD USE KAR RAHE HAIN
// ============================================================

// Ye method reference compare karne ka sahi tarika hai.
// Yahan parentheses nahi lagaye gaye hain.
// Isliye method execute nahi hoga.

// Dono objects ka method same users.prototype.printName
// function ko refer karta hai.

console.log(u1.printName === u2.printName); // true

// Direct proof:
console.log(u1.printName === users.prototype.printName); // true
console.log(u2.printName === users.prototype.printName); // true


// ============================================================
// 26. CLASS OBJECT KA PROTOTYPE CHECK KARNA
// ============================================================

// new users() se bana object users.prototype se linked hai.

console.log(Object.getPrototypeOf(u1) === users.prototype); // true
console.log(Object.getPrototypeOf(u2) === users.prototype); // true


// ============================================================
// 27. INSTANCEOF OPERATOR
// ============================================================

// instanceof check karta hai ki constructor ka prototype
// object ki prototype chain mein available hai ya nahi.

// u1 users class se create hua hai.
// Isliye true.

console.log(u1 instanceof users); // true

// String ek built-in constructor function hai.
// String, users class ka instance nahi hai.

console.log(String instanceof users); // false

// String khud ek function object hai.
// Function.prototype ki chain mein Object.prototype hota hai.
// Isliye String instanceof Object true hai.

console.log(String instanceof Object); // true


// ============================================================
// 28. NUMBER(1) AUR NEW NUMBER(1) KA DIFFERENCE
// ============================================================

// Number(1) bina new ke primitive number return karta hai.
// Primitive number Object ka instance nahi hota.

console.log(Number(1) instanceof Object); // false

// new Number(1) ek Number wrapper object create karta hai.
// Ye ek actual object hai.
// Isliye Object ka instance hai.

console.log(new Number(1) instanceof Object); // true

// IMPORTANT:
// Normal application code mein new Number() avoid karo.
// Primitive number use karna better hai.

// Example:
let normalNumber = 1;
console.log(typeof normalNumber); // number

let numberObject = new Number(1);
console.log(typeof numberObject); // object


// ============================================================
// 29. COMPLETE PROTOTYPE CHAIN SUMMARY
// ============================================================

// Normal Object:
//
// obj
//  |
//  v
// Object.prototype
//  |
//  v
// null
//
//
// Array:
//
// arry
//  |
//  v
// Array.prototype
//  |
//  v
// Object.prototype
//  |
//  v
// null
//
//
// String primitive property access:
//
// String wrapper (temporary boxing)
//  |
//  v
// String.prototype
//  |
//  v
// Object.prototype
//  |
//  v
// null
//
//
// Class Object:
//
// u1
//  |
//  v
// users.prototype
//  |
//  v
// Object.prototype
//  |
//  v
// null


// ============================================================
// 30. IMPORTANT INTERVIEW POINTS
// ============================================================

// 1. Prototype kya hai?
//    Ek object jiske through doosre objects properties
//    aur methods inherit kar sakte hain.
//
// 2. Prototype chain kya hai?
//    Objects ke prototypes ke beech linked chain.
//
// 3. __proto__ kya hai?
//    Object ke internal prototype ko access karne ka legacy accessor.
//
// 4. Object.getPrototypeOf() kya karta hai?
//    Kisi object ka direct prototype return karta hai.
//
// 5. Object.create() kya karta hai?
//    Diye gaye object ko prototype banakar naya object create karta hai.
//
// 6. Object.setPrototypeOf() kya karta hai?
//    Existing object ka prototype change karta hai.
//
// 7. Array.prototype kya hai?
//    Array objects ka shared prototype object.
//
// 8. Object.prototype kya hai?
//    Normal object, array aur function ki prototype chain ka
//    common ancestor.
//
// 9. hasOwnProperty() kya karta hai?
//    Check karta hai ki property object ki apni property hai ya nahi.
//
// 10. Shadowing kya hai?
//     Jab object ki apni property prototype ki same naam wali
//     property ko shadow kar deti hai.
//
// 11. instanceof kya karta hai?
//     Check karta hai ki constructor ka prototype object ki
//     prototype chain mein present hai ya nahi.
//
// 12. Class method kahan store hota hai?
//     ClassName.prototype par.
//
// 13. Class field kahan store hota hai?
//     Har instance object ke andar.
//
// 14. Kya functions objects hain?
//     Haan, JavaScript functions callable objects hain.
//
// 15. Prototype chain kahan khatam hoti hai?
//     null par.
