
// ============================================================
// 1. PROMISE KYA HOTA HAI?
// ============================================================

// Promise ka simple matlab hota hai: "Main tumhe future mein result dunga."

// Real-life example:
// 1. Sakir ne 11 December ko Basit ko Rs. 500 diye.
// 2. Basit ne kaha ki main tumhe 30 December ko paise wapas kar dunga.
// 3. Abhi 30 December nahi aaya hai, isliye promise pending hai.
// 4. 30 December ko Basit paise wapas kar deta hai, toh promise fulfilled hai.
// 5. Agar Basit paise wapas nahi kar pata aur promise fail ho jata hai,
//    toh hum example mein use rejected samajh sakte hain.

// IMPORTANT:
// Promise JavaScript mein ek object hota hai.
// Ye future mein hone wale asynchronous operation ka result represent karta hai.
// Result abhi available na ho, tab bhi hum uske liye code likh sakte hain.

// Promise ko JavaScript ES6 mein introduce kiya gaya tha.
// ES6 ka full form ECMAScript 2015 hai.
// ES6 ko ECMAScript 6 bhi kaha jata hai.

// ECMAScript JavaScript language ka standard hai.
// JavaScript us standard ko implement karne wali programming language hai.

// ES6 se pehle bhi asynchronous kaam hote the.
// Lekin unhe handle karne ke liye callbacks ka use hota tha.
// Bahut saare nested callbacks hone par Callback Hell ki problem aa sakti thi.
// Promise ne asynchronous code ko manage karna zyada easy banaya.

// Promise ko JavaScript language ke standard mein ECMAScript 2015,
// yani ES6 ke through introduce kiya gaya tha.
// Iska development kisi ek individual ne akela nahi kiya tha;
// ECMAScript standard ko TC39 committee develop karti hai.


// ============================================================
// 2. PROMISE KE 3 STATES
// ============================================================

// Promise ki 3 states hoti hain:

// 1. PENDING:
//    Promise abhi complete nahi hua hai.
//    Result ka wait ho raha hai.

// 2. FULFILLED:
//    Promise successfully complete ho gaya.
//    Iska result mil gaya.

// 3. REJECTED:
//    Promise fail ho gaya.
//    Isme failure ka reason milta hai.

// Settled ka matlab:
// Promise ya toh fulfilled ho chuka hai ya rejected ho chuka hai.
// Dono mein se koi ek state milne ke baad Promise settled kehlata hai.

// IMPORTANT:
// Pending se Promise fulfilled ya rejected ho sakta hai.
// Ek baar settled hone ke baad Promise dobara state change nahi karta.

// Pending -> Fulfilled
// Pending -> Rejected

// Fulfilled -> Rejected     (Possible nahi)
// Rejected  -> Fulfilled    (Possible nahi)

// Tumhare example mein:
// 11 December ko Rs. 500 diye.
// 30 December tak paise wapas nahi mile.
// Toh 30 December se pehle promise pending hi hai.
// Agar 30 December ko paise mil gaye, toh fulfilled.
// Agar promise fail ho gaya, toh rejected.


// ============================================================
// 3. PROMISE OBJECT KAISE CREATE HOTA HAI?
// ============================================================

// Example 1:

// const p = new Promise(function(){});

// Is line mein kya ho raha hai?

// 1. new Promise() se ek naya Promise object create ho raha hai.
// 2. Promise constructor ek executor function leta hai.
// 3. Executor function yahan diya gaya hai: function(){}
// 4. Lekin humne resolve ya reject call nahi kiya.
// 5. Isliye Promise pending state mein hi rahega.

// IMPORTANT:
// Promise constructor ke andar executor function dena zaroori hai.
// Lekin executor ke parameters ka naam tum apni marzi se rakh sakte ho.

// Example:
// function(resolve, reject){}
// function(a, b){}

// Dono mein pehla parameter resolve aur doosra reject ka kaam karega,
// kyunki JavaScript arguments position ke according pass karti hai.


// ============================================================
// 4. PROMISE EXECUTOR FUNCTION KYA HOTA HAI?
// ============================================================

// const p = new Promise(function(resolve, reject){

//     console.log(resolve, reject);

//     return 1;
// });

// console.log(p);
// console.log(typeof p);

// Is example mein step by step kya ho raha hai?

// STEP 1:
// new Promise() execute hota hai.

// STEP 2:
// Promise constructor ke andar diya gaya executor function
// turant synchronously execute hota hai.

