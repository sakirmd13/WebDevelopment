
// ============================================================
// 1. NORMAL FUNCTION AUR ASYNC FUNCTION MEIN DIFFERENCE
// ============================================================

// console.log("==========Async Function=============");

// async function fun2() {
    // Ye normal console.log hai.
    // Async function ke andar hone ke bawajood ye synchronous execute hoga.
    // console.log("Hi");

    // Async function se return ki gayi value
    // automatically fulfilled Promise ke andar wrap ho jati hai.
//     return 22;
// }

// function fun1() {
    // Ye ek normal function hai.
    // console.log("Hello");

    // Normal function directly 33 return karega.
//     return 33;
// }

// ------------------------------------------------------------
// STEP 1
// ------------------------------------------------------------

// fun2();

// Yahan fun2() call hua.

// Async function call hote hi uske andar ka synchronous code execute hota hai.
// Isliye console.log("Hi") turant execute hoga.

// Output:
// Hi

// fun2() ne return 22 kiya hai.
// Lekin async function hone ki wajah se 22 directly return nahi hoga.
// Ye ek fulfilled Promise ke andar wrap ho jayega.

// Matlab internally conceptually:
// Promise.resolve(22)

// ------------------------------------------------------------
// STEP 2
// ------------------------------------------------------------

// fun1();

// Normal function call hua.
// Iske andar console.log("Hello") execute hoga.

// Output:
// Hello

// fun1() ne directly 33 return kiya hai.
// Yahan koi Promise automatically create nahi hota.

// ------------------------------------------------------------
// STEP 3
// ------------------------------------------------------------

// console.log(fun2());

// Sabse pehle fun2() execute hoga.
// Isliye "Hi" print hoga.

// Uske baad console.log() ko fun2() ka return value milega.
// Lekin fun2() async hai, isliye return value ek Promise hai.

// Output ka idea:
// Hi
// Promise { 22 }

// Note:
// Browser aur Node.js console mein Promise ka display alag ho sakta hai.

// ------------------------------------------------------------
// STEP 4
// ------------------------------------------------------------

// console.log(fun1());

// fun1() execute hoga.
// Iske andar "Hello" print hoga.
// Uske baad 33 return hoga.

// console.log(33) execute hoga.

// Output:
// Hello
// 33

// ------------------------------------------------------------
// STEP 5
// ------------------------------------------------------------

// fun2().then((data) => {
//     console.log(data);
// });

// fun2() call hoga.
// Iske andar "Hi" turant print hoga.

// fun2() ek fulfilled Promise return karega.
// .then() us Promise ka result receive karega.

// data ke andar 22 milega.
// Lekin .then() ka callback Microtask Queue mein schedule hoga.

// Isliye data turant print nahi hoga.
// Pehle synchronous code complete hoga.

// Baad mein output:
// 22


// ============================================================
// 2. ASYNC FUNCTION ALWAYS PROMISE RETURN KARTA HAI
// ============================================================

// IMPORTANT RULE:
// Async function hamesha Promise return karta hai.

// Example 1:

// async function example1() {
//     return 100;
// }

// Iska matlab:
// example1() ek fulfilled Promise return karega.
// Us Promise ki value 100 hogi.

// Conceptually:
// async function example1() {
//     return Promise.resolve(100);
// }

// Ye sirf samjhane ke liye hai.
// Actual async function ka internal implementation isse zyada detailed hota hai.

// Example 2:

// async function example2() {
//     return "Sakir";
// }

// example2() directly "Sakir" return nahi karega.
// Ye Promise return karega, jiska fulfillment value "Sakir" hai.

// Consume karne ka tarika:

// example2().then(function(value) {
//     console.log(value);
// });

// Output:
// Sakir

// Example 3:

// async function example3() {
    // Agar return statement nahi likha,
    // toh function implicitly undefined return karega.
// }

// example3() bhi Promise return karega.
// Lekin us Promise ki fulfillment value undefined hogi.

// example3().then(function(value) {
//     console.log(value);
// });

// Output:
// undefined

// Common mistake:
// Ye mat samajhna ki async function ke andar return likhne se
// normal function ki tarah direct value milegi.
// Async function ka result Promise hota hai.


// ============================================================
// 3. PROMISE.RESOLVE() AUR PROMISE.REJECT()
// ============================================================

// Promise.resolve() kya karta hai?

