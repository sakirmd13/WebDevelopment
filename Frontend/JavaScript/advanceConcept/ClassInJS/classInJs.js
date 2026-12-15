
// ============================================================
// 1. ARROW FUNCTION KA APNA THIS NAHI HOTA
// ============================================================

// ES6 se pehle normal functions ka use kiya jata tha.
// ES6 ke baad Arrow Function introduce hua.

// Arrow Function ka apna this nahi hota.
// Ye apne surrounding (lexical) scope se this leta hai.

// const random = () => {
//     console.log(this);
// };

// Node.js ke CommonJS module ke top-level par
// arrow function ka this aam taur par {} hota hai.
// Ye global object nahi hota.

// random();


// ============================================================
// 2. ARROW FUNCTION OUTER FUNCTION KA THIS USE KARTA HAI
// ============================================================

function outer() {

    // Ye arrow function hai.
    // Iska apna this create nahi hoga.
    // Ye outer() function ka this use karega.

    const random = () => {
        console.log(this);
    };

    // Arrow function ko call kar rahe hain.
    random();
}

// Node.js CommonJS mein outer() ko normal function ki tarah
// call karne par outer ka this global object hota hai.
// Isliye arrow function bhi wahi this print karega.

// outer();


// ============================================================
// 3. NORMAL FUNCTION KA THIS AUR GLOBAL OBJECT
// ============================================================

// Node.js CommonJS module mein normal function ko
// plain function call karne par non-strict mode mein
// this global object ko refer kar sakta hai.

// Lekin strict mode mein this undefined hota hai.

// Browser ke normal script mein bhi alag rules apply hote hain.
// Isliye this ka result environment aur call karne ke
// tareeke par depend karta hai.


// ============================================================
// 4. OBJECT KE ANDAR PROPERTY ADD KARNA
// ============================================================

let user = {
    name: "sakir"
};

// Existing object mein nayi property add kar rahe hain.
user.phone = 9142108289;

// Object ki properties print hongi.
console.log(user);

// Output:
// { name: 'sakir', phone: 9142108289 }


// ============================================================
// 5. CONSTRUCTOR FUNCTION
// ============================================================

// Constructor Function ek normal function hota hai
// jise new keyword ke saath call karke multiple objects
// create kiye ja sakte hain.

// Convention ke according constructor ka naam
// Capital letter se start karte hain.

function product(name, price) {

    // this current function call ke context ko refer karta hai.
    // new ke bina plain function call karne par
    // Node.js CommonJS non-strict mode mein this global object hoga.

    this.name = name;
    this.price = price;

    // Yahan this return kar rahe hain.
    return this;
}


// ============================================================
// 6. NEW KEYWORD KE BINA CONSTRUCTOR CALL KARNA
// ============================================================

// Yahan new keyword use nahi kiya gaya hai.

// Node.js CommonJS non-strict mode mein dono function calls
// ka this global object ho sakta hai.

// Isliye pehli call global object mein name aur price set karegi.
// Dusri call unhi properties ko overwrite kar degi.

// const product1 = product("sakir", 33);
// const product2 = product("KAKA", 11);

// console.log(product1.name);

// IMPORTANT:
// Is situation mein product1 aur product2 global object
// ko refer kar sakte hain.
// Isliye dono ka reference same ho sakta hai.

// Node.js strict mode ya ES module mein plain function call
// ke andar this undefined hoga aur this.name par TypeError aayega.

// Tumhare original code mein agar product1 aur product2
// ko alag objects banana hai toh new use karna chahiye.


// ============================================================
// 7. NEW KEYWORD KA USE
// ============================================================

// new keyword constructor function ke liye
// ek naya object create karta hai.

// Har new call ko apna alag object milta hai.

const product3 = new product("sakir", 33);
const product4 = new product("KAKA", 11);

// Dono objects alag hain.
// product3 ka name sakir hoga.
// product4 ka name KAKA hoga.