// STEP 3:
// JavaScript khud executor function ko do functions provide karti hai:
// resolve aur reject.

// STEP 4:
// console.log(resolve, reject) dono functions ko print karta hai.
// Output mein dono Function dikh sakte hain.

// STEP 5:
// return 1 execute hota hai.

// IMPORTANT:
// Executor function se return 1 karne ka matlab ye nahi hai
// ki Promise fulfilled ho gaya.
// Executor ka return value Promise state ko settle nahi karta.

// Promise ko settle karne ke liye resolve() ya reject() call karna hota hai.

// STEP 6:
// console.log(p) Promise object print karta hai.
// Kyunki resolve ya reject call nahi hua, Promise pending hai.

// STEP 7:
// typeof p ka output "object" aata hai.

// Expected output ka idea:
// [Function: ...] [Function: ...]
// Promise { <pending> }
// object

// NOTE:
// Function ka exact display browser ya Node.js ke hisaab se alag ho sakta hai.


// ============================================================
// 5. RESOLVE() KAISE KAAM KARTA HAI?
// ============================================================

// const p = new Promise(function(resolve, reject){

//     resolve("hi");

// });

// console.log(p);

// Is example mein:

// STEP 1:
// Promise object create hota hai.

// STEP 2:
// Executor function turant execute hota hai.

// STEP 3:
// resolve("hi") call hota hai.

// STEP 4:
// Promise fulfilled state mein chala jata hai.
// "hi" Promise ka fulfillment value ban jata hai.

// STEP 5:
// console.log(p) Promise ka status aur result dikhata hai.

// Expected output ka idea:
// Promise { 'hi' }

// IMPORTANT:
// resolve() call karne ke baad Promise fulfilled ho jata hai,
// agar Promise pehle settle nahi hua hai.


// ============================================================
// 6. REJECT() KAISE KAAM KARTA HAI?
// ============================================================

// const p = new Promise(function(resolve, reject){

//     reject("nahi dunga");

// });

// console.log(p);

// Is example mein:

// STEP 1:
// Promise object create hota hai.

// STEP 2:
// Executor function turant execute hota hai.

// STEP 3:
// reject("nahi dunga") call hota hai.

// STEP 4:
// Promise rejected state mein chala jata hai.

// STEP 5:
// "nahi dunga" rejection reason ban jata hai.

// Expected output ka idea:
// Promise { <rejected> 'nahi dunga' }

// IMPORTANT:
// Rejected Promise ka matlab ye nahi hai ki JavaScript ka code
// automatically ruk gaya.
// Rejection ko handle karne ke liye .catch() ya .then() ka
// rejection handler use kiya ja sakta hai.


// ============================================================
// 7. FUNCTION KE DIFFERENT TYPES
// ============================================================

// 1. Arrow Function:
// () => {}

// Example:
// const fun = () => {
//     console.log("Arrow function");
// };

// 2. Anonymous Function:
// function() {}

// Is function ka apna naam nahi hota.
// Isse kisi variable mein assign kar sakte hain ya callback ke roop mein de sakte hain.

// Example:
// const fun = function() {
//     console.log("Anonymous function");
// };

// 3. Named Function:
// function fun() {}

// Is function ka naam fun hai.

// Example:
// function fun() {
//     console.log("Named function");
// }

// 4. Promise Executor Function:
// function(resolve, reject) {}

// Ye bhi ek normal function hi hai.
// Isse Promise constructor ke andar pass kiya jata hai.

// Example:
// const p = new Promise(function(resolve, reject) {
//     resolve("Success");
// });

// IMPORTANT:
// Executor function resolve aur reject ko return nahi karta.
// JavaScript in dono functions ko executor ke parameters mein deti hai.
// resolve() aur reject() ko call karke Promise settle kiya jata hai.


// ============================================================
// 8. EXPECTED ABC THA, LEKIN OUTPUT ABC KYU AAYA?
// ============================================================

// console.log("a");

// const p = new Promise(function (resolve, reject) {
//     console.log("b");
// });

// console.log("c");

// Is example ko dhyan se samjho.

// STEP 1:
// console.log("a") execute hota hai.
// Output: a

// STEP 2:
// new Promise() execute hota hai.
// Promise constructor executor function ko turant call karta hai.

// STEP 3:
// Executor function ke andar console.log("b") execute hota hai.
// Output: b

// STEP 4:
// Executor function complete ho jata hai.
// Lekin humne resolve() ya reject() call nahi kiya.
// Isliye Promise pending state mein rahega.

