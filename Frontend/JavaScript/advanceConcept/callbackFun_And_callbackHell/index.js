// ============================================================
// 1. CALLBACK FUNCTION KE TYPES
// ============================================================

// Callback function ko broadly do situations mein samajh sakte hain:
//
// 1. Synchronous Callback
// 2. Asynchronous Callback
//
// Synchronous callback:
// Jab callback function ko turant execute kiya jata hai,
// yani current code ke execution ke andar hi.
//
// Asynchronous callback:
// Jab callback function ko baad mein execute kiya jata hai,
// jaise setTimeout complete hone ke baad.
//
// Dhyan rahe:
// Synchronous aur Asynchronous callback ka difference
// callback function ke naam se nahi, balki uske execute hone
// ke timing aur context se hota hai.

// ============================================================
// 2. NORMAL FUNCTION
// ============================================================

// Normal function banaya.
function fun1() {
  // Jab fun1() call hoga tab ye line execute hogi.
  console.log("hello");
}

// Function ko call kiya.
// Ab fun1() ke andar ka code execute hoga.

// fun1();

// ============================================================
// 3. CALLBACK FUNCTION
// ============================================================

// Ek function banaya jiska naam fun1 hai.
//
// callback ek parameter hai.
// Is parameter ke andar hum kisi doosre function ko receive kar sakte hain.
//
// Jab hum kisi function ko doosre function ke argument ke roop mein
// pass karte hain aur baad mein usse execute karte hain,
// toh usse callback function kehte hain.

function fun1(callback) {
  // Sabse pehle ye message print hoga.
  console.log("hello");

  // callback ke andar jo function receive hua hai,
  // usko yahan execute kar rahe hain.
  callback();
}

// Ye ek normal function hai.
function callBack() {
  // Jab callBack() execute hoga tab ye message print hoga.
  console.log("Call back function");
}

// fun1 ko call kiya aur callBack function ko argument mein pass kiya.
//
// Important:
// callBack likha hai, callBack() nahi.
//
// callBack   = Function ko pass karna.
// callBack() = Function ko turant execute karna.
//
// fun1(callBack);
//
// Execution order:
// 1. fun1() call hoga.
// 2. "hello" print hoga.
// 3. callback() execute hoga.
// 4. "Call back function" print hoga.
//
// Output:
// hello
// Call back function

// ============================================================
// 4. HIGHER-ORDER FUNCTION (HOF)
// ============================================================

// Higher-Order Function aisa function hota hai jo:
//
// 1. Kisi doosre function ko argument ke roop mein receive kare.
// YA
// 2. Kisi function ko return kare.
//
// Agar koi function in dono mein se ek bhi kaam karta hai,
// toh woh Higher-Order Function kehlata hai.
//
// Example:
//
// function fun1(callback) {
//     callback();
// }
//
// Yahan fun1 ek Higher-Order Function hai,
// kyunki ye doosre function ko argument mein receive kar raha hai.
//
// Important difference:
//
// Callback Function = Jo function argument ke roop mein pass hota hai.
// Higher-Order Function = Jo function ko receive ya return karta hai.
//
// Ek hi example mein dono concepts ho sakte hain.
//
// fun1(callBack);

// ============================================================
// 5. ASYNCHRONOUS JAVASCRIPT - STEP 1
// ============================================================

// Ab hum Pizza Searching ka example samjhenge.
//
// setTimeout ek asynchronous Web API hai.
// Browser environment mein timer ka kaam browser handle karta hai.
//
// setTimeout ke andar diya gaya callback,
// specified delay ke baad execute hone ke liye eligible hota hai.
//
// Dhyan rahe:
// 2000 milliseconds ka matlab 2 seconds hai.
// Lekin callback exactly 2 seconds par execute hona guaranteed nahi hai.

function searchPizza() {
  // Function call hote hi ye line turant execute hogi.
  console.log("Pizza searching .....");

  // Browser timer start karega.
  // 2000 milliseconds ke baad callback execute hone ke liye ready hoga.
  setTimeout(function () {
    // Timer complete hone ke baad callback execute hoga.
    console.log("Here is the pizza Menu");
  }, 2000);
}

