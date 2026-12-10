// ============================================================
// 1. SYNCHRONOUS JAVASCRIPT
// ============================================================

// Synchronous ka matlab hai ek kaam complete hone ke baad
// hi JavaScript agla kaam execute karegi.
//
// JavaScript normal code ko generally line by line execute karti hai.
// Ek line complete hone ke baad hi next line par jaati hai.

// console.log("Task 1");
// console.log("Task 2");

// Yahan for loop bahut baar execute hoga.
// Jab tak loop complete nahi hoga, JavaScript aage nahi badhegi.
//
// Isko blocking kehte hain kyuki ye main thread ko busy rakhta hai.

// for (let i = 0; i < 100000000; i++) {
//
// }

// console.log("Task 3");

// ============================================================
// 2. DATE.NOW() KYA HOTA HAI?
// ============================================================

// Date.now() JavaScript ka built-in method hai.
//
// Ye current time ko milliseconds mein return karta hai.
// Iski counting 1 January 1970, 00:00:00 UTC se hoti hai.
//
// Is starting time ko Unix Epoch kehte hain.
//
// 1 second = 1000 milliseconds
// 2 seconds = 2000 milliseconds
// 3 seconds = 3000 milliseconds
// 10 seconds = 10000 milliseconds

// let startTime = Date.now();

// Ab while loop baar-baar current time check karega.
//
// Date.now() - startTime se pata chalega ki
// startTime ke baad kitna time beet chuka hai.
//
// Jab tak beet chuka time 10000 milliseconds se kam hai,
// while loop chalta rahega.
//
// Dhyan do: Is loop ke dauran JavaScript ka main thread busy rahega.
// Isliye ye ek blocking operation hai.

// while (Date.now() - startTime < 10000);
//
// console.log("Task 3");

// ============================================================
// 3. JAVASCRIPT ENGINE KYA HOTA HAI?
// ============================================================

// JavaScript Engine ek program hai jo JavaScript code ko
// process aur execute karta hai.
//
// Example:
// Google Chrome browser mein V8 JavaScript Engine use hota hai.
//
// JavaScript Engine ke important parts:
//
// 1. Parser:
//    Code ko read karke uski structure samajhta hai.
//
// 2. Interpreter / Compiler:
//    Code ko execute karne layak instructions mein process karte hain.
//
// 3. Call Stack:
//    Functions ke execution ko manage karta hai.
//
// 4. Heap:
//    Objects aur doosre dynamic data ke liye memory provide karta hai.
//
// Important:
// JavaScript Engine aur Browser same cheez nahi hain.
// Browser JavaScript Engine ke alawa Web APIs bhi provide karta hai.

// ============================================================
// 4. WEB APIs KYA HOTI HAIN?
// ============================================================

// Web APIs browser ke dwara provide ki gayi facilities hain.
//
// JavaScript in facilities ka use karke browser ke saath
// communicate kar sakti hai aur extra kaam kar sakti hai.
//
// Real life example:
//
// Maan lo ek restaurant mein chef khana bana raha hai.
// Chef ko har chhota kaam khud nahi karna padta.
// Restaurant ke doosre log delivery aur doosre kaam handle karte hain.
//
// Isi tarah JavaScript Engine code execute karta hai
// aur browser Web APIs ke through timers, network requests
// aur doosre browser-related operations handle karta hai.
//
// Common Web APIs:
//
// 1. setTimeout()   - Kuch samay baad callback schedule karna.
// 2. setInterval()  - Baar-baar callback schedule karna.
// 3. fetch()        - Server se data request karna.
// 4. DOM API        - HTML elements ko access aur change karna.
// 5. localStorage   - Browser mein data save karna.
// 6. Geolocation    - Permission ke saath location access karna.
//
// Important:
// Ye browser environment ki facilities hain.
// Ye JavaScript language ke core syntax ka part nahi hain.

// ============================================================
// 5. DOM KYA HOTA HAI?
// ============================================================