console.log(product3.name); // sakir
console.log(product4.name); // KAKA


// ============================================================
// 8. NEW KEYWORD INTERNALLY 4 STEPS MEIN KAAM KARTA HAI
// ============================================================

// Step 1:
// Ek naya empty object create hota hai.
// Example: {}

// Step 2:
// Constructor function ke andar this ko
// us naye object se bind kiya jata hai.

// Step 3:
// Naye object ka internal prototype link
// constructor ke prototype se connect hota hai.

// Step 4:
// Agar constructor koi object return nahi karta,
// toh new automatically naye object ko return karta hai.

// IMPORTANT:
// Agar constructor explicitly koi object return karta hai,
// toh new us returned object ko return karta hai.
// Lekin agar primitive value return karta hai,
// toh naya object hi return hota hai.


// ============================================================
// 9. NEW KEYWORD KO PROOF KARNA
// ============================================================

function products(name, price) {

    // Step 1 ke baad this naye object ko refer karega.
    // Abhi object empty hai.

    console.log(this);

    // Naye object mein name property add hogi.
    this.name = name;

    // Ab object mein name property available hai.
    console.log(this);

    // Naye object mein price property add hogi.
    this.price = price;

    // Ab object mein name aur price dono available hain.
    console.log(this);

    // this return karne se current object return hoga.
    return this;
}

// new ek naya object create karega.
// Constructor ke andar this isi naye object ko refer karega.

const product5 = new products("Adil", 444);

// Expected console output:
// Step 1: products { }
// Step 2: products { name: 'Adil' }
// Step 3: products { name: 'Adil', price: 444 }


// ============================================================
// 10. CONSTRUCTOR SE PRIMITIVE VALUE RETURN KARNA
// ============================================================

function productFun(name, price) {

    // new ke saath call hone par this naye object ko refer karega.
    this.name = name;
    this.price = price;

    // Yahan string return kar rahe hain.
    // String ek primitive value hai.

    return "hey";
}


// ============================================================
// 11. NEW KE BINA PRODUCT FUNCTION CALL
// ============================================================

// Yahan new use nahi hua hai.
// Node.js CommonJS non-strict mode mein this global object hoga.

// Global object mein name aur price properties set hongi.
// Function explicitly "hey" return kar raha hai.

const product6 = productFun("danish", 33);
const product7 = productFun("wahid", 11);

// Dono variables mein "hey" store hoga.

console.log(product6); // hey
console.log(product7); // hey


// ============================================================
// 12. NEW KE SAATH PRODUCT FUNCTION CALL
// ============================================================

// Yahan new keyword use kiya gaya hai.
// Har call mein naya object create hoga.

// Constructor primitive string "hey" return kar raha hai.
// Lekin new primitive return value ko ignore karega.
// Isliye newly created object return hoga.

const product8 = new productFun("danish", 33);
const product9 = new productFun("wahid", 11);

console.log(product8);
// productFun { name: 'danish', price: 33 }

console.log(product9);
// productFun { name: 'wahid', price: 11 }


// ============================================================
// 13. CLASS KYA HOTI HAI?
// ============================================================

// Class ES6 ka feature hai.
// Class objects create karne ka ek structured tarika hai.

// Basic syntax:
//
// class ClassName {
//     constructor() {
//         // Object create hone par constructor execute hota hai.
//     }
// }
//
// Class ke andar constructor special method hota hai.
// Ye new keyword ke through object create karte waqt execute hota hai.


// ============================================================
// 14. BASIC CLASS EXAMPLE
// ============================================================

class user6 {

    // Constructor object create hote hi execute hota hai.
    constructor() {

        console.log("Hello");
    }
}

// Class ko new ke bina call nahi kar sakte.

// const u1 = user();
// Output:
// TypeError: Class constructor user cannot be invoked without 'new'

// Sahi tarika:
const u1 = new user6();

// Output:
// Hello

// Constructor ne koi property set nahi ki.
// Isliye empty object print hoga.