// Function call karne par:
//
// 1. Pizza searching ..... turant print hoga.
// 2. Timer start hoga.
// 3. searchPizza() ka synchronous code complete ho jayega.
// 4. Lagbhag 2 seconds baad menu wala callback execute hoga.

// searchPizza();

// ============================================================
// 6. ASYNCHRONOUS JAVASCRIPT - STEP 2
// ============================================================

// Ab hum samjhenge ki price 500 return karne ke baad bhi
// output mein undefined kyu aa raha hai.
//
// function searchPizza() {
//
//     console.log("Pizza searching .....");
//
//     setTimeout(function () {
//
//         console.log("Here is the pizza Menu");
//
//         let price = 500;
//
// Ye return setTimeout ke callback se return kar raha hai.
// Ye searchPizza() ko price return nahi kar raha.
//         return price;
//
//     }, 2000);
// }
//
// searchPizza() ko call kiya.
// Lekin searchPizza() ke andar koi direct return statement nahi hai.
//
// let output = searchPizza();
//
// searchPizza() ne kuch return nahi kiya,
// isliye output ke andar undefined store hoga.
// console.log(output);
//
//
// OUTPUT:
//
// Pizza searching .....
// undefined
// Here is the pizza Menu
//
//
// ============================================================
// 7. STEP 2 MEIN UNDEFINED KYU AAYA?
// ============================================================
//
// Isko ekdum dhyan se samjho:
//
// let output = searchPizza();
//
// Is line par JavaScript searchPizza() ko call karti hai.
//
// searchPizza() ke andar:
//
// 1. console.log() execute hota hai.
// 2. setTimeout timer register hota hai.
// 3. Function apna execution complete kar deta hai.
// 4. searchPizza() ke paas direct return statement nahi hai.
// 5. Isliye JavaScript automatically undefined return karti hai.
//
// Ab output ke andar undefined aa jata hai.
//
// Kuch time baad setTimeout ka callback execute hota hai.
//
// Us callback ke andar:
//
// return price;
//
// Ye return sirf setTimeout ke callback function ka return hai.
//
// searchPizza() ka return nahi hai.
//
// Isliye outer function ko price receive nahi hota.
//
// Yaad rakho:
//
// Inner function ka return automatically outer function ko
// return nahi hota.
//
// setTimeout callback ka return value bhi automatically
// searchPizza() ko receive nahi hota.

// ============================================================
// 8. ASYNCHRONOUS JAVASCRIPT - STEP 3
// ============================================================

// Ab problem solve karenge.
//
// Hume price 500 ko receive karna hai.
//
// Iske liye hum callback function ka use karenge.
//
// Step 1:
// searchPizza() ek callback parameter receive karega.
//
// Step 2:
// setTimeout ke andar pizza menu milne ke baad price banayenge.
//
// Step 3:
// callback1(price) ke through price ko doosre function tak bhejenge.
//
// Step 4:
// Jis jagah searchPizza() call hoga,
// wahan hum callback function define karenge.

function searchPizza(callback1) {
  // Ye message turant print hoga.
  console.log("Pizza searching .....");

  // Timer start hoga.
  setTimeout(function () {
    // 2 seconds ke aas-paas menu ready hoga.
    console.log("Here is the pizza Menu");

    // Pizza ka price variable banaya.
    let price = 500;

    // callback1 ko call kar rahe hain aur price pass kar rahe hain.
    //
    // Ab callback function ke parameter mein price ki value 500 jayegi.
    callback1(price);
  }, 2000);
}

// searchPizza() ko call kiya.
//
// Yahan anonymous function argument ke roop mein pass kiya hai.
//
// Is function ka parameter price hai.
// callback1(price) execute hone par is parameter mein 500 milega.

// searchPizza(function (price) {
//
//     // Ab price ke andar 500 available hai.
//     console.log(price);
//
// });
//
// OUTPUT:
//
// Pizza searching .....
// Here is the pizza Menu
// 500

