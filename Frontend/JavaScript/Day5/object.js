
// ============================================================
// JAVASCRIPT OBJECTS, CALLBACKS, DESTRUCTURING, SPREAD & REST
// Complete Hinglish Notes
// ============================================================


// ============================================================
// TOPIC 1: OBJECT KYA HOTA HAI?
// ============================================================

// Object ek data structure hai jo related information ko
// key-value pairs ke form mein store karta hai.
//
// Example:
// Product ke name, price aur quantity ko ek object mein store karna.
//
// Syntax:
// let variableName = {
//     key1: value1,
//     key2: value2
// };
//
// Key ko property name bhi kehte hain.
// Value kisi bhi valid JavaScript type ki ho sakti hai:
// string, number, boolean, array, object, function, etc.

let product = {
    name: "iPhone",
    price: 33,
    quantity: 5,
    available: true
};

console.log(product);


// ============================================================
// TOPIC 2: PROPERTY, VALUE AUR METHOD
// ============================================================

// Property:
// Object ke andar stored data ko property kehte hain.
//
// Example:
// name: "iPhone"
//
// name  = property key
// "iPhone" = property value
//
// Method:
// Object ke andar stored function ko method kehte hain.
//
// Syntax:
// let objectName = {
//     propertyName: value,
//
//     methodName: function () {
//         // code
//     }
// };
//
// Modern method syntax:
// let objectName = {
//     methodName() {
//         // code
//     }
// };

let productWithMethod = {
    name: "iPhone",
    price: 33,

    // Ye ek method hai.
    printName: function () {
        console.log("Product name:", this.name);
    },

    // Ye bhi ek method hai.
    // Ismein function keyword likhna zaroori nahi hai.
    printPrice() {
        console.log("Product price:", this.price);
    }
};

productWithMethod.printName();
productWithMethod.printPrice();


// ============================================================
// TOPIC 3: OBJECT PROPERTY ACCESS KARNA
// ============================================================

// Object ki property access karne ke do common methods hain:
//
// 1. Dot notation:
// objectName.propertyName
//
// 2. Bracket notation:
// objectName["propertyName"]
//
// Dot notation tab use karo jab property ka naam directly pata ho.
// Bracket notation tab useful hai jab property name kisi variable
// mein stored ho ya property name mein special characters hon.

let productAccess = {
    name: "iPhone",
    price: 33,
    quantity: 5
};

// Method 1: Dot notation

console.log(productAccess.name);
console.log(productAccess.price);

// Method 2: Bracket notation

console.log(productAccess["name"]);
console.log(productAccess["price"]);

// Variable ki value se property access karna.

let propertyName = "quantity";

console.log(productAccess[propertyName]); // 5

// Important:
// productAccess.propertyName ka matlab hai "propertyName" key.
// productAccess[propertyName] ka matlab hai variable ki value wali key.

console.log(productAccess.propertyName);   // undefined
console.log(productAccess[propertyName]); // 5


// ============================================================
// TOPIC 4: OBJECT PROPERTY ADD, UPDATE AUR DELETE
// ============================================================

// New property add karne ke liye:
// objectName.newProperty = value;
//
// Existing property update karne ke liye:
// objectName.existingProperty = newValue;
//
// Property delete karne ke liye:
// delete objectName.propertyName

let productUpdate = {
    name: "iPhone",
    price: 33
};

// New property add karna.

productUpdate.quantity = 5;

// Existing property update karna.

productUpdate.price = 40;

// Property delete karna.

delete productUpdate.quantity;

console.log(productUpdate);


// ============================================================
// TOPIC 5: THIS KEYWORD
// ============================================================

// `this` method ke andar us object ko refer karta hai
// jiske through method call hua hai.
//
// Syntax:
// objectName.methodName()
//
// Method ke andar:
// this.propertyName
//
// Example:
// productThis.printName()
//
// Is call mein `this` productThis object ko refer karega.

let productThis = {
    name: "iPhone",
    price: 33,
    discount: 10,

    printName() {
        console.log(this.name);
    },

    printDiscount() {
        console.log(this.discount);
    },

    printDetails() {
        console.log("Name:", this.name);
        console.log("Price:", this.price);
        console.log("Discount:", this.discount);
    }
};