// STEP 5:
// Ab JavaScript next line par jati hai.
// console.log("c") execute hota hai.
// Output: c

// FINAL OUTPUT:
// a
// b
// c

// Tumhe shayad a, c, b expect ho raha tha.
// Lekin yahan b asynchronous nahi hai.

// IMPORTANT CONCEPT:
// Promise ke andar diya gaya executor function synchronous hota hai.
// Iska matlab hai ki Promise create hote hi executor function execute hota hai.
// Isliye uske andar ka console.log("b") turant chalta hai.

// Galti kahan ho sakti hai?
// Promise object ko dekhkar ye mat samajhna ki uske andar ka har code
// asynchronous ho gaya hai.
// Executor synchronous hota hai.
// .then(), .catch() aur .finally() ke handlers asynchronous hote hain.


// ============================================================
// 9. PROMISE KO CONSUME KAISE KARTE HAIN?
// ============================================================

// Promise create karna aur Promise consume karna alag cheezein hain.

// Promise create karna:
// const p = new Promise(function(resolve, reject) {
//     resolve("Success");
// });

// Promise consume karna:
// p.then(function(value) {
//     console.log(value);
// });

// Promise consume karne ka matlab hai:
// Promise ke result ko receive karna aur uske according kaam karna.

// Promise ko consume karne ke liye commonly 3 methods use hote hain:

// 1. .then()
// 2. .catch()
// 3. .finally()

// IMPORTANT:
// In methods ko Promise object par call kiya jata hai.
// Ye methods Promise ke result ko handle karne ke liye hain.

// Inke callback handlers asynchronous hote hain.
// Ye callbacks Microtask Queue mein schedule hote hain,
// jab unki corresponding Promise state available hoti hai.

// Teeno methods ek naya Promise return karte hain.
// Isliye inki chaining bhi kar sakte hain.

// Note:
// Method call khud aur uske andar diya gaya callback alag cheezein hain.
// Callback ka execution asynchronous hota hai.


// ============================================================
// 10. RESOLVE AUR REJECT EK SAATH CALL KARNE PAR KYA HOGA?
// ============================================================

// const p = new Promise(function (resolve, reject) {

//     reject("nahi dunga");

//     resolve("resolve ho gaya");

// });

// console.log(p);

// STEP 1:
// Promise create hota hai.

// STEP 2:
// Executor function turant execute hota hai.

// STEP 3:
// reject("nahi dunga") call hota hai.
// Promise rejected state mein settle ho jata hai.

// STEP 4:
// Ab resolve("resolve ho gaya") call hota hai.

// Lekin Promise pehle hi settle ho chuka hai.
// Isliye doosra resolve call Promise ki state ko change nahi karega.

// FINAL RESULT:
// Promise rejected hi rahega.
// Rejection reason: "nahi dunga"

// IMPORTANT RULE:
// Promise mein jo resolve() ya reject() sabse pehle call hota hai,
// wahi Promise ki final state decide karta hai.

// Is concept ko First Settlement Wins kaha jata hai.

// Common mistake:
// Ye mat samajhna ki resolve() hamesha reject() ko overwrite kar dega.
// Aisa nahi hota.

// Ek baar Promise settle ho gaya, toh baad ke resolve/reject calls
// uski state ko change nahi kar sakte.


// ============================================================
// 11. .then() METHOD KYA HOTA HAI?
// ============================================================

// .then() ka use Promise ke successful result ko handle karne ke liye hota hai.
// Isme hum fulfillment handler de sakte hain.

// Example:

// const p = new Promise(function(resolve, reject) {
//     resolve("Pizza mil gaya");
// });

// p.then(function onFulfilled(value) {
//     console.log(value);
// });

// STEP 1:
// Promise fulfilled hota hai.

// STEP 2:
// .then() Promise ke saath fulfillment handler register karta hai.

// STEP 3:
// Handler Microtask Queue mein schedule hota hai.

// STEP 4:
// Current synchronous code complete hone ke baad
// Event Loop microtask ko execute karwata hai.

// Output:
// Pizza mil gaya

// .then() ke andar do callbacks bhi de sakte hain:

// p.then(
//     function onFulfilled(val) {
//         console.log(val);
//         console.log("Main hun resolve function");
//     },

//     function onRejected(val) {
//         console.log(val);
//         console.log("Main hun reject function");
//     }
// );

// Pehla callback:
// Promise fulfilled hone par execute hota hai.

// Doosra callback:
// Promise rejected hone par execute hota hai.