// Ye ek fulfilled Promise return karta hai.

// Example:

// const p1 = Promise.resolve("Success");

// p1 ek fulfilled Promise hai.
// Iski fulfillment value "Success" hai.

// p1.then(function(value) {
//     console.log(value);
// });

// Output:
// Success


// Promise.reject() kya karta hai?

// Ye ek rejected Promise return karta hai.

// Example:

// const p2 = Promise.reject("Failed");

// p2 ek rejected Promise hai.
// Iska rejection reason "Failed" hai.

// p2.catch(function(error) {
//     console.log(error);
// });

// Output:
// Failed

// IMPORTANT:
// Promise.resolve() ka matlab hamesha fulfilled Promise return karna hai.
// Promise.reject() ka matlab hamesha rejected Promise return karna hai.

// Dhyan rahe:
// Promise.resolve() aur Promise.reject() static methods hain.
// Ye async function ke andar diye gaye return se alag concept hain.


// ============================================================
// 4. OUTPUT BASE QUESTION - A, B, C
// ============================================================

// console.log("==========Output base question kya ayega output=============");

// console.log("A");

// async function fun3() {
//     console.log("B");
// }

// console.log("C");

// console.log(fun3());

// fun3();

// Ab iska execution step by step samjho.

// STEP 1:
// console.log("A") execute hoga.
// Output: A

// STEP 2:
// fun3 function declare hua.
// Function declaration hone se uska andar ka code execute nahi hota.

// STEP 3:
// console.log("C") execute hoga.
// Output: C

// STEP 4:
// console.log(fun3()) execute hoga.
// Sabse pehle fun3() call hoga.

// STEP 5:
// fun3() ke andar console.log("B") hai.
// Ye synchronous statement hai.
// Isliye B turant print hoga.

// Output: B

// STEP 6:
// fun3() mein return statement nahi hai.
// Isliye async function Promise ke andar undefined return karega.

// console.log() ko Promise milega.
// Output ka idea:
// Promise { undefined }

// STEP 7:
// Ab last fun3() call execute hoga.
// Iske andar phir se console.log("B") execute hoga.

// Output: B

// FINAL OUTPUT KA ORDER:

// A
// C
// B
// Promise { undefined }
// B

// IMPORTANT CORRECTION:
// Sirf A, C, B output nahi hoga.
// Tumhare code mein console.log(fun3()) bhi hai
// aur uske baad ek aur fun3() call hai.

// Isliye dono function calls ka output aayega.

// Agar tum sirf ye code likhte:

// console.log("A");
// async function fun3() {
//     console.log("B");
// }
// console.log("C");
// fun3();

// Toh output hota:
// A
// C
// B

// YAAD RAKHO:
// Async function ke andar ka normal synchronous code
// function call hote hi execute hota hai.
// Async hone ka matlab ye nahi ki poora function
// background mein chala jata hai.


// ============================================================
// 5. ASYNC FUNCTION SE DATA RECEIVE KARNA
// ============================================================

// console.log("==========async and await=============");

// async function fun4() {
//     return "Sakir";
// }

// fun4() ek Promise return karta hai.
// Us Promise ki fulfillment value "Sakir" hai.

// .then() se value receive kar sakte hain:

// fun4().then(data => {
//     console.log(data);
// });

// STEP 1:
// fun4() call hua.

// STEP 2:
// "Sakir" return hua.

// STEP 3:
// Async function ne is value ko fulfilled Promise mein wrap kiya.

// STEP 4:
// .then() ne Promise ka result receive kiya.

// STEP 5:
// data ke andar "Sakir" aaya.

// STEP 6:
// console.log(data) execute hua.

// Output:
// Sakir


// ============================================================
// 6. ASYNC FUNCTION KE ANDAR .THEN() USE KARNA
// ============================================================

// async function fun5() {
//     fun4().then((data) => {
//         console.log(data);
//     });
// }

// Is function ko abhi call nahi kiya gaya hai.
// Isliye abhi iske andar ka code execute nahi hoga.

// Jab fun5() call hoga:

// STEP 1:
// fun5() execute hoga.

// STEP 2:
// fun4() call hoga aur Promise return karega.

// STEP 3:
// .then() us Promise par register hoga.

// STEP 4:
// .then() callback Microtask Queue mein schedule hoga.

// STEP 5:
// Callback execute hoga aur "Sakir" print hoga.