productThis.printName();
productThis.printDiscount();
productThis.printDetails();

// Important:
// `this` object ki saari keys ko automatically access nahi karta.
// `this` current method-call context ko refer karta hai.
// Property access karne ke liye this.propertyName likhna hota hai.


// ============================================================
// TOPIC 6: OBJECT BUILT-IN METHODS
// ============================================================

// Object.keys(object)
// Object ki enumerable own property keys ka array return karta hai.

let productBuiltIn = {
    name: "iPhone",
    price: 33,
    quantity: 5
};

console.log(Object.keys(productBuiltIn));
// ["name", "price", "quantity"]


// Object.values(object)
// Object ki enumerable own property values ka array return karta hai.

console.log(Object.values(productBuiltIn));
// ["iPhone", 33, 5]


// Object.entries(object)
// Object ki properties ko [key, value] arrays ke form mein return karta hai.

console.log(Object.entries(productBuiltIn));
// [
//   ["name", "iPhone"],
//   ["price", 33],
//   ["quantity", 5]
// ]


// Object.hasOwn(object, key)
// Check karta hai ki property object ki apni property hai ya nahi.

console.log(Object.hasOwn(productBuiltIn, "name"));     // true
console.log(Object.hasOwn(productBuiltIn, "discount")); // false


// ============================================================
// TOPIC 7: FOR...IN LOOP
// ============================================================

// `for...in` object ki enumerable property keys par iterate karta hai.
//
// Syntax:
// for (let key in objectName) {
//     // code
// }
//
// Har iteration mein `key` ko ek property name milta hai.

let productLoop = {
    name: "iPhone",
    price: 33,
    quantity: 5
};

// Object ki keys print karna.

for (let key in productLoop) {
    console.log(key);
}

// Object ki values print karna.

for (let key in productLoop) {
    console.log(productLoop[key]);
}

// Key aur value dono print karna.

for (let key in productLoop) {
    console.log("Key:", key, "Value:", productLoop[key]);
}

// Important:
// Object directly for...of ke liye iterable nahi hota.
// Object ki entries par iterate karne ke liye
// Object.entries() ke saath for...of use kar sakte hain.

for (let [key, value] of Object.entries(productLoop)) {
    console.log("Key:", key, "Value:", value);
}


// ============================================================
// TOPIC 8: FOR...OF LOOP
// ============================================================

// `for...of` iterable values par iterate karta hai.
// Array, string, Map aur Set jaise iterables ke saath use hota hai.
//
// Syntax:
// for (let value of iterable) {
//     // code
// }

let productsArray = ["BANANA", 43, 5.6, "Hello"];

for (let value of productsArray) {
    console.log(value);
}

// Array ka index aur value dono chahiye to entries() use kar sakte hain.

for (let [index, value] of productsArray.entries()) {
    console.log("Index:", index, "Value:", value);
}


// ============================================================
// TOPIC 9: FOREACH() METHOD
// ============================================================

// forEach() array ke har element ke liye callback function call karta hai.
//
// Syntax:
// array.forEach(function (value, index, array) {
//     // code
// });
//
// value = current element
// index = current element ka index
// array = original array
//
// forEach() khud koi useful result array return nahi karta.
// Ye mainly har item par operation perform karne ke liye use hota hai.

let productsForEach = [
    "BANANA",
    4,
    5.6999,
    "Hello",
    "Ka hal ba ho bihari babu"
];

productsForEach.forEach(function (value, index) {
    console.log("Index:", index, "Value:", value);
});

// Arrow function ke saath bhi use kar sakte hain.

productsForEach.forEach((value, index) => {
    console.log(index, value);
});


// ============================================================
// TOPIC 10: CALLBACK FUNCTION KYA HOTA HAI?
// ============================================================

// Callback ek function hota hai jo doosre function ko
// argument ke roop mein pass kiya jata hai.
//
// Receiving function us callback ko call karta hai.
//
// Syntax:
// function receivingFunction(callback) {
//     callback();
// }
//
// receivingFunction(function () {
//     // callback code
// });
//
// Callback ka use:
// - Button click par code chalana
// - Array ke har item ko process karna
// - Timer ke baad code chalana
// - Data milne ke baad us data ko process karna