// IMPORTANT:
// .then() ka pehla parameter fulfillment handler hai.
// .then() ka doosra parameter rejection handler hai.

// Common mistake:
// .then() ke andar pehle callback ko reject handler mat samajhna.
// Pehla hamesha fulfilled ke liye hota hai.
// Doosra rejected ke liye hota hai.


// ============================================================
// 12. .then() SIRF PROMISE OBJECT PAR HI KYU CALL KARTE HAIN?
// ============================================================

// const p = Promise.resolve("Hello");

// p.then(function(value) {
//     console.log(value);
// });

// Yahan p ek Promise object hai.
// Isliye p.then() call kar sakte hain.

// Lekin agar:

// const p = "Hello";
// p.then(function(value) {
//     console.log(value);
// });

// Toh error aayega:
// TypeError: p.then is not a function

// Kyunki p ek string hai, Promise object nahi.

// IMPORTANT:
// .then(), .catch() aur .finally() Promise ke instance methods hain.
// Inhe Promise object par call kiya jata hai.


// ============================================================
// 13. PROMISE CHAINING KYA HOTA HAI?
// ============================================================

// Promise chaining ka matlab hai ek Promise ke result ke baad
// doosra kaam karna, phir teesra kaam karna.

// Example:

// const p = Promise.resolve("Step 1 complete");

// const results = p.then(
//     function onFulfilled(val) {
//         console.log(val);
//         console.log("Main hun resolve function");
//         return "Step 2 complete";
//     },

//     function onRejected(val) {
//         console.log(val);
//         console.log("Main hun reject function");
//         return "Error handled";
//     }
// ).then(
//     function(value) {
//         console.log(value);
//     }
// ).then();

// Isme kya ho raha hai?

// STEP 1:
// p ek fulfilled Promise hai.

// STEP 2:
// p.then() ka fulfillment handler execute hoga.

// STEP 3:
// Handler ke andar return "Step 2 complete" hai.
// Is value se .then() ka naya Promise fulfilled ho jayega.

// STEP 4:
// Agla .then() us naye Promise ka result receive karega.

// STEP 5:
// Last .then() bhi ek naya Promise return karega.

// IMPORTANT:
// Har .then() ek naya Promise return karta hai.
// Isliye hum ek ke baad ek .then() laga sakte hain.

// Sabse important baat:
// Agar .then() ke callback ke andar kuch return nahi karte,
// toh us callback ka result undefined hota hai.
// Us .then() se return hua Promise undefined ke saath fulfilled hota hai.

// Common mistake:
// .then() ke andar value return karna bhool jaoge,
// toh agle .then() mein undefined mil sakta hai.


// ============================================================
// 14. .catch() METHOD KYA HOTA HAI?
// ============================================================

// .catch() ka use Promise ke rejection ko handle karne ke liye hota hai.

// Real-life example:
// Tumne online pizza order kiya.
// Payment ya server mein problem aa gayi.
// Ab tumhe pata chalna chahiye ki order fail kyun hua.
// .catch() us failure ko handle karne mein help karta hai.

// Example:

// const p = new Promise(function(resolve, reject) {
//     reject("Server down hai!");
// });

// p.catch(function(error) {
//     console.log(error);
// });

// Output:
// Server down hai!

// STEP 1:
// Promise create hota hai.

// STEP 2:
// reject("Server down hai!") call hota hai.

// STEP 3:
// Promise rejected state mein chala jata hai.

// STEP 4:
// .catch() rejection ko handle karne ke liye callback register karta hai.

// STEP 5:
// Callback Microtask Queue mein schedule hota hai.

// STEP 6:
// Callback execute hota hai aur error print hota hai.


// ============================================================
// 15. TUMHARE .CATCH() WALE EXAMPLE KO SAMAJHO
// ============================================================

// const p = new Promise(function(resolve, reject) {
//     reject("Server down hai!");
// });

// const results = p.then(
//     function onFulfilled(val) {
//         console.log(val);
//     }
// ).then(
//     function onFulfilled(val) {
//         console.log(val);
//     }
// ).then(
//     function onFulfilled(val) {
//         console.log(val);
//     }
// ).catch(function(val) {
//     console.log(val);
// });

// Ab ekdum dhyan se samjho.

// STEP 1:
// p rejected Promise hai.
// Rejection reason: "Server down hai!"

// STEP 2:
// Pehla .then() execute nahi hoga,
// kyunki usme sirf fulfillment handler diya gaya hai.