// IMPORTANT:
// Async function ke andar .then() use kar sakte ho.
// Lekin async/await ka use karke isi kaam ko aur readable bana sakte ho.


// ============================================================
// 7. ASYNC AUR AWAIT KYA HOTA HAI?
// ============================================================

// async:
// Kisi function ko async function banane ke liye use karte hain.
// Async function hamesha Promise return karta hai.

// await:
// Promise ke result ka wait karne ke liye use hota hai.
// Await ko normal JavaScript function ke andar nahi,
// async function ke andar use kar sakte hain.

// Modern JavaScript mein top-level await bhi supported hai
// kuch modules mein, lekin normal script mein await ko
// async function ke andar hi use karna chahiye.

// Example:

// async function fun5() {
//     let data = await fun4();

//     console.log(data);
// }

// Abhi fun5() call nahi hua.
// Isliye abhi kuch output nahi aayega.

// Jab fun5() call karoge:

// STEP 1:
// fun5() execute hoga.

// STEP 2:
// fun4() call hoga.
// fun4() Promise return karega.

// STEP 3:
// await us Promise ke settle hone ka wait karega.

// STEP 4:
// Promise fulfilled hone par uski value await se receive hogi.

// STEP 5:
// data variable mein "Sakir" store ho jayega.

// STEP 6:
// console.log(data) execute hoga.

// Output:
// Sakir

// IMPORTANT:
// await poore JavaScript program ko block nahi karta.
// Ye sirf current async function ke aage ke execution ko pause karta hai.
// Baaki synchronous code aur doosre tasks execute ho sakte hain.

// Common mistake:
// await ko Promise ke bina bhi use kar sakte ho.
// Lekin asynchronous result ka wait karne ke liye Promise useful hota hai.
// Agar await ko normal function ke andar use karoge,
// toh normal script mein SyntaxError aa sakta hai.


// ============================================================
// 8. NORMAL FUNCTION BHI PROMISE RETURN KAR SAKTA HAI
// ============================================================

// console.log("==========Normal function=============");

// function fun6() {
//     return Promise.resolve("Resolve");
// }

// IMPORTANT:
// fun6() ek normal function hai.
// Lekin humne iske andar Promise.resolve() return kiya hai.

// Isliye fun6() bhi Promise return karega.

// Yaad rakho:
// Har Promise return karne wala function async function nahi hota.
// Normal function bhi Promise return kar sakta hai.

// Example:

// const result = fun6();
// console.log(result);

// Output ka idea:
// Promise { 'Resolve' }


// ============================================================
// 9. EK HI ASYNC FUNCTION MEIN MULTIPLE AWAIT
// ============================================================

// console.log("==========await=============");

// async function fun5() {

//     let data = await fun4();

//     let data2 = await fun6();

//     console.log(data, data2);
// }

// fun5();

// STEP 1:
// fun5() call hoga.

// STEP 2:
// fun4() call hoga.
// Ye fulfilled Promise return karega, jiska result "Sakir" hai.

// STEP 3:
// await Promise ke result ka wait karega.
// Result milne par data = "Sakir" ho jayega.

// STEP 4:
// Ab fun6() call hoga.
// Ye bhi fulfilled Promise return karega, jiska result "Resolve" hai.

// STEP 5:
// await us Promise ka result receive karega.
// data2 = "Resolve" ho jayega.

// STEP 6:
// console.log(data, data2) execute hoga.

// Output:
// Sakir Resolve

// IMPORTANT:
// Ek ke baad ek await likhne ka matlab hai
// doosra statement pehle await ke complete hone ke baad execute hoga.

// Common mistake:
// Agar dono independent Promises hain aur tum unhe ek ke baad ek await karte ho,
// toh unka wait sequentially hota hai.
// Parallel execution ke liye Promise.all() use kiya ja sakta hai.


// ============================================================
// 10. AWAIT KE SAATH PROMISE REJECT HONE PAR KYA HOTA HAI?
// ============================================================

// Ab hum Promise.reject() ko await ke saath use karenge.

// Normal Promise mein rejection ko .catch() se handle karte hain.
// Async/await mein rejection ko try-catch se handle kar sakte hain.

// Example:

// function fun6() {
//     return Promise.reject("Reject ho gaya yaar");
// }

// fun6() normal function hai.
// Lekin ye rejected Promise return kar raha hai.

// Agar isko await karenge:
// let data = await fun6();