// ------------------------------------------------------------
// CALLBACK EXAMPLE 1: FUNCTION KO ARGUMENT KE ROOP MEIN PASS KARNA
// ------------------------------------------------------------

// Step 1: Ek normal function define karte hain.

function sayHello() {
    console.log("Hello Sakir");
}

// Step 2: Ek receiving function banate hain.
// Is function ka parameter callback hai.

function doWork(callback) {
    console.log("Work start hua");

    // Step 3: callback() se passed function execute hoga.
    callback();

    console.log("Work complete hua");
}

// Step 4: sayHello function ko doWork mein pass karte hain.
//
// Dhyan do:
// doWork(sayHello) mein sayHello function pass hua hai.
// doWork(sayHello()) mein sayHello pehle hi call ho jayega.

doWork(sayHello);


// ------------------------------------------------------------
// CALLBACK EXAMPLE 2: INLINE CALLBACK
// ------------------------------------------------------------

// Callback ko alag function ke roop mein define karna zaroori nahi.
// Function ko directly argument ke roop mein pass kar sakte hain.

function greetUser(callback) {
    console.log("User ko greet karne se pehle");

    callback();

    console.log("User ko greet karne ke baad");
}

greetUser(function () {
    console.log("Welcome to our website");
});


// ------------------------------------------------------------
// CALLBACK EXAMPLE 3: CALLBACK KE SAATH DATA PASS KARNA
// ------------------------------------------------------------

// Callback ko arguments bhi pass kar sakte hain.
//
// Syntax:
// callback(value);

function calculatePrice(price, callback) {
    let finalPrice = price + 100;

    // Callback ko finalPrice pass kar rahe hain.
    callback(finalPrice);
}

calculatePrice(500, function (price) {
    console.log("Final price:", price);
});


// ------------------------------------------------------------
// CALLBACK EXAMPLE 4: CALLBACK RETURN VALUE
// ------------------------------------------------------------

// Callback function value return bhi kar sakta hai.
// Receiving function us returned value ko use kar sakta hai.

function calculate(number, callback) {
    let result = callback(number);

    console.log("Result:", result);
}

calculate(5, function (value) {
    return value * value;
});


// ------------------------------------------------------------
// CALLBACK EXAMPLE 5: TUMHARA C() AUR D() WALA EXAMPLE
// ------------------------------------------------------------

// c() ek function accept karta hai.
// Us function ko `fun` parameter ke naam se receive karta hai.
// fun() call karne par passed function execute hota hai.

function c(fun) {
    console.log("c() start hua");

    // First callback call.
    fun();

    console.log("c() ke andar callback ke baad");

    // Second callback call.
    fun();

    console.log("c() complete hua");
}

// Anonymous nahi, named function d() callback ke roop mein pass hua.

c(function d() {
    console.log("Function d execute hua");
});

// Execution order:
// 1. c() start hua
// 2. d() execute hua
// 3. c() ke andar callback ke baad
// 4. d() execute hua
// 5. c() complete hua


// ------------------------------------------------------------
// CALLBACK EXAMPLE 6: CALLBACK KO CALL KARNA VS FUNCTION PRINT KARNA
// ------------------------------------------------------------

function showMessage() {
    console.log("Message show hua");
}

console.log(showMessage);
// Function ka reference print hoga.
// Function execute nahi hoga.

showMessage();
// Function execute hoga.


// ============================================================
// TOPIC 11: SYNCHRONOUS AUR ASYNCHRONOUS CALLBACK
// ============================================================

// Synchronous callback:
// Callback receiving function ke andar immediately execute hota hai.

function synchronousExample(callback) {
    console.log("First");

    callback();

    console.log("Third");
}

synchronousExample(function () {
    console.log("Second");
});

// Output:
// First
// Second
// Third


// Asynchronous callback:
// Callback baad mein execute ho sakta hai.
// setTimeout() ek example hai.

console.log("Start");

setTimeout(function () {
    console.log("Timer callback execute hua");
}, 1000);

console.log("End");