console.log(u1); // user {}


// ============================================================
// 15. CLASS MEIN INSTANCE PROPERTY
// ============================================================

class user1 {

    constructor() {

        // this current object ko refer karta hai.
        // name property current object mein create hogi.

        this.name = "sakir";
    }
}

// Naya object create hoga.
const u2 = new user1();

// Object ke andar name property available hai.
console.log(u2); // user1 { name: 'sakir' }


// ============================================================
// 16. CONSTRUCTOR MEIN PARAMETERS PASS KARNA
// ============================================================

class user2 {

    // Constructor parameters receive karega.
    constructor(name, country) {

        // Jo values arguments mein aayengi,
        // unhe current object ki properties mein store karenge.

        this.name = name;
        this.country = country;
    }
}

// Object create karte waqt arguments pass kar rahe hain.
const u3 = new user2("Sakir", "India");

// Output:
// user2 { name: 'Sakir', country: 'India' }

console.log(u3);


// ============================================================
// 17. CLASS FIELD / DEFAULT PROPERTY
// ============================================================

class user3 {

    // Class field hai.
    // Har naye object mein age ki initial value 24 hogi.

    age = 24;

    constructor(name, country) {

        // Instance properties.
        // Inki values constructor arguments se aayengi.

        this.name = name;
        this.country = country;
    }
}

// Object create karte waqt name aur country pass kar rahe hain.
const u4 = new user3("Sakir", "India");

// age ki value default 24 hogi.
console.log(u4);

// Output:
// user3 { age: 24, name: 'Sakir', country: 'India' }


// ============================================================
// 18. CLASS MEIN DEFAULT PROPERTY AUR INSTANCE METHOD
// ============================================================

class user4 {

    // Default class field.
    // Har object ka country initially india hoga.

    country = "india";

    constructor(name, country) {

        // Instance properties.
        this.name = name;

        // Constructor argument country default class field
        // ki value ko overwrite kar dega.
        // Agar argument nahi diya toh value undefined hogi.

        this.country = country;
    }

    // Instance method.
    // Ye method class ke har object ke through call kiya ja sakta hai.

    printName() {

        // this current object ko refer karta hai.
        // Current object ki name property print hogi.

        console.log(this.name);
    }
}

// Country argument nahi diya gaya.
// Isliye this.country ki value undefined ho jayegi.
// Constructor mein assignment default value ko overwrite karta hai.

const u5 = new user4("Sakir");

// Tumhare original code mein yahan u3 print ho raha tha.
// u3 user2 class ka object hai.
// Isliye uska output user2 object hoga.

console.log(u3);

// u5 ke through instance method call kar rahe hain.
u5.printName(); // Sakir


// ============================================================
// 19. OBJECT KI PROPERTY UPDATE KARNA
// ============================================================

// Object ki public property ko bahar se update kar sakte hain.
// JavaScript mein public properties par koi automatic restriction nahi hai.

u5.name = "Update";

// Ab name ki updated value print hogi.
u5.printName(); // Update

// IMPORTANT:
// Public property ko bahar se update karna hamesha galat nahi hai.
// Lekin banking jaise systems mein balance ko directly
// update karna dangerous ho sakta hai.


// ============================================================
// 20. BANK ACCOUNT CLASS - PUBLIC BALANCE
// ============================================================

class BankAccount {

    constructor(intialBalance) {

        // Public property create ho rahi hai.
        this.balance = intialBalance;
    }

    // Account ka current balance print karega.
    get() {
        console.log(this.balance);
    }

    // Account se paisa withdraw karega.
    withdraw(amount) {

        // Check karenge ki withdraw amount
        // available balance se zyada toh nahi hai.

        if (amount > this.balance) {

            console.log("Bete itna paisa nahi hai tere pass! ");

            // return function ko yahin stop kar dega.
            return;
        }

        // Available balance se amount subtract karenge.
        this.balance = this.balance - amount;
    }