// STEP 3:
// Pehla .then() ek naya rejected Promise return karega.
// Rejection reason aage pass ho jayega.

// STEP 4:
// Doosra .then() bhi execute nahi hoga.
// Kyunki Promise abhi bhi rejected hai aur isme bhi
// sirf fulfillment handler diya gaya hai.

// STEP 5:
// Doosra .then() bhi rejection ko aage pass karega.

// STEP 6:
// Teesra .then() bhi execute nahi hoga.
// Kyunki usme bhi sirf fulfillment handler diya gaya hai.

// STEP 7:
// Ab .catch() aata hai.
// .catch() rejection ko handle karta hai.

// STEP 8:
// .catch() ke andar error value milegi.
// console.log(val) execute hoga.

// OUTPUT:
// Server down hai!

// Sabse important baat:
// Rejected Promise par .then() lagane se har baar uska
// success callback execute nahi hota.

// Agar .then() mein rejection handler nahi diya gaya,
// toh rejection next Promise tak pass hota rehta hai.

// .catch() ko tum is tarah bhi samajh sakte ho:

// p.catch(function(error) {
//     console.log(error);
// });

// Ye approximately iske barabar hai:

// p.then(
//     undefined,
//     function(error) {
//         console.log(error);
//     }
// );

// Common mistake:
// Ye mat sochna ki chain mein jitne .then() hain,
// sabhi ke callbacks execute honge.
// Rejected state mein success callbacks skip ho jate hain,
// jab tak rejection handle na ho.


// ============================================================
// 16. .FINALLY() METHOD KYA HOTA HAI?
// ============================================================

// .finally() ka use aise kaam ke liye hota hai
// jo Promise fulfilled ho ya rejected, dono situations mein karna ho.

// Real-life example:
// Tum pizza order karte ho.
// Pizza mil gaya ya order fail ho gaya.
// Dono cases mein loading spinner band karna hai.

// Loading spinner band karne ka kaam .finally() mein kar sakte ho.

// Example:

// const p = Promise.reject("Server down hai!");

// p.catch(function(error) {
//     console.log(error);
// }).finally(function() {
//     console.log("Main hamesha chalunga");
// });

// Output:
// Server down hai!
// Main hamesha chalunga

// STEP 1:
// Promise rejected hai.

// STEP 2:
// .catch() rejection ko handle karta hai.

// STEP 3:
// .catch() ke baad .finally() execute hota hai.

// STEP 4:
// finally callback execute hota hai.

// IMPORTANT:
// .finally() fulfilled aur rejected dono situations mein execute hota hai,
// lekin pending Promise par turant execute nahi hota.

// .finally() ko original Promise ka fulfillment value ya rejection reason
// automatically argument ke roop mein nahi milta.

// Example:
// .finally(function(value) {
//     console.log(value);
// });

// Yahan value ko original Promise ka result samajhna galat hoga.
// Normally finally callback ko koi argument pass nahi hota.

// IMPORTANT:
// .finally() normally original Promise ka result preserve karta hai.
// Agar Promise fulfilled tha, toh fulfilled hi rahega.
// Agar rejected tha, toh rejected hi rahega.

// Lekin agar finally callback khud error throw kare
// ya rejected Promise return kare,
// toh chain ka result change ho sakta hai.


// ============================================================
// 17. TUMHARA FINALLY EXAMPLE - OUTPUT KO SAMJHO
// ============================================================

// const p = new Promise(function(resolve, reject) {
//     reject("Server down hai!");
// });

// const results = p.then(
//     function onFulfilled(val) {
//         console.log(val);
//     }
// ).then(
//     function onFulfilled(val) {
//         console.log(val);
//     }
// ).then(
//     function onFulfilled(val) {
//         console.log(val);
//     }
// ).catch(function(val) {
//     console.log(val);
// }).finally(function() {
//     console.log("Main toh hamesha chalunga");
// });

// Iska execution step by step:

// STEP 1:
// p rejected hai.

// STEP 2:
// Pehla .then() ka success callback skip hoga.

// STEP 3:
// Doosra .then() ka success callback bhi skip hoga.

// STEP 4:
// Teesra .then() ka success callback bhi skip hoga.

// STEP 5:
// .catch() rejection receive karega.
// console.log(val) execute hoga.

// Output:
// Server down hai!

// STEP 6:
// catch callback ke andar return nahi hai.
// Isliye catch se return hua naya Promise undefined ke saath fulfilled ho jayega.

// STEP 7:
// Ab .finally() execute hoga.
// Output:
// Main toh hamesha chalunga