// DOM ka full form Document Object Model hai.
//
// Browser HTML document ko read karke uska object-based
// structure banata hai. Isi structure ko DOM kehte hain.
//
// Example HTML:
//
// <h1 id="heading">Hello Sakir</h1>
//
// Browser is HTML ko DOM structure mein convert karta hai.
//
// JavaScript DOM API ki help se HTML elements ko select
// aur unmein changes kar sakti hai.
//
// Example:
//
// const heading = document.querySelector("#heading");
// heading.textContent = "Hello JavaScript";
//
// document browser ke DOM API ka object hai.
// querySelector() DOM API ka method hai.
// textContent element ki text property hai.
//
// Important:
// DOM JavaScript language ka part nahi hai.
// Browser DOM provide karta hai aur JavaScript uska use karti hai.
//
// Node.js mein browser wala DOM by default available nahi hota.

// ============================================================
// 6. CONSOLE.LOG() JAVASCRIPT KA PART HAI YA NAHI?
// ============================================================

// console.log() ko hum output dekhne ke liye use karte hain.
//
// console JavaScript language ka built-in keyword nahi hai.
// Ye host environment dwara provide kiya gaya object hai.
//
// log() console object ka method hai.
//
// Browser aur Node.js dono apna console object provide karte hain.
//
// Example:
//
// console.log("Hello World");
//
// console  = object
// log      = method
// "Hello World" = argument
//
// Important:
// console.log() JavaScript language ke core ka part nahi hai.
// Ye host environment ki provided API hai.

// ============================================================
// 7. ASYNCHRONOUS JAVASCRIPT
// ============================================================

// Asynchronous ka matlab hai kisi operation ko schedule karke
// uske complete hone ka wait kiye bina aage ka code execute karna.
//
// Example:
// Agar hum 5 seconds ka timer lagate hain,
// to JavaScript ko 5 seconds tak rukne ki zarurat nahi hoti.
//
// Browser timer ko handle kar sakta hai.
// JavaScript tab tak doosra code execute kar sakti hai.
//
// Isi concept ko asynchronous programming kehte hain.

// ============================================================
// 8. SETTIMEOUT() KYA HOTA HAI?
// ============================================================

// setTimeout() browser API hai.
//
// Iska use kisi callback function ko specified delay ke baad
// execute hone ke liye schedule karne mein hota hai.
//
// Syntax:
//
// setTimeout(callbackFunction, delay);
//
// callbackFunction = Jo function baad mein execute hoga.
// delay = Minimum waiting time milliseconds mein.
//
// Example:

// console.log("Task 1");

// setTimeout(function callBackFun() {
//
//   // Ye callback timer complete hone ke baad
//   // execute hone ke liye eligible hoga.
//   console.log("Task 2");
//
// }, 1000);
//
// console.log("Task 3");
//
// Expected output:
//
// Task 1
// Task 3
// Task 2
//
// Aisa isliye hota hai kyuki setTimeout callback ko schedule karta hai.
// Ye callback ko turant Call Stack mein execute nahi karta.

// ============================================================
// 9. CALL STACK, WEB APIs, CALLBACK QUEUE AUR EVENT LOOP
// ============================================================

// 1. CALL STACK
//
// Call Stack ek aisi jagah hai jahan JavaScript Engine
// currently execute hone wale functions ko manage karta hai.
//
// Function call hone par uska execution context stack mein aata hai.
// Function complete hone par uska context stack se remove ho jata hai.
//
// 2. WEB APIs
//
// Browser ki facilities hain jo timers, network requests,
// DOM events jaise operations handle karti hain.
//
// 3. CALLBACK QUEUE / TASK QUEUE
//
// Timer complete hone ke baad callback yahan wait kar sakta hai.
// Callback tab execute hoga jab Call Stack empty hoga
// aur usse pehle ke required jobs complete ho chuke honge.
//
// 4. EVENT LOOP
//
// Event Loop check karta hai ki Call Stack empty hai ya nahi.
// Jab Call Stack empty hota hai, to eligible queued callback ko
// execute hone ke liye aage bhejta hai.
//
// Important:
// Promise callbacks jaise then() Microtask Queue mein jaate hain.
// Microtask Queue aur Callback Queue alag hoti hain.
// Event Loop microtasks ko agla task lene se pehle process karta hai.