// Toh await rejected Promise ki wajah se error throw karega.
// Is error ko try-catch handle kar sakta hai.


// ============================================================
// 11. TRY-CATCH-FINALLY KE SAATH ASYNC/AWAIT
// ============================================================

// Tumhara final code:

async function fun4() {
    return "Sakir";
}

// fun4().then(data => {
//     console.log(data);
// });

function fun6() {
    return Promise.reject("Reject ho gaya yaar");
}

async function fun5() {
    try {
        let data = await fun4();

        let data2 = await fun6();

        console.log(data, data2);

    } catch (error) {
        console.log(error);

    } finally {
        console.log("Main toh hamesha run hounga");
    }
}

fun5();

// Ab is poore code ka execution step by step samjho.

// ------------------------------------------------------------
// STEP 1: fun4() DECLARE HUA
// ------------------------------------------------------------

// async function fun4() {
//     return "Sakir";
// }

// Function declare hua.
// Abhi function ka code execute nahi hua.


// ------------------------------------------------------------
// STEP 2: fun4() CALL HUA
// ------------------------------------------------------------

// fun4().then(data => {
//     console.log(data);
// });

// fun4() call hua.
// Iske andar return "Sakir" execute hua.
// Async function ne fulfilled Promise return kiya.

// .then() callback register hua.
// Iska callback Microtask Queue mein schedule hoga.

// Abhi console.log(data) execute nahi hua.


// ------------------------------------------------------------
// STEP 3: fun6() DECLARE HUA
// ------------------------------------------------------------

// function fun6() {
//     return Promise.reject("Reject ho gaya yaar");
// }

// Function declare hua.
// Abhi iska code execute nahi hua.


// ------------------------------------------------------------
// STEP 4: fun5() DECLARE HUA
// ------------------------------------------------------------

// async function fun5() {
//     try {
//         let data = await fun4();
//         let data2 = await fun6();
//         console.log(data, data2);
//     } catch (error) {
//         console.log(error);
//     } finally {
//         console.log("Main toh hamesha run hounga");
//     }
// }

// Function declare hua.
// Abhi iska code execute nahi hua.


// ------------------------------------------------------------
// STEP 5: fun5() CALL HUA
// ------------------------------------------------------------

// fun5();

// Ab fun5() execute hona start hua.

// try block ke andar pehli line:

// let data = await fun4();

// fun4() call hua.
// Ye fulfilled Promise return karta hai.
// Uski value "Sakir" hai.

// await ki wajah se fun5() ka aage ka execution pause ho jayega.
// Lekin poora JavaScript program block nahi hoga.

// fun5() ka execution baad mein resume hoga.


// ------------------------------------------------------------
// STEP 6: fun5() PAUSE HONE KE BAAD KYA HOGA?
// ------------------------------------------------------------

// Ab JavaScript ke paas doosra synchronous code execute karne ka mauka hai.

// Pehle jo fun4().then() callback register hua tha,
// woh Microtask Queue mein pehle se wait kar raha hai.

// Ab uska callback execute hoga.

// Output:
// Sakir


// ------------------------------------------------------------
// STEP 7: AWAIT KA RESULT MILTA HAI
// ------------------------------------------------------------

// Ab fun5() resume hota hai.
// Pehle await ka result data mein store hota hai.

// data = "Sakir"


// ------------------------------------------------------------
// STEP 8: fun6() CALL HOTA HAI
// ------------------------------------------------------------

// let data2 = await fun6();

// fun6() call hota hai.
// Ye Promise.reject("Reject ho gaya yaar") return karta hai.

// Is Promise ki state rejected hai.

// await jab rejected Promise receive karta hai,
// toh rejection reason ko error ki tarah throw karta hai.

// Isliye data2 mein koi value assign nahi hoti.
// Execution seedha catch block mein chala jata hai.

// IMPORTANT:
// Is wajah se neeche wali line execute nahi hogi:

// console.log(data, data2);

// Kyunki fun6() reject ho gaya tha.


// ------------------------------------------------------------
// STEP 9: CATCH BLOCK EXECUTE HOTA HAI
// ------------------------------------------------------------

// catch(error) ke andar rejection reason milta hai.

// error = "Reject ho gaya yaar"

// console.log(error) execute hota hai.

// Output:
// Reject ho gaya yaar