// FINAL OUTPUT:
// Server down hai!
// Main toh hamesha chalunga

// IMPORTANT CORRECTION:
// Tumhare comment mein ye output likha tha:
//
// Server down hai !...
// undefined
// undefined
// Main toh hamesa chalunga
//
// Ye output tab nahi aayega jab original Promise rejected ho
// aur .then() mein sirf success callbacks diye gaye hon.

// Rejection ke case mein success callbacks execute hi nahi honge.
// Isliye unke andar console.log() bhi execute nahi hoga.

// undefined kab aata hai?
// Jab koi fulfillment callback execute hota hai,
// lekin usme return statement nahi hota.
// Us callback se aage undefined pass hota hai.

// Example:

// const p = Promise.resolve("Hello");

// p.then(function(value) {
//     console.log(value);
//     // Yahan return nahi kiya.
// }).then(function(value) {
//     console.log(value);
//     // Yahan value undefined hogi.
// });

// Output:
// Hello
// undefined

// Is example mein pehla callback execute hua,
// lekin usne kuch return nahi kiya.
// Isliye agle .then() ko undefined mila.


// ============================================================
// 18. PENDING PROMISE WALA PROBLEM
// ============================================================

// console.log("1");

// const p2 = new Promise(function(resolve, reject) {
//     console.log("2");
// });

// p2.then(function f2() {
//     console.log("then");
// }).catch(function f3() {
//     console.log("catch");
// }).finally(function f4() {
//     console.log("Finally");
// });

// console.log("3");

// Is code ka output:

// 1
// 2
// 3

// Ab samjho aisa kyun hua.

// STEP 1:
// console.log("1") execute hua.
// Output: 1

// STEP 2:
// new Promise() execute hua.
// Executor function turant call hua.

// STEP 3:
// Executor ke andar console.log("2") execute hua.
// Output: 2

// STEP 4:
// Executor complete ho gaya.
// Lekin humne resolve() ya reject() call nahi kiya.

// Isliye p2 pending state mein hi raha.

// STEP 5:
// p2.then() se fulfillment handler register hua.
// Lekin p2 abhi pending hai.
// Isliye handler abhi execute nahi hoga.

// STEP 6:
// .catch() se rejection handler register hua.
// Lekin p2 abhi pending hai.
// Isliye catch handler bhi execute nahi hoga.

// STEP 7:
// .finally() se finally handler register hua.
// Lekin original Promise abhi pending hai.
// Isliye finally handler bhi execute nahi hoga.

// STEP 8:
// Synchronous code aage badhega.
// console.log("3") execute hoga.
// Output: 3

// FINAL OUTPUT:
// 1
// 2
// 3

// IMPORTANT:
// Pending Promise ka matlab hai ki abhi uska result decide nahi hua.
// .then(), .catch() aur .finally() apne aap Promise ko settle nahi karte.

// Promise ko settle karne ke liye resolve() ya reject() call karna zaroori hai.

// Common mistake:
// Ye mat samajhna ki .finally() har haal mein turant execute hota hai.
// Ye fulfilled ya rejected hone ke baad execute hota hai.
// Pending Promise par iska callback wait karta hai.


// ============================================================
// 19. PENDING PROMISE KA SOLUTION - RESOLVE LAGAO
// ============================================================

// console.log("1");

// const p2 = new Promise(function(resolve, reject) {
//     console.log("2");
//     resolve("Resolve");
// });

// p2.then(function f2(value) {
//     console.log("then");
//     console.log(value);
// }).catch(function f3() {
//     console.log("catch");
// }).finally(function f4() {
//     console.log("Finally");
// });

// console.log("3");

// Ab step by step execution samjho.

// STEP 1:
// console.log("1") execute hota hai.
// Output: 1

// STEP 2:
// Promise create hota hai aur executor turant execute hota hai.

// STEP 3:
// Executor ke andar console.log("2") execute hota hai.
// Output: 2

// STEP 4:
// resolve("Resolve") call hota hai.
// Promise fulfilled state mein chala jata hai.
// Iska fulfillment value "Resolve" hai.

// STEP 5:
// p2.then() fulfillment handler register karta hai.
// Kyunki Promise fulfilled ho chuka hai,
// iska callback Microtask Queue mein schedule hota hai.

// IMPORTANT:
// Callback Microtask Queue mein schedule hone ka matlab
// ye nahi hai ki woh isi line par turant execute ho jayega.
// Pehle current synchronous code complete hoga.