// ============================================================
// 10. SETTIMEOUT KA STEP-BY-STEP EXECUTION
// ============================================================

// console.log("Task 1");
//
// STEP 1:
// JavaScript Call Stack mein console.log() execute hoga.
// Output mein Task 1 print hoga.
//
// setTimeout(function callBackFun() {
//   console.log("Task 2");
// }, 1000);
//
// STEP 2:
// setTimeout() execute hoga.
// Browser ko 1000 milliseconds ka timer schedule karne ko kaha jayega.
// Callback timer ke saath register ho jayega.
//
// STEP 3:
// JavaScript setTimeout ke baad wali line par chali jayegi.
// Timer ke liye 1 second tak JavaScript ko block nahi rehna padega.
//
// console.log("Task 3");
//
// STEP 4:
// Task 3 print ho jayega.
//
// STEP 5:
// Jab timer complete ho jayega, callback execute hone ke liye eligible hoga.
// Callback task queue mein wait kar sakta hai.
//
// STEP 6:
// Event Loop dekhega ki Call Stack empty hai ya nahi.
//
// STEP 7:
// Call Stack empty hone par callback execute hoga.
// Tab Task 2 print hoga.
//
// Final output:
//
// Task 1
// Task 3
// Task 2

// ============================================================
// 11. MULTIPLE SETTIMEOUT AUR BLOCKING LOOP
// ============================================================

// Pehla timer 1 second ke baad callback schedule karega.

// setTimeout(function callBackFun() {
//   console.log("Task 2");
// }, 1000);

// Doosra timer 10 seconds ke baad callback schedule karega.

// setTimeout(function callBackFun() {
//   console.log("Task 3");
// }, 10000);

// Current time store kar liya.
// Date.now() milliseconds mein current timestamp deta hai.

// let startTime = Date.now();

// Ye while loop lagbhag 3 seconds tak main thread ko busy rakhega.
//
// Is dauran timer complete ho sakte hain.
// Lekin unke callbacks Call Stack free hone tak execute nahi honge.

// while (Date.now() - startTime < 3000) {
//
// }

// Ye timer while loop ke baad schedule hoga.
// Iska matlab iska delay yahan se count hoga.

// setTimeout(function callBackFun() {
//   console.log("Task 4");
// }, 2000);

// Ye timer bhi while loop ke baad schedule hoga.
// Iska delay bhi yahan se count hoga.

// setTimeout(function callBackFun() {
//   console.log("Task 5");
// }, 5000);

// Synchronous code hai, isliye ye callback execute hone se
// pehle print ho jayega.

// console.log("Task 6");

// Expected output:
//
// Task 6
// Task 2
// Task 4
// Task 5
// Task 3
//
// Approximate timing:
// 0 second: Task 2 aur Task 3 ke timers schedule.
// 0-3 second: while loop main thread ko busy rakhta hai.
// 1 second: Task 2 timer complete, callback wait karega.
// 3 second: loop complete, Task 4 aur Task 5 schedule.
// 3 second: Task 6 print, uske baad Task 2 callback execute.
// 5 second: Task 4 callback eligible.
// 8 second: Task 5 callback eligible.
// 10 second: Task 3 callback eligible.
//
// Note:
// Ye timing approximate hai. Browser scheduling aur machine load
// ke kaaran exact execution time thoda alag ho sakta hai.

// ============================================================
// 12. SETINTERVAL() KYA HOTA HAI?
// ============================================================

// setInterval() browser API hai.
//
// Iska use callback ko baar-baar specified interval par
// execute hone ke liye schedule karne mein hota hai.
//
// Syntax:
//
// setInterval(callbackFunction, delay);
//
// callbackFunction = Jo function baar-baar execute hoga.
// delay = Interval milliseconds mein.