// Expected order:
// Start
// End
// Timer callback execute hua
//
// setTimeout() browser/JavaScript runtime ko callback schedule karne
// ke liye kehta hai. Callback roughly 1000 milliseconds ke baad
// execute hone ke liye eligible hota hai.


// ============================================================
// TOPIC 12: ARRAY DESTRUCTURING
// ============================================================

// Destructuring array ya object se values nikaal kar
// variables mein assign karne ka short syntax hai.
//
// Array destructuring mein values position ke according assign hoti hain.
//
// Syntax:
// let [variable1, variable2] = arrayName;

let productsDestructuring = [55, 44.4, 66, "Sakir"];

let [firstValue, secondValue, thirdValue] = productsDestructuring;

console.log(firstValue);  // 55
console.log(secondValue); // 44.4
console.log(thirdValue);  // 66

// Array destructuring mein value skip karna.

let [firstNumber, , thirdNumber] = productsDestructuring;

console.log(firstNumber); // 55
console.log(thirdNumber); // 66

// Default value dena.
// Agar array ki position par value undefined ho to default value use hoti hai.

let [firstItem, secondItem, thirdItem, fourthItem, fifthItem = "Default"] =
    productsDestructuring;

console.log(fifthItem); // Default


// ============================================================
// TOPIC 13: OBJECT DESTRUCTURING
// ============================================================

// Object destructuring mein property ke key name ke according
// values variables mein assign hoti hain.
//
// Syntax:
// let { propertyName } = objectName;
//
// Variable ka naam property key ke same hona chahiye,
// jab tak alias use nahi karte.

let productDestructuring = {
    name: "iPhone",
    price: 33,
    quantity: 5,
    discount: 30
};

let { name, price } = productDestructuring;

console.log(name);
console.log(price);

// Property ko different variable name dena.
//
// Syntax:
// let { propertyName: newVariableName } = objectName;

let { name: productName } = productDestructuring;

console.log(productName);

// Default value dena.

let { category = "Mobile" } = productDestructuring;

console.log(category); // Mobile

// Multiple properties destructure karna.

let {
    quantity: productQuantity,
    discount: productDiscount
} = productDestructuring;

console.log(productQuantity);
console.log(productDiscount);


// ============================================================
// TOPIC 14: OBJECT DESTRUCTURING WITH METHODS
// ============================================================

// Object ke method ko bhi destructure kar sakte hain.
// Lekin method ko alag variable mein nikaalne par `this` ka context
// change ho sakta hai.
//
// Is example mein method ko object ke through call karna safe hai.

let productWithDestructuredMethod = {
    name: "iPhone",
    price: 33,

    printName() {
        console.log(this.name);
    }
};

let { name: destructuredName } = productWithDestructuredMethod;

console.log(destructuredName);

// Method ko object ke through call karna.

productWithDestructuredMethod.printName();


// ============================================================
// TOPIC 15: SPREAD OPERATOR
// ============================================================

// Spread operator ka symbol: ...
//
// Spread ka meaning hai iterable ki values ko expand karna.
// Arrays ko merge karne aur objects ko copy/update karne mein use hota hai.
//
// Syntax:
// let newArray = [...oldArray];
// let newObject = {...oldObject};


// ------------------------------------------------------------
// SPREAD EXAMPLE 1: ARRAY KO EXPAND KARNA
// ------------------------------------------------------------

let numbersSpread = [22, 34, 55, 6767, 78, 8, 223, 333];

console.log(numbersSpread);

// Spread operator array elements ko individual values mein expand karta hai.

console.log(...numbersSpread);

// Math.min() aur Math.max() multiple arguments accept karte hain.
// Spread operator array elements ko arguments bana deta hai.

console.log(Math.min(...numbersSpread));
console.log(Math.max(...numbersSpread));


// ------------------------------------------------------------
// SPREAD EXAMPLE 2: ARRAYS MERGE KARNA
// ------------------------------------------------------------

let firstArray = [4422, 990, 344];
let secondArray = [1, 2, 3];

let mergedArray = [...firstArray, ...secondArray];

console.log(mergedArray);

// Spread operator se original arrays change nahi hote.


// ------------------------------------------------------------
// SPREAD EXAMPLE 3: ARRAY COPY KARNA
// ------------------------------------------------------------