// STEP 6:
// .catch() rejection handler register karta hai.
// Promise fulfilled hai, isliye catch callback execute nahi hoga.

// STEP 7:
// .finally() callback bhi Promise settle hone ke baad execute hone ke liye
// schedule hoga. Ye chain ke pichhle Promise par depend karta hai.

// STEP 8:
// console.log("3") execute hota hai.
// Output: 3

// STEP 9:
// Ab synchronous code complete ho gaya.
// JavaScript Microtask Queue ke pending callbacks execute karti hai.

// STEP 10:
// Pehla .then() callback execute hota hai.
// Output: then

// STEP 11:
// console.log(value) execute hota hai.
// Output: Resolve

// STEP 12:
// .then() callback ne kuch return nahi kiya.
// Isliye .then() se return hua naya Promise undefined ke saath fulfilled hai.

// STEP 13:
// .catch() ka callback execute nahi hota,
// kyunki chain mein koi rejection nahi hua.

// STEP 14:
// .finally() callback execute hota hai.
// Output: Finally

// FINAL OUTPUT:
// 1
// 2
// 3
// then
// Resolve
// Finally

// IMPORTANT CONCEPT:
// Promise executor synchronous hota hai.
// .then(), .catch() aur .finally() ke callbacks asynchronous hote hain.
// Promise callbacks Microtask Queue mein execute hone ke liye schedule hote hain.

// Tumhare original code mein reslolve spelling galat thi.
// Tumne parameter ka naam reslolve likha tha.
// JavaScript mein naam tum apni marzi se rakh sakte ho,
// lekin phir call bhi usi naam se karna hoga.

// Ye valid hai:
// new Promise(function(reslolve, reject) {
//     reslolve("Success");
// });

// Ye bhi valid hai:
// new Promise(function(resolve, reject) {
//     resolve("Success");
// });

// Lekin agar parameter resolve hai aur tum reslolve() call karoge,
// toh ReferenceError aayega.
// Dono names ko same rakhna zaroori hai.


// ============================================================
// 20. MICROTASK QUEUE KYA HOTA HAI?
// ============================================================

// Browser JavaScript environment mein asynchronous callbacks ko
// schedule karne ke liye Event Loop ka role hota hai.

// Simple understanding:

// 1. Call Stack:
//    Yahan currently execute ho raha synchronous JavaScript code hota hai.

// 2. Web APIs:
//    Browser ki taraf se milne wali facilities.
//    Jaise setTimeout, DOM events, fetch etc.

// 3. Task Queue:
//    Timer aur kuch doosre asynchronous tasks ke callbacks
//    yahan wait kar sakte hain.

// 4. Microtask Queue:
//    Promise ke .then(), .catch() aur .finally() handlers
//    yahan schedule hote hain.

// 5. Event Loop:
//    Ye check karta hai ki Call Stack empty hai ya nahi.
//    Stack empty hone par pending microtasks ko execute karwata hai.
//    Microtasks process hone ke baad browser agla task process kar sakta hai.

// IMPORTANT:
// Ye browser environment ka simplified model hai.
// Node.js ka event loop aur browser ka event loop internally
// kuch alag details rakhte hain.

// Ek simple rule yaad rakho:
// Synchronous code pehle execute hota hai.
// Uske baad pending microtasks execute hote hain.
// Uske baad next task process ho sakta hai.


// ============================================================
// 21. LAST EXAMPLE - PROMISE.RESOLVE(), PROMISE.REJECT()
//     AUR MICROTASK QUEUE
// ============================================================

// const p3 = new Promise(function f1(resolve, reject) {
//     resolve();
// });

// Promise.resolve().then(function f2() {
//     console.log("Inside resolve promise");
// });

// p3.then(function f3() {
//     console.log("f3 function");
// });

// Promise.reject("hi error").then(function f1() {
//     console.log("Inside resolve promise");
// }).catch(function(err) {
//     console.log(err);
// });

// Is example ko line by line samjho.

// STEP 1:
// const p3 = new Promise(...) execute hota hai.

// STEP 2:
// Promise executor function f1 turant execute hota hai.

// STEP 3:
// resolve() call hota hai.
// p3 fulfilled ho jata hai.

// STEP 4:
// Promise.resolve() ek already fulfilled Promise return karta hai.

// STEP 5:
// Us Promise par .then() lagaya gaya hai.
// f2 callback Microtask Queue mein schedule hota hai.