    // Account mein paisa deposit karega.
    deposit(amount) {

        // Deposit amount ko current balance mein add karenge.
        this.balance = this.balance + amount;
    }
}


// ============================================================
// 21. PUBLIC BALANCE KI PROBLEM
// ============================================================

// let acc1 = new BankAccount(500);
//
// acc1.get();       // 500
//
// acc1.withdraw(500);
// acc1.get();       // 0
//
// // PROBLEM:
// // Koi bhi bahar se balance ko directly change kar sakta hai.
//
// acc1.balance = 12133;
// acc1.get();       // 12133
//
// Banking system mein user ko directly balance change
// karne ki permission nahi deni chahiye.


// ============================================================
// 22. PRIVATE PROPERTY - #BALANCE
// ============================================================

// ES2022 standard mein private class fields supported hain.
// # ke saath declare ki gayi property private hoti hai.

// Private property ko class ke bahar directly access nahi kar sakte.
// Class ke methods ke andar ise access kar sakte hain.

class BankAccountS {

    // Private property declare kar rahe hain.
    #balance;

    constructor(intialBalance) {

        // Initial balance private property mein store hoga.
        this.#balance = intialBalance;
    }

    // Current balance dekhne ke liye method.
    get() {

        // Private property ko class ke andar access kar sakte hain.
        console.log(this.#balance);
    }

    // Amount withdraw karne ka method.
    withdraw(amount) {

        // Check karenge ki amount balance se zyada toh nahi.
        if (amount > this.#balance) {

            console.log("Bete itna paisa nahi hai tere pass! ");

            return;
        }

        // Balance se amount subtract karenge.
        this.#balance = this.#balance - amount;
    }

    // Amount deposit karne ka method.
    deposit(amount) {

        // Zero ya negative amount deposit nahi hone denge.
        if (amount <= 0) {

            console.log(
                "Bete mujhe pagal samjh rakha hai kya mujhe ata hai check karne balance tumhare account me utna balance nahi hai ",
            );

            return;
        }

        // Valid amount ko balance mein add karenge.
        this.#balance = this.#balance + amount;
    }
}


// ============================================================
// 23. PRIVATE BALANCE CLASS KA OBJECT
// ============================================================

// Naya account create kiya.
// Initial balance 500 hai.

let acc2 = new BankAccountS(500);

// Current balance print hoga.
acc2.get(); // 500

// 2000 deposit honge.
// Ab balance 2500 ho jayega.

acc2.deposit(2000);

// 1500 withdraw honge.
// Ab balance 1000 ho jayega.

acc2.withdraw(1500);

// Final balance check kar sakte hain.
acc2.get(); // 1000

// Ye galat hai:
// acc2.#balance = 50000;
//
// SyntaxError aayega kyunki private property
// class ke bahar directly access nahi ho sakti.
//
// acc2.balance = 50000;
// Ye private #balance ko update nahi karega.
// Ye ek alag public balance property create karega.


// ============================================================
// 24. STATIC PROPERTY - STATIC VARIABLE
// ============================================================

// Static property class ki hoti hai, kisi individual object ki nahi.
// Isse class name ke through access karte hain.

// Static method bhi class ke through call hota hai.
// Static method ko call karne ke liye object banana zaroori nahi.

class BankAccountC {

    // Private property: har account ka apna balance hoga.
    #balance;

    // Static property:
    // Ye sabhi accounts ke liye shared class-level counter hai.

    static calAccount = 0;

    constructor(intialBalance) {

        // Current object ka private balance set hoga.
        this.#balance = intialBalance;

        // Har naya object create hone par class counter increase hoga.
        BankAccountC.calAccount++;
    }