// ============================================================
// 9. CALLBACK SE PRICE RECEIVE KAISE HUA?
// ============================================================
//
// Is code ko dekho:
//
// function searchPizza(callback1) {
//     callback1(500);
// }
//
// searchPizza(function (price) {
//     console.log(price);
// });
//
// Execution:
//
// 1. searchPizza() call hua.
// 2. Anonymous function argument ke roop mein pass hua.
// 3. searchPizza() ke callback1 parameter ne us function ko receive kiya.
// 4. callback1(500) execute hua.
// 5. Anonymous function ke price parameter mein 500 aaya.
// 6. console.log(price) ne 500 print kar diya.
//
// Ek simple example:
//
// callback1(500);
//
// Isko aise samajh sakte ho:
//
// function receivePrice(price) {
//     console.log(price);
// }
//
// receivePrice(500);
//
// Yahan callback1 bas us function ko refer kar raha hai
// jo humne argument mein pass kiya tha.

// ============================================================
// 10. ASYNCHRONOUS JAVASCRIPT - STEP 4
// ADD TO CART
// ============================================================

// Ab pizza menu milne ke baad pizza ko cart mein add karenge.
//
// Pehle searchPizza() complete hoga.
// Uske baad callback ke andar addToCart() call hoga.
//
// function searchPizza(callback1) {
//
//     console.log("Pizza searching .....");
//
//     setTimeout(function () {
//
//         console.log("Here is the pizza Menu");
//
//         let price = 500;
//
// Price callback ko bhej diya.
//         callback1(price);
//
//     }, 2000);
// }
//
//
// function addToCart() {
//
// Function call hote hi ye message print hoga.
//     console.log("Pizza Adding to cart...");
//
// 3 seconds ka timer start hoga.
//     setTimeout(function () {
//
// Timer complete hone ke baad ye message print hoga.
//         console.log("Pizza Add to cart");
//
//     }, 3000);
// }
//
//
// Sabse pehle pizza search hoga.
// searchPizza(function () {
//
// Menu milne ke baad addToCart() call hoga.
//     addToCart();
//
// });
//
// OUTPUT:
//
// Pizza searching .....
// Here is the pizza Menu
// Pizza Adding to cart...
// Pizza Add to cart
//
// Total approximate time: 5 seconds.
//
// 2 seconds pizza search.
// Uske baad 3 seconds cart mein add karne ke liye.

// ============================================================
// 11. ASYNCHRONOUS JAVASCRIPT - STEP 5
// PAYMENT
// ============================================================

// Ab complete Pizza Order flow banayenge.
//
// Order ka sequence:
//
// 1. searchPizza()
// 2. addToCart()
// 3. payment()
// 4. Pizza arrival message
//
// Ek step complete hone ke baad hi agla step start hoga.
//
// Iske liye callbacks ka use karenge.

function searchPizza(callback1) {
  // Function call hote hi ye message print hoga.
  console.log("Pizza searching .....");

  // 2 seconds ka timer start hoga.
  setTimeout(function () {
    // Timer complete hone ke baad menu mil jayega.
    console.log("Here is the pizza Menu");

    // Pizza ka price store kiya.
    let price = 500;

    // Price ko callback function ke through aage bhej diya.
    callback1(price);
  }, 2000);
}

function addToCart(callback2) {
  // Cart mein add karne ki process start.
  console.log("Pizza Adding to cart...");

  // 3 seconds ka timer start.
  setTimeout(function () {
    // Timer complete hone ke baad pizza cart mein add ho jayega.
    console.log("Pizza Add to cart");

    // Cart ka kaam complete hone ke baad next callback execute hoga.
    callback2();
  }, 3000);
}

function payment(price, callback3) {
  // Payment start hone ka message.
  // Price parameter mein searchPizza() se aaya hua 500 milega.
  console.log(`payemnt Initiated, Amount: ${price}`);

  // Payment process ke liye 4 seconds ka timer.
  setTimeout(function () {
    // Payment complete hone ka message.
    console.log(`payemnt completed, Amount: ${price}`);

    // Payment complete hone ke baad next callback execute hoga.
    callback3();
  }, 4000);
}