// STEP 6:
// p3.then() lagaya gaya hai.
// p3 already fulfilled hai.
// Isliye f3 callback bhi Microtask Queue mein schedule hota hai.

// STEP 7:
// Promise.reject("hi error") ek rejected Promise return karta hai.

// STEP 8:
// Us par .then() lagaya gaya hai.
// Is .then() mein sirf fulfillment callback diya gaya hai.
// Lekin Promise rejected hai.
// Isliye ye success callback execute nahi hoga.

// STEP 9:
// Rejection next Promise tak pass ho jayega.

// STEP 10:
// .catch() rejection handler register karta hai.
// Iska callback rejection ko handle karne ke liye Microtask Queue mein
// schedule hota hai.

// STEP 11:
// Ab current synchronous code complete ho gaya.

// STEP 12:
// Microtask Queue mein pehle f2 callback schedule hua tha.
// Isliye pehle f2 execute hoga.

// Output:
// Inside resolve promise

// STEP 13:
// Ab f3 callback execute hoga.
// Kyunki ye f2 ke baad schedule hua tha.

// Output:
// f3 function

// STEP 14:
// Ab rejection chain ka catch handler execute hoga.

// Output:
// hi error

// FINAL OUTPUT:
// Inside resolve promise
// f3 function
// hi error

// IMPORTANT:
// Promise.reject() ka matlab hai ki Promise rejected hai.
// Isliye uske .then() ka success callback execute nahi hota.
// Rejection ko .catch() handle karta hai.

// Common mistake:
// Promise.reject() ke baad .then() dekhkar ye mat sochna
// ki uska callback zaroor execute hoga.
// .then() ka success callback sirf fulfilled state mein execute hota hai.


// ============================================================
// 22. PROMISE.RESOLVE() AUR PROMISE.REJECT() MEIN DIFFERENCE
// ============================================================

// Promise.resolve("Hello"):
// Ek fulfilled Promise create karta hai.

// Promise.reject("Error"):
// Ek rejected Promise create karta hai.

// Example:

// const successPromise = Promise.resolve("Success");
// const errorPromise = Promise.reject("Something went wrong");

// successPromise.then(function(value) {
//     console.log(value);
// });

// errorPromise.catch(function(error) {
//     console.log(error);
// });

// Output:
// Success
// Something went wrong

// IMPORTANT:
// Promise.resolve() aur Promise.reject() Promise constructor ke
// static methods hain.
// Ye executor function ke resolve aur reject parameters se alag hain.


// ============================================================
// 23. SABSE IMPORTANT RULES - QUICK REVISION
// ============================================================

// RULE 1:
// Promise ek object hai jo future result represent karta hai.

// RULE 2:
// Promise ES6 / ECMAScript 2015 mein introduce hua.

// RULE 3:
// Promise ki 3 states hain:
// Pending, Fulfilled, Rejected.

// RULE 4:
// Fulfilled aur Rejected dono settled states hain.

// RULE 5:
// Promise executor function synchronously execute hota hai.

// RULE 6:
// Executor function ko JavaScript resolve aur reject functions deti hai.

// RULE 7:
// Executor ka return value Promise ko settle nahi karta.

// RULE 8:
// resolve() Promise ko fulfill karta hai.
// reject() Promise ko reject karta hai.

// RULE 9:
// Promise ek baar settle hone ke baad dobara state change nahi karta.

// RULE 10:
// Sabse pehle call hua resolve ya reject Promise ki state decide karta hai.

// RULE 11:
// .then() fulfillment handle karta hai.
// Isme optional rejection handler bhi de sakte hain.

// RULE 12:
// .catch() rejection handle karta hai.

// RULE 13:
// .finally() fulfillment aur rejection dono ke baad execute hota hai.
// Lekin pending Promise par execute nahi hota.

// RULE 14:
// .then(), .catch() aur .finally() har baar ek naya Promise return karte hain.

// RULE 15:
// In methods ke callbacks Microtask Queue mein schedule hote hain.

// RULE 16:
// Promise chain mein return karna bahut important hai.
// Return nahi karoge toh agle .then() ko undefined mil sakta hai.

// RULE 17:
// Rejected Promise par success-only .then() callbacks skip hote hain.

// RULE 18:
// Rejection tab tak aage pass hota hai jab tak use handle na kar diya jaye.

// RULE 19:
// .finally() normally original fulfillment value ya rejection reason
// ko preserve karta hai.

// RULE 20:
// Synchronous code pehle execute hota hai.
// Uske baad Microtask Queue ke callbacks execute hote hain.