// ------------------------------------------------------------
// STEP 10: FINALLY BLOCK EXECUTE HOTA HAI
// ------------------------------------------------------------

// try block successful ho ya error aaye,
// finally block execute hota hai.

// Isliye finally ke andar:

// console.log("Main toh hamesha run hounga");

// Output:
// Main toh hamesha run hounga


// FINAL OUTPUT:

// Sakir
// Reject ho gaya yaar
// Main toh hamesha run hounga


// ============================================================
// 12. TRY, CATCH AUR FINALLY KA KAAM
// ============================================================

// TRY:
// Is block mein woh code likhte hain jahan error ya rejection aa sakta hai.
// Promise ko await karne par rejection yahan throw ho sakta hai.

// CATCH:
// Agar try block mein error aata hai,
// toh execution catch block mein chala jata hai.
// Catch mein error ko handle karte hain.

// FINALLY:
// Ye try successful ho ya catch execute ho,
// dono cases mein chalta hai.
// Iska use cleanup ke liye hota hai.

// Real-life example:
// 1. API request bheji.
// 2. Data aa gaya ya error aa gaya.
// 3. Dono cases mein loading spinner band karna hai.
// Spinner band karne ka code finally mein likh sakte hain.

// IMPORTANT:
// finally ka matlab ye nahi hai ki JavaScript mein har situation mein
// bina kisi exception ke hamesha chalega.
// Agar process abruptly terminate ho jaye ya finally se pehle
// control flow kisi tarah program ko terminate kar de,
// toh normal execution nahi ho payega.
// Lekin normal try-catch flow mein finally execute hota hai.


// ============================================================
// 13. AWAIT KE SAATH TRY-CATCH NA LAGANE PAR KYA HOGA?
// ============================================================

// Example:

// async function test() {
//     let data = await Promise.reject("Error aa gaya");
//     console.log(data);
// }

// test();

// Yahan rejected Promise ko await kiya gaya.
// Await rejection ko throw karega.
// Lekin try-catch nahi hai.

// Isliye test() ka returned Promise bhi rejected ho jayega.

// Is rejection ko handle karne ke liye:

// test().catch(function(error) {
//     console.log(error);
// });

// IMPORTANT:
// Async function ke andar try-catch use kar sakte ho.
// Ya async function ke returned Promise par .catch() use kar sakte ho.
// Dono valid approaches hain.


// ============================================================
// 14. .THEN() AUR ASYNC/AWAIT MEIN DIFFERENCE
// ============================================================

// .then() approach:

// fun4().then(function(data) {
//     console.log(data);
// });

// async/await approach:

// async function showData() {
//     let data = await fun4();
//     console.log(data);
// }

// Dono Promise ke result ko receive kar sakte hain.

// .then():
// Promise ke saath callback register karte hain.

// async/await:
// Promise ka result milne tak async function ka aage ka execution pause karte hain.

// IMPORTANT:
// async/await Promise ka replacement nahi hai.
// Async/await Promise ke upar bana hua syntax hai,
// jisse asynchronous code padhna aur likhna easy ho jata hai.


// ============================================================
// 15. ASYNC/AWAIT KE SABSE IMPORTANT RULES
// ============================================================

// RULE 1:
// async keyword kisi function ko async function banata hai.

// RULE 2:
// Async function hamesha Promise return karta hai.

// RULE 3:
// Async function se normal value return karne par
// woh fulfilled Promise ki value ban jati hai.

// RULE 4:
// Async function mein return nahi likhne par
// fulfilled Promise ki value undefined hoti hai.

// RULE 5:
// await Promise ke settle hone ka wait karta hai.

// RULE 6:
// await sirf current async function ke aage ke execution ko pause karta hai.
// Ye poore JavaScript program ko block nahi karta.

// RULE 7:
// await fulfilled Promise ki value deta hai.

// RULE 8:
// await rejected Promise par rejection reason ko throw karta hai.

// RULE 9:
// await se aane wale error ko try-catch se handle kar sakte hain.

// RULE 10:
// finally block normal try-catch flow mein dono cases mein execute hota hai.

// RULE 11:
// Normal function bhi Promise return kar sakta hai.

// RULE 12:
// Promise.resolve() fulfilled Promise return karta hai.

// RULE 13:
// Promise.reject() rejected Promise return karta hai.

// RULE 14:
// Async/await Promise ko replace nahi karta.
// Ye Promise ko consume karne ka readable tarika hai.
