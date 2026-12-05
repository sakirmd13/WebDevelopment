
// ============================================================
// JAVASCRIPT COMPLETE NOTES
// TOPIC: TYPE COERCION / TYPE CONVERSION
// ============================================================


// ============================================================
// 1. TYPE COERCION KYA HOTA HAI?
// ============================================================

// Type Coercion ka matlab hai:
// Ek data type ko doosre data type mein convert karna.
//
// Example:
// "5" = String
// 5   = Number
//
// JavaScript mein conversion ke do main tareeke hain:
//
// 1. Implicit Conversion  = JavaScript khud conversion karti hai.
// 2. Explicit Conversion = Developer khud conversion karta hai.


// ============================================================
// 2. IMPLICIT TYPE CONVERSION
// ============================================================

// Implicit ka matlab automatic.
// JavaScript operation ke according values convert karti hai.


// ------------------------------------------------------------
// A. ADDITION OPERATOR (+)
// ------------------------------------------------------------

// + operator ke do kaam hain:
// 1. Number addition
// 2. String concatenation

console.log(5 + 4);

// Output:
// 9
// Dono Number hain, isliye addition hua.

console.log("5" + 4);

// Output:
// "54"
// String + Number = String concatenation.

console.log(5 + "4");

// Output:
// "54"
// Number + String = String concatenation.

console.log("5" + "4");

// Output:
// "54"
// Dono String hain, isliye concatenate hue.


// ------------------------------------------------------------
// B. LEFT TO RIGHT EVALUATION
// ------------------------------------------------------------

console.log(1 + 2 + "3");

// Output:
// "33"

// Step 1: 1 + 2 = 3
// Step 2: 3 + "3" = "33"

console.log("1" + 2 + 3);

// Output:
// "123"

// Step 1: "1" + 2 = "12"
// Step 2: "12" + 3 = "123"

// Important:
// JavaScript expression ko operator precedence aur
// associativity ke rules ke according evaluate karti hai.
// Addition left-associative hota hai.


// ------------------------------------------------------------
// C. SUBTRACTION OPERATOR (-)
// ------------------------------------------------------------

// Subtraction mein JavaScript operands ko Number mein
// convert karne ki koshish karti hai.

console.log("5" - 2);

// Output:
// 3
// "5" String se Number 5 bana.

console.log("10" - "5");

// Output:
// 5

console.log(5 - 10);

// Output:
// -5

console.log("Hi" - 6);

// Output:
// NaN
// "Hi" valid Number nahi ban sakta.


// ------------------------------------------------------------
// D. MULTIPLICATION OPERATOR (*)
// ------------------------------------------------------------

console.log("5" * 2);

// Output:
// 10

console.log("10" * "2");

// Output:
// 20

console.log("Hello" * 2);

// Output:
// NaN


// ------------------------------------------------------------
// E. DIVISION OPERATOR (/)
// ------------------------------------------------------------

console.log("10" / 2);

// Output:
// 5

console.log("20" / "4");

// Output:
// 5

console.log("Hello" / 2);

// Output:
// NaN

console.log(10 / "0");

// Output:
// Infinity


// ------------------------------------------------------------
// F. REMAINDER OPERATOR (%)
// ------------------------------------------------------------

console.log("10" % 3);

// Output:
// 1

console.log("Hello" % 2);

// Output:
// NaN

// % operator bhi numeric conversion karta hai.


// ------------------------------------------------------------
// G. BOOLEAN TO NUMBER
// ------------------------------------------------------------

// true  = 1
// false = 0

console.log(true + 1);

// Output:
// 2

console.log(false + 1);

// Output:
// 1

console.log(true - true);

// Output:
// 0

console.log(false + false);

// Output:
// 0

console.log(true * 5);

// Output:
// 5


// ------------------------------------------------------------
// H. NULL AND UNDEFINED IN NUMERIC OPERATIONS
// ------------------------------------------------------------

console.log(null + 1);

// Output:
// 1
// Numeric conversion mein null = 0.

console.log(undefined + 1);