    // Current account ka balance print karega.
    get() {
        console.log(this.#balance);
    }

    // Account se amount withdraw karega.
    withdraw(amount) {

        if (amount > this.#balance) {

            console.log("Bete itna paisa nahi hai tere pass! ");

            return;
        }

        this.#balance = this.#balance - amount;
    }

    // Account mein amount deposit karega.
    deposit(amount) {

        if (amount <= 0) {

            console.log(
                "Bete mujhe pagal samjh rakha hai kya mujhe ata hai check karne balance tumhare account me utna balance nahi hai ",
            );

            return;
        }

        this.#balance = this.#balance + amount;
    }

    // ========================================================
    // 25. STATIC METHOD
    // ========================================================

    // Agar calculateTax() normal instance method hota,
    // toh use har account ke object se call kar sakte the.
    //
    // Lekin tax calculation ko class-level operation banana hai.
    // Isliye static keyword use kar rahe hain.

    static calculateTax() {

        console.log("Calculating text.....");
    }
}


// ============================================================
// 26. BANK ACCOUNT OBJECTS CREATE KARNA
// ============================================================

// Har new call ek alag BankAccountC object create karegi.
// Har baar constructor execute hoga.
// Har baar static calAccount counter 1 se increase hoga.

let acc3 = new BankAccountC(500);
let acc4 = new BankAccountC(500);
let acc5 = new BankAccountC(500);
let acc6 = new BankAccountC(500);
let acc7 = new BankAccountC(500);

// Total 5 objects create ho chuke hain.
// Isliye BankAccountC.calAccount ki value 5 hogi.


// ============================================================
// 27. INSTANCE METHODS CALL KARNA
// ============================================================

// acc3 object ka balance print hoga.
acc3.get(); // 500

// acc3 ke balance mein 2000 add honge.
// Balance = 2500

acc3.deposit(2000);

// acc3 se 1500 withdraw honge.
// Balance = 1000

acc3.withdraw(1500);

// Final balance check karna.
acc3.get(); // 1000


// ============================================================
// 28. STATIC METHOD KO OBJECT SE CALL KARNA
// ============================================================

// acc3.calculateTax();
//
// TypeError: acc3.calculateTax is not a function
//
// Reason:
// calculateTax() static method hai.
// Static method object ke instance par available nahi hota.
// Isliye acc3 ke through ise call nahi kar sakte.


// ============================================================
// 29. STATIC METHOD KO CLASS SE CALL KARNA
// ============================================================

// Static method ko class name se call karte hain.
// Yahan BankAccountC class ke through method call ho raha hai.

BankAccountC.calculateTax();

// Output:
// Calculating text.....


// ============================================================
// 30. STATIC PROPERTY KO CLASS SE ACCESS KARNA
// ============================================================

// calAccount static property hai.
// Isliye class name se access karenge.

// 5 objects create hue hain.
// Isliye output 5 hoga.

console.log(BankAccountC.calAccount); // 5


// ============================================================
// 31. COMPLETE CONCEPT SUMMARY
// ============================================================

// 1. Arrow Function:
//    Apna this nahi hota.
//    Surrounding lexical scope se this leta hai.

// 2. Normal Function:
//    this ka value function ko call karne ke tareeke par depend karta hai.

// 3. Constructor Function:
//    Normal function hota hai jise new ke saath
//    call karke objects create kar sakte hain.

// 4. new Keyword:
//    Naya object create karta hai.
//    Constructor ke this ko naye object se bind karta hai.
//    Prototype link set karta hai.
//    Zaroorat padne par naye object ko return karta hai.

// 5. Class:
//    Objects create karne ka structured syntax hai.
//    Class constructor ko new ke bina call nahi kar sakte.

// 6. Constructor:
//    Object create hone par initialize hota hai.

// 7. Instance Property:
//    Har object ki apni property hoti hai.

// 8. Instance Method:
//    Object ke through call kiya jata hai.

// 9. Private Property:
//    # ke saath declare hoti hai.
//    Class ke bahar directly access nahi kar sakte.

// 10. Static Property:
//     Class ki property hoti hai.
//     Class name se access karte hain.

// 11. Static Method:
//     Class ke through call karte hain.
//     Object ke through directly call nahi kar sakte.