// console.log("a");
//
// STEP 1:
// Sabse pehle a print hoga.
//
// setInterval(function () {
//
//   // STEP 2:
//   // Har interval ke baad Hi print karne ke liye callback schedule hoga.
//   console.log("Hi");
//
// }, 1000);
//
// STEP 3:
// JavaScript aage badhegi.
// setInterval() ke baad wali line execute hogi.
//
// console.log("b");
//
// Output:
//
// a
// b
// Hi
// Hi
// Hi
// Hi
// ...
//
// Important:
// setInterval() repeat hota rahega jab tak use clear nahi karte
// ya browser context band nahi hota.

// ============================================================
// 13. CLEARINTERVAL() KYA KARTA HAI?
// ============================================================

// clearInterval() ka use setInterval() se banaye gaye
// repeating timer ko cancel karne ke liye hota hai.
//
// Pehle count ko 0 set kiya.

let count = 0;

// setInterval() ka return value timer ID hota hai.
// Is ID ko id variable mein store kiya.

let id = setInterval(function () {
  //
  // Har callback execute hone par count 1 se badhega.
  count++;
  //
  //
  // Check kar rahe hain ki count 5 se bada hua ya nahi.
  if (count > 5) {
    //
    // Agar count 5 se bada ho gaya,
    // to future interval callbacks ko cancel kar do.
    clearInterval(id);
  }
  //
  // Ye line current ?callback mein execute hoti rahegi.
  // Isliye count 6 hone par bhi Hi print hoga.
  console.log("Hi");
}, 1000);
//
// Expected output:
//
// Hi
// Hi
// Hi
// Hi
// Hi
// Hi
//
// Important:
// clearInterval() current callback ko beech mein nahi rokta.
// Ye future interval callbacks ko cancel karta hai.

// ============================================================
// 14. CLEAR TIMEOUT() KYA KARTA HAI?
// ============================================================

// clearTimeout() ka use setTimeout() se schedule kiye gaye
// timer ko cancel karne ke liye hota hai.
//
// Pehle 5 seconds ka timer schedule kiya.

let id2 = setTimeout(function () {
  //
  // Agar timer cancel nahi hua,
  // to 5 seconds ke baad Hello print hoga.
  console.log("Hello");
}, 5000);
//
//
// Timer ki ID clearTimeout() ko pass kar di.
// Isse timer cancel ho jayega.
// Callback execute nahi hoga.

clearTimeout(id2);
//
// Expected output:
// Kuch bhi print nahi hoga.
//
// Important:
// clearTimeout() tabhi timer cancel kar sakta hai
// jab callback abhi execute nahi hua ho.
// Callback execute ho jaane ke baad usko undo nahi kar sakte.

// ============================================================
// 15. IMPORTANT DIFFERENCE: SETTIMEOUT VS SETINTERVAL
// ============================================================

// setTimeout():
// Callback ko ek baar specified delay ke baad
// execute hone ke liye schedule karta hai.
//
// setInterval():
// Callback ko baar-baar specified interval par
// execute hone ke liye schedule karta hai.
//
// clearTimeout():
// setTimeout() ke timer ko cancel karta hai.
//
// clearInterval():
// setInterval() ke repeating timer ko cancel karta hai.
//
// Yaad rakhne ka simple tarika:
//
// setTimeout  = Ek baar
// setInterval = Baar-baar
// clearTimeout = Ek baar wale timer ko cancel
// clearInterval = Baar-baar chalne wale timer ko cancel

// ============================================================
// 16. COMPLETE EXECUTION FLOW YAAD RAKHO
// ============================================================

// Synchronous JavaScript
//        |
//        v
// JavaScript Engine
//        |
//        v
// Call Stack
//        |
//        v
// setTimeout() / setInterval()
//        |
//        v
// Browser Web APIs
//        |
//        v
// Timer complete
//        |
//        v
// Callback Queue (Task Queue)
//        |
//        v
// Event Loop
//        |
//        v
// Call Stack empty hone par callback execute
//
// Important:
// Promise callbacks Microtask Queue mein jaate hain.
// Microtasks ko next task se pehle process kiya jata hai.