// Output:
// NaN
// undefined ko Number mein convert karne par NaN milta hai.

console.log(null * 5);

// Output:
// 0

console.log(undefined * 5);

// Output:
// NaN


// ============================================================
// 3. ARRAY AND OBJECT COERCION
// ============================================================

// Array aur Object jab primitive value mein convert hote hain,
// to unke conversion methods ka role hota hai.

console.log([] + []);

// Output:
// ""
// Empty array ka string representation empty string hai.

console.log([] + [1, 2]);

// Output:
// "1,2"
// Array string mein convert hua.

console.log([1, 2] + [3, 4]);

// Output:
// "1,23,4"

console.log([] + {});

// Output:
// "[object Object]"

console.log([1, 2] + {});

// Output:
// "1,2[object Object]"

// Explanation:
// [] -> ""
// {} -> "[object Object]"
// + -> String concatenation.


// ============================================================
// 4. NAN (NOT A NUMBER)
// ============================================================

// NaN ka full form Not-a-Number hai.
// Jab invalid numeric conversion hoti hai,
// tab NaN aa sakta hai.

let invalidResult = "Hi" - 1;

console.log(invalidResult);

// Output:
// NaN

console.log(typeof invalidResult);

// Output:
// "number"

// Important:
// NaN ka typeof bhi number hota hai.


// ------------------------------------------------------------
// NAN KO CHECK KAISE KARTE HAIN?
// ------------------------------------------------------------

console.log(NaN === NaN);

// Output:
// false

// NaN kisi bhi value ke equal nahi hota,
// khud ke bhi nahi.

console.log(invalidResult === NaN);

// Output:
// false

// Wrong way:
// value === NaN

// Correct way:

console.log(Number.isNaN(invalidResult));

// Output:
// true

console.log(Number.isNaN(100));

// Output:
// false

// Number.isNaN() check karta hai ki actual value NaN hai ya nahi.


// ------------------------------------------------------------
// GLOBAL isNaN() VS Number.isNaN()
// ------------------------------------------------------------

console.log(isNaN("Hello"));

// Output:
// true
// Global isNaN pehle value ko Number mein convert karta hai.

console.log(isNaN("123"));

// Output:
// false
// "123" -> 123

console.log(Number.isNaN("Hello"));

// Output:
// false
// Number.isNaN string ko convert nahi karta.

console.log(Number.isNaN(NaN));

// Output:
// true

// Recommendation:
// NaN check karne ke liye Number.isNaN() prefer karo.


// ============================================================
// 5. EXPLICIT TYPE CONVERSION
// ============================================================

// Explicit ka matlab manually conversion karna.
// Developer khud conversion method use karta hai.


// ------------------------------------------------------------
// A. NUMBER()
// ------------------------------------------------------------

console.log(Number("5"));

// Output:
// 5

console.log(Number("100"));

// Output:
// 100

console.log(Number("54647"));

// Output:
// 54647

console.log(Number("54647h"));

// Output:
// NaN

console.log(Number(true));

// Output:
// 1

console.log(Number(false));

// Output:
// 0

console.log(Number(null));

// Output:
// 0

console.log(Number(undefined));

// Output:
// NaN

console.log(Number(""));

// Output:
// 0

console.log(Number(" "));

// Output:
// 0

console.log(Number("10.5"));

// Output:
// 10.5

console.log(Number("0x10"));

// Output:
// 16
// Hexadecimal string ko Number convert kar sakta hai.


// ------------------------------------------------------------
// B. STRING()
// ------------------------------------------------------------

console.log(String(100));

// Output:
// "100"

console.log(String(true));

// Output:
// "true"

console.log(String(false));

// Output:
// "false"

console.log(String(null));

// Output:
// "null"

console.log(String(undefined));

// Output:
// "undefined"

console.log(String(NaN));

// Output:
// "NaN"

console.log(String([1, 2, 3]));

// Output:
// "1,2,3"

console.log(String({}));

// Output:
// "[object Object]"


// ------------------------------------------------------------
// C. BOOLEAN()
// ------------------------------------------------------------