// ============================================================
// 12. COMPLETE PIZZA ORDER EXECUTION
// ============================================================

// Step 1:
// searchPizza() call hua.
//
// searchPizza() ko ek callback function pass kiya.
//
// Jab pizza menu mil jayega, searchPizza() callback1(price) execute karega.

searchPizza(function (price) {
  // Step 2:
  // Price receive hone ke baad addToCart() call hoga.
  //
  // price abhi 500 hai.
  //
  // addToCart() ko ek callback function pass kiya.

  addToCart(function () {
    // Step 3:
    // Jab pizza cart mein add ho jayega,
    // tab addToCart() ke andar callback2() execute hoga.
    //
    // Ab payment() call hoga.

    payment(price, function () {
      // Step 4:
      // Jab payment complete ho jayega,
      // tab payment() ke andar callback3() execute hoga.
      //
      // Iska matlab ab pizza order ka ye flow complete hai.

      console.log("Bass aa hee gaya hai pizza! ......");
    });
  });
});

// ============================================================
// 13. STEP 5 KA COMPLETE EXECUTION FLOW
// ============================================================
//
// Time 0 seconds:
// searchPizza() call hoga.
// "Pizza searching ....." print hoga.
// 2 seconds ka timer start hoga.
//
// Lagbhag 2 seconds:
// searchPizza() ka callback execute hoga.
// "Here is the pizza Menu" print hoga.
// price = 500 banega.
// callback1(price) execute hoga.
// addToCart() call hoga.
// "Pizza Adding to cart..." print hoga.
// 3 seconds ka timer start hoga.
//
// Lagbhag 5 seconds:
// addToCart() ka callback execute hoga.
// "Pizza Add to cart" print hoga.
// callback2() execute hoga.
// payment(500, callback3) call hoga.
// "payemnt Initiated, Amount: 500" print hoga.
// 4 seconds ka timer start hoga.
//
// Lagbhag 9 seconds:
// payment() ka callback execute hoga.
// "payemnt completed, Amount: 500" print hoga.
// callback3() execute hoga.
// "Bass aa hee gaya hai pizza! ......" print hoga.
//
// Total approximate time = 2 + 3 + 4 = 9 seconds.
//
// Note:
// Ye timings ideal example hain.
// Browser scheduling, main thread busy hone aur timer throttling
// ki wajah se actual execution thoda late ho sakta hai.

// ============================================================
// 14. EXPECTED OUTPUT
// ============================================================
//
// Pizza searching .....
// Here is the pizza Menu
// Pizza Adding to cart...
// Pizza Add to cart
// payemnt Initiated, Amount: 500
// payemnt completed, Amount: 500
// Bass aa hee gaya hai pizza! ......

// ============================================================
// 15. CALLBACK HELL KYA HOTA HAI?
// ============================================================
//
// Jab hum ek asynchronous operation ke callback ke andar
// doosra asynchronous operation call karte hain,
// aur uske andar teesra, phir chautha...
//
// Toh code dheere-dheere right side mein nested hota jata hai.
//
// Is tarah ke deeply nested callbacks ko Callback Hell kehte hain.
//
// Hamare Pizza Order example mein:
//
// searchPizza(function(price) {
//     addToCart(function() {
//         payment(price, function() {
//             console.log("Pizza aa gaya");
//         });
//     });
// });
//
// Yahan callbacks ek doosre ke andar hain.
//
// Chhote example mein samajhna easy hai,
// lekin bade project mein bahut zyada nesting hone par:
//
// 1. Code padhna mushkil ho sakta hai.
// 2. Debugging mushkil ho sakti hai.
// 3. Error handling complex ho sakti hai.
// 4. Code maintain karna difficult ho sakta hai.
//
// Callback Hell ko handle karne ke liye aage hum seekhenge:
//
// 1. Promises
// 2. Promise Chaining
// 3. async / await
//
// ============================================================
// END OF CALLBACK FUNCTION NOTES
// ============================================================