let originalArray = [10, 20, 30];

let copiedArray = [...originalArray];

copiedArray.push(40);

console.log(originalArray); // [10, 20, 30]
console.log(copiedArray);   // [10, 20, 30, 40]

// Important:
// Spread se banne wali array copy shallow copy hoti hai.
// Nested objects/arrays ke andar ki references shared reh sakti hain.


// ------------------------------------------------------------
// SPREAD EXAMPLE 4: OBJECT COPY AUR UPDATE
// ------------------------------------------------------------

let originalProduct = {
    name: "iPhone",
    price: 33
};

let updatedProduct = {
    ...originalProduct,
    price: 40,
    quantity: 5
};

console.log(originalProduct);
console.log(updatedProduct);

// Same key dobara likhne par later value use hoti hai.
// Yahan price 40 ho jayega.


// ============================================================
// TOPIC 16: REST OPERATOR
// ============================================================

// Rest operator ka symbol bhi ...
//
// Rest ka meaning hai multiple values ko ek array ya object
// mein collect karna.
//
// Rest destructuring aur function parameters mein use hota hai.


// ------------------------------------------------------------
// REST EXAMPLE 1: ARRAY DESTRUCTURING
// ------------------------------------------------------------

let restArray = [1, 4, 3, 222, 3.5, "Sakir"];

// first aur second values alag variables mein jayengi.
// Baaki values `remainingValues` array mein collect hongi.

let [firstRestValue, secondRestValue, ...remainingValues] = restArray;

console.log(firstRestValue);
console.log(secondRestValue);
console.log(remainingValues);

// Rest element destructuring mein last mein hona chahiye.


// ------------------------------------------------------------
// REST EXAMPLE 2: FUNCTION PARAMETERS
// ------------------------------------------------------------

// Function mein rest parameter multiple arguments ko array mein collect karta hai.
//
// Syntax:
// function functionName(...parameterName) {
//     // parameterName ek array hoga
// }
//
// Rest parameter ko function parameters mein last mein hona chahiye.

function add(...numbers) {
    let total = 0;

    // numbers ek array hai.
    for (let number of numbers) {
        total += number;
    }

    return total;
}

console.log(add(2, 3, 4)); // 9

console.log(add(2, 3, 4, 5, 67, 7, 8, 9, 554, 34, 2323, 466));


// ============================================================
// TOPIC 17: SPREAD VS REST
// ============================================================

// Dono ka symbol same hai: ...
//
// Spread:
// Values ko expand karta hai.
//
// Rest:
// Multiple values ko collect karta hai.
//
// Spread example:
// let numbers = [1, 2, 3];
// console.log(...numbers);
//
// Rest example:
// function add(...numbers) {}
//
// Context se pata chalta hai ki ... spread hai ya rest.


// ============================================================
// TOPIC 18: PRACTICAL EXAMPLE - PRODUCT OBJECT
// ============================================================

// Is example mein object, method, this, destructuring,
// spread aur rest ko ek saath use kiya gaya hai.

let mobileProduct = {
    name: "iPhone",
    price: 80000,
    quantity: 2,
    discount: 10,

    getTotalPrice() {
        // this current object ko refer karta hai.
        return this.price * this.quantity;
    },

    getDiscountedPrice() {
        // Discount calculate karna.
        let total = this.getTotalPrice();

        return total - (total * this.discount / 100);
    }
};

// Object method call karna.

console.log(mobileProduct.getTotalPrice());
console.log(mobileProduct.getDiscountedPrice());

// Object destructuring.

let {
    name: mobileName,
    price: mobilePrice
} = mobileProduct;

console.log(mobileName);
console.log(mobilePrice);

// Spread se updated object banana.

let updatedMobileProduct = {
    ...mobileProduct,
    quantity: 3
};

console.log(updatedMobileProduct);

// Rest parameter se multiple product prices ka total.

function calculateTotal(...prices) {
    let total = 0;

    for (let price of prices) {
        total += price;
    }

    return total;
}

console.log(calculateTotal(100, 200, 300)); // 600


// ============================================================
// END OF JAVASCRIPT NOTES
// ============================================================