console.log(Boolean(1));

// Output:
// true

console.log(Boolean(0));

// Output:
// false

console.log(Boolean("Sakir"));

// Output:
// true

console.log(Boolean(""));

// Output:
// false

console.log(Boolean(null));

// Output:
// false

console.log(Boolean(undefined));

// Output:
// false

console.log(Boolean(NaN));

// Output:
// false

console.log(Boolean([]));

// Output:
// true

console.log(Boolean({}));

// Output:
// true


// ============================================================
// 6. PARSEINT()
// ============================================================

// parseInt() string ke starting integer portion ko parse karta hai.

console.log(parseInt("100"));

// Output:
// 100

console.log(parseInt("100.50"));

// Output:
// 100

console.log(parseInt("54647h"));

// Output:
// 54647

console.log(parseInt("25px"));

// Output:
// 25

console.log(parseInt("Hello25"));

// Output:
// NaN

console.log(parseInt("10.99"));

// Output:
// 10

// parseInt() decimal portion ko include nahi karta.


// ============================================================
// 7. PARSEFLOAT()
// ============================================================

// parseFloat() starting valid decimal number ko parse karta hai.

console.log(parseFloat("10.50"));

// Output:
// 10.5

console.log(parseFloat("25.75px"));

// Output:
// 25.75

console.log(parseFloat("54647h"));

// Output:
// 54647

console.log(parseFloat("Hello25.5"));

// Output:
// NaN

console.log(parseFloat("10.99"));

// Output:
// 10.99


// ============================================================
// 8. NUMBER VS PARSEINT VS PARSEFLOAT
// ============================================================

console.log(Number("25px"));
// NaN

console.log(parseInt("25px"));
// 25

console.log(parseFloat("25.75px"));
// 25.75

// Number():
// Puri string ko valid number hona chahiye.
//
// parseInt():
// Starting integer portion parse karta hai.
//
// parseFloat():
// Starting decimal number parse karta hai.


// ============================================================
// 9. UNARY PLUS (+)
// ============================================================

// Unary plus kisi value ko Number mein convert kar sakta hai.

console.log(+"5");

// Output:
// 5

console.log(+"100");

// Output:
// 100

console.log(+"Hello");

// Output:
// NaN

console.log(+true);

// Output:
// 1

console.log(+false);

// Output:
// 0

// Unary plus aur Number() kai common cases mein
// same numeric conversion karte hain.


// ============================================================
// 10. DOUBLE NOT (!!)
// ============================================================

// !! kisi bhi value ko Boolean mein convert karne ka short way hai.

console.log(!!"Sakir");

// Output:
// true

console.log(!!"");

// Output:
// false

console.log(!!0);

// Output:
// false

console.log(!!1);

// Output:
// true

console.log(!![]);

// Output:
// true

console.log(!!{});

// Output:
// true

// !!value ka matlab:
// Pehla ! value ko Boolean mein convert karke ulta karta hai.
// Doosra ! result ko dobara ulta karta hai.
// Final result original truthiness batata hai.


// ============================================================
// 11. TRUTHY AND FALSY VALUES
// ============================================================

// Falsy values ki Boolean conversion false hoti hai.
//
// JavaScript mein 8 falsy values hain:
//
// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN

console.log(Boolean(false));
// false

console.log(Boolean(0));
// false

console.log(Boolean(-0));
// false

console.log(Boolean(0n));
// false

console.log(Boolean(""));
// false

console.log(Boolean(null));
// false

console.log(Boolean(undefined));
// false

console.log(Boolean(NaN));
// false


// ------------------------------------------------------------
// TRUTHY VALUES
// ------------------------------------------------------------

// Falsy values ke alawa normal JavaScript values truthy hoti hain.

console.log(Boolean("Sakir"));
// true

console.log(Boolean("Hello"));
// true

console.log(Boolean(" "));
// true

console.log(Boolean("0"));
// true

console.log(Boolean("false"));
// true

console.log(Boolean(100));
// true

console.log(Boolean(-1));
// true

console.log(Boolean([]));
// true

console.log(Boolean({}));
// true

console.log(Boolean(function () {}));
// true


// ============================================================
// 12. EMPTY STRING VS SPACE VS ZERO STRING
// ============================================================

console.log(Boolean(""));
// false

console.log(Boolean(" "));
// true

console.log(Boolean("0"));
// true

console.log(Boolean(0));
// false

console.log(Boolean("false"));
// true

console.log(Boolean(false));
// false

// Important:
// Empty string falsy hai.
// Space wali string truthy hai.
// "0" String truthy hai.
// 0 Number falsy hai.


// ============================================================
// 13. IMPLICIT BOOLEAN CONVERSION IN CONDITIONS
// ============================================================

let userName = "Sakir";

if (userName) {

    console.log("Username available");

} else {

    console.log("Username missing");

}

// Output:
// Username available

// if condition automatically Boolean conversion karti hai.

let userAge = 0;

if (userAge) {

    console.log("Age available");

} else {

    console.log("Age missing");

}

// Output:
// Age missing

// Warning:
// Agar 0 ek valid value hai,
// to direct if(userAge) check galat ho sakta hai.
// Requirement ke according explicit condition lagao.

if (userAge !== null && userAge !== undefined) {

    console.log("Age is provided");

}

// Output:
// Age is provided


// ============================================================
// 14. LOGICAL OR (||) AND TYPE COERCION
// ============================================================

// || hamesha Boolean return nahi karta.
// Ye original operands mein se ek operand return karta hai.
//
// Left truthy hai:
// Left operand return hota hai.
//
// Left falsy hai:
// Right operand evaluate hota hai aur return hota hai.

console.log("Sakir" || "Guest");

// Output:
// Sakir

console.log("" || "Guest");

// Output:
// Guest

console.log(0 || 100);

// Output:
// 100

console.log(false || "Hello");

// Output:
// Hello


// ============================================================
// 15. LOGICAL AND (&&)
// ============================================================

// && left operand falsy hone par wahi return karta hai.
// Agar left truthy hai, to right operand evaluate karke return karta hai.

console.log("Sakir" && "Developer");

// Output:
// Developer

console.log(0 && "Developer");

// Output:
// 0

console.log(true && 100);

// Output:
// 100


// ============================================================
// 16. NULLISH COALESCING (??)
// ============================================================

// ?? sirf null aur undefined par fallback deta hai.

console.log(null ?? "Guest");

// Output:
// Guest

console.log(undefined ?? "Guest");

// Output:
// Guest

console.log(0 ?? 100);

// Output:
// 0

console.log("" ?? "Guest");

// Output:
// ""

// Difference:
// || falsy values par fallback deta hai.
// ?? sirf null aur undefined par fallback deta hai.


// ============================================================
// 17. STRING CONCATENATION VS NUMERIC ADDITION
// ============================================================

let firstNumber = 10;
let secondNumber = "20";

console.log(firstNumber + secondNumber);

// Output:
// "1020"

console.log(Number(firstNumber) + Number(secondNumber));

// Output:
// 30

// Real project example:
// User input HTML input field se aata hai.
// Input ki value generally String hoti hai.
//
// Isliye calculation se pehle Number() use karna useful hai.

let productPrice = "500";
let deliveryCharge = "50";

let totalPrice =
    Number(productPrice) + Number(deliveryCharge);

console.log(totalPrice);

// Output:
// 550


// ============================================================
// 18. WRONG VS CORRECT CODE
// ============================================================

// WRONG:

let wrongPrice = "100";
let wrongQuantity = "2";

console.log(wrongPrice + wrongQuantity);

// Output:
// "1002"

// Ye addition nahi, string concatenation hai.


// CORRECT:

let correctPrice = "100";
let correctQuantity = "2";

let correctTotal =
    Number(correctPrice) * Number(correctQuantity);

console.log(correctTotal);

// Output:
// 200


// ============================================================
// 19. TYPE COERCION WITH COMPARISON
// ============================================================

// == loose equality hai.
// Ye kuch cases mein type conversion karta hai.

console.log(5 == "5");

// Output:
// true

// "5" ko Number 5 mein convert kiya gaya.


// === strict equality hai.
// Ye type conversion nahi karta.

console.log(5 === "5");

// Output:
// false

// Number aur String ka type alag hai.

console.log(5 === 5);

// Output:
// true

// Recommendation:
// Generally === use karo.
// == tabhi use karo jab uske coercion rules intentionally chahiye.


// ============================================================
// 20. COMPARISON WITH BOOLEAN
// ============================================================

console.log(true == 1);

// Output:
// true

console.log(true === 1);

// Output:
// false

console.log(false == 0);

// Output:
// true

console.log(false === 0);

// Output:
// false


// ============================================================
// 21. COMPARISON WITH NULL AND UNDEFINED
// ============================================================

console.log(null == undefined);

// Output:
// true

console.log(null === undefined);

// Output:
// false

console.log(null == 0);

// Output:
// false

console.log(null === 0);

// Output:
// false

console.log(undefined == 0);

// Output:
// false

console.log(undefined === 0);

// Output:
// false

// null aur undefined ka loose equality rule special hai.
// Dono aapas mein == true hote hain,
// lekin 0 ke equal nahi hote.


// ============================================================
// 22. RELATIONAL OPERATORS
// ============================================================

// <, >, <=, >=
// String comparison aur numeric comparison ke rules alag hain.

console.log("10" > 5);

// Output:
// true
// Numeric comparison.

console.log("10" > "5");

// Output:
// false
// Dono String hain, isliye lexicographical comparison.
// Character "1" character "5" se pehle aata hai.

console.log(10 > 5);

// Output:
// true


// ============================================================
// 23. STRING() VS TEMPLATE LITERAL
// ============================================================

let myAge = 24;

console.log("My age is " + myAge);

// Output:
// My age is 24

console.log(`My age is ${myAge}`);

// Output:
// My age is 24

// Template literal mein expression automatically string
// ke context mein convert hota hai.


// ============================================================
// 24. OBJECT TO PRIMITIVE CONVERSION
// ============================================================

// JavaScript objects ko primitive value mein convert karne ke liye
// internal conversion process use karti hai.
//
// Important internal operations:
// 1. ToPrimitive
// 2. ToString
// 3. ToNumber
// 4. ToBoolean
//
// Ye JavaScript specification ke abstract operations hain.
// Ye normal JavaScript functions nahi hain.


// Example: Object with valueOf()

let conversionObject1 = {

    value: 10,

    valueOf: function () {

        return this.value;

    }

};

console.log(conversionObject1 + 5);

// Output:
// 15

// valueOf() ne primitive Number 10 return kiya.
// Phir 10 + 5 = 15.


// Example: Object with toString()

let conversionObject2 = {

    toString: function () {

        return "Hello";

    }

};

console.log(String(conversionObject2));

// Output:
// Hello


// ============================================================
// 25. CUSTOM SYMBOL.TO PRIMITIVE
// ============================================================

// Symbol.toPrimitive ek special method hai.
// Isse object ka primitive conversion customize kar sakte hain.

let conversionObject3 = {

    value: 100,

    [Symbol.toPrimitive]: function (hint) {

        console.log("Hint:", hint);

        if (hint === "number") {
            return this.value;
        }

        if (hint === "string") {
            return "Sakir";
        }

        return "Default Value";

    }

};

console.log(Number(conversionObject3));

// Hint: number
// 100

console.log(String(conversionObject3));

// Hint: string
// Sakir

console.log(conversionObject3 + 5);

// Hint: default
// Default Value5

// Hint batata hai ki JavaScript kis type ka primitive
// conversion expect kar rahi hai.


// ============================================================
// 26. SYMBOL CONVERSION
// ============================================================

// Symbol ek primitive data type hai.
// Symbol ko Number mein directly convert nahi kar sakte.

let mySymbol = Symbol("id");

// console.log(Number(mySymbol));
// TypeError

// Symbol ko String mein explicitly convert kar sakte hain.

console.log(String(mySymbol));

// Output:
// Symbol(id)

// String concatenation mein Symbol ko directly use karne par
// TypeError aa sakta hai.

// console.log("ID: " + mySymbol);
// TypeError

// Safe:
// console.log("ID: " + String(mySymbol));


// ============================================================
// 27. BIGINT CONVERSION
// ============================================================

// BigInt bade integer numbers ko represent karta hai.

let bigNumber = BigInt("12345678901234567890");

console.log(bigNumber);

// Output:
// 12345678901234567890n

console.log(typeof bigNumber);

// Output:
// bigint

// BigInt aur Number ko directly arithmetic mein mix nahi kar sakte.

// console.log(10n + 5);
// TypeError

// Correct:

console.log(10n + BigInt(5));

// Output:
// 15n

// BigInt ko String mein convert kar sakte hain.

console.log(String(100n));

// Output:
// "100"


// ============================================================
// 28. COMMON MISTAKES
// ============================================================

// Mistake 1:
// NaN ko === se check karna.

// WRONG:
// value === NaN

// CORRECT:
// Number.isNaN(value)


// Mistake 2:
// Empty array ko falsy samajhna.

console.log(Boolean([]));

// Output:
// true


// Mistake 3:
// Empty object ko falsy samajhna.

console.log(Boolean({}));

// Output:
// true


// Mistake 4:
// "0" ko falsy samajhna.

console.log(Boolean("0"));

// Output:
// true


// Mistake 5:
// Number() aur parseInt() ko same samajhna.

console.log(Number("20px"));

// Output:
// NaN

console.log(parseInt("20px"));

// Output:
// 20


// Mistake 6:
// User input ko bina conversion calculate karna.

let input1 = "10";
let input2 = "20";

console.log(input1 + input2);

// Output:
// "1020"

// Correct:

console.log(Number(input1) + Number(input2));

// Output:
// 30


// ============================================================
// 29. IMPORTANT REVISION TABLE
// ============================================================

// AUTOMATIC CONVERSION:
//
// "5" + 2   -> "52"
// "5" - 2   -> 3
// "5" * 2   -> 10
// "10" / 2  -> 5
// true + 1  -> 2
// false + 1 -> 1
// "Hi" - 1  -> NaN
// [] + []   -> ""
// [] + {}   -> "[object Object]"


// MANUAL CONVERSION:
//
// Number("5")       -> 5
// Number("Hello")   -> NaN
// String(100)       -> "100"
// Boolean(0)        -> false
// Boolean("Sakir")  -> true
// parseInt("10.5")  -> 10
// parseFloat("10.5")-> 10.5
// +"5"              -> 5
// !!"Sakir"         -> true


// FALSY VALUES:
//
// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN


// TRUTHY EXAMPLES:
//
// "Sakir"
// "0"
// "false"
// " "
// 1
// -1
// []
// {}
// function () {}


// ============================================================
// 30. FINAL GOLDEN RULES
// ============================================================

// 1. Implicit conversion = JavaScript automatically convert karti hai.
//
// 2. Explicit conversion = Developer manually convert karta hai.
//
// 3. + operator String concatenation bhi kar sakta hai.
//
// 4. -, *, /, % numeric conversion karte hain.
//
// 5. true = 1 aur false = 0 (numeric conversion mein).
//
// 6. Invalid numeric conversion se NaN aa sakta hai.
//
// 7. NaN === NaN false hota hai.
//
// 8. NaN check karne ke liye Number.isNaN() use karo.
//
// 9. Empty array [] truthy hai.
//
// 10. Empty object {} truthy hai.
//
// 11. Empty string "" falsy hai.
//
// 12. "0" String truthy hai, lekin 0 Number falsy hai.
//
// 13. == type coercion kar sakta hai.
//
// 14. === type conversion nahi karta.
//
// 15. User input calculations se pehle Number() se convert karo.
//
// ============================================================
// END OF TYPE COERCION NOTES
// ============================================================
