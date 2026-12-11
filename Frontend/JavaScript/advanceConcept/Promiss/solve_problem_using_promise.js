
// ============================================================
// 1. PROMISE KYA HOTA HAI?
// ============================================================

// Promise JavaScript ka ek object hai.
//
// Promise future mein complete hone wale kisi operation ka result
// represent karta hai.
//
// Example:
// - Pizza search karna.
// - Server se data lana.
// - Database se information lana.
// - Payment process karna.
//
// In operations ko complete hone mein time lag sakta hai.
//
// Promise hume batata hai ki operation:
//
// 1. Abhi pending hai.
// 2. Successfully complete ho gaya.
// 3. Fail ho gaya.
//
// Promise ki 3 states hoti hain:
//
// PENDING   = Operation abhi chal raha hai.
// FULFILLED = Operation successfully complete ho gaya.
// REJECTED  = Operation fail ho gaya.
//
// Important:
// Ek Promise PENDING se FULFILLED ya REJECTED ho sakta hai.
// Ek baar settle hone ke baad uski state dobara change nahi hoti.


// ============================================================
// 2. SEARCH PIZZA FUNCTION
// ============================================================

function searchPizza() {

  // Yahan ek naya Promise object create karke return kar rahe hain.
  //
  // new Promise() ek constructor hai.
  //
  // Iske andar ek function diya jata hai,
  // jise Executor Function kehte hain.
  //
  // Executor Function ko JavaScript automatically call karti hai.
  //
  // Is function ko do parameters milte hain:
  //
  // resolve = Jab operation successful ho.
  // reject  = Jab operation fail ho.
  //
  // Dono parameters functions hote hain.

  return new Promise(function (resolve, reject) {

    // Promise create hote hi Executor Function turant execute hota hai.
    // Isliye ye message turant print hoga.
    console.log("Pizza searching .....");

    // setTimeout ek asynchronous timer API hai.
    //
    // 2000 milliseconds = 2 seconds.
    //
    // Timer complete hone ke baad iske andar wala callback
    // execute hone ke liye ready hoga.

    setTimeout(function () {

      // Pizza menu mil gaya.
      console.log("Here is the pizza Menu");

      // Pizza ka price store kiya.
      let price = 500;

      // resolve() Promise ko successful complete karta hai.
      //
      // resolve(price) ka matlab:
      // Promise successfully complete ho gaya
      // aur iska result 500 hai.
      //
      // Ab Promise FULFILLED state mein chala jayega.
      //
      // Is 500 ko aage .then() receive kar sakta hai.

      resolve(price);

    }, 2000);

  });

  // Important:
  // Neeche wali line comment hai:
  //
  // return p;
  //
  // Iski zaroorat nahi hai kyunki hum directly
  // new Promise() ko return kar rahe hain.
}


// ============================================================
// 3. ADD TO CART FUNCTION
// ============================================================

function addToCart(price) {

  // Ye function price parameter receive karta hai.
  //
  // Is price ko searchPizza() ke Promise se mila tha.
  //
  // Ab addToCart() bhi ek Promise return karega.

  return new Promise(function (resolve, reject) {

    // Cart mein pizza add karne ki process start.
    console.log("Pizza Adding to cart...");

    // 3000 milliseconds = 3 seconds.
    setTimeout(function () {

      // Pizza cart mein successfully add ho gaya.
      console.log("Pizza Add to cart");

      // resolve(price) se Promise successful ho jayega.
      //
      // Dhyan do:
      // Yahan hum price ko dobara resolve kar rahe hain.
      //
      // Iska fayda:
      // Agle .then() mein bhi price available rahega.
      //
      // Agar hum resolve() likhte,
      // toh next .then() ko undefined milta.

      resolve(price);

    }, 3000);

  });
}


// ============================================================
// 4. PAYMENT FUNCTION
// ============================================================

function payment(price) {

  // Payment function bhi Promise return kar raha hai.
  //
  // Isme price parameter receive ho raha hai.
  // Example: 500

  return new Promise(function (resolve, reject) {

    // Payment initiate hone ka message.
    // Yahan price ki value 500 hai.

    console.log(`payemnt Initiated, Amount: ${price}`);

    // Payment process ke liye 4000 milliseconds = 4 seconds.
    setTimeout(function () {

      // Ye variable decide karega ki payment successful hui ya nahi.
      //
      // true  = Payment successful.
      // false = Payment failed.

      let isPaymentSuccessful = true;

      // Check karenge payment successful hai ya nahi.

      if (isPaymentSuccessful) {

        // Payment successful hai.
        console.log(`payemnt completed, Amount: ${price}`);

        // resolve() Promise ko FULFILLED state mein bhejega.
        //
        // Yahan resolve() ke andar koi value nahi di.
        //
        // Isliye agle .then() ke callback ko
        // price nahi, undefined milega.

        resolve();

      } else {

        // Agar payment fail hoti hai,
        // toh reject() Promise ko REJECTED state mein bhejega.
        //
        // Error message aage .catch() receive karega.

        reject("Bhaiya payment feild");

      }

    }, 4000);

  });
}


// ============================================================
// 5. PROMISE KO CALL KARNA
// ============================================================

// searchPizza() ko call kiya.
//
// searchPizza() ek Promise return karta hai.
//
// Us Promise ko result variable mein store kiya.

let result = searchPizza();


// ============================================================
// 6. .THEN() - SUCCESSFUL RESULT RECEIVE KARNA
// ============================================================

// .then() Promise ke successful hone par callback execute karta hai.
//
// Iske andar hum ek function pass karte hain.
//
// Jab searchPizza() ka Promise resolve(price) karega,
// tab ye callback execute hoga.

result

  .then(function (price) {

    // Yahan price ke andar 500 milega.
    //
    // Kyunki searchPizza() ne resolve(price) kiya tha.
    //
    // resolve(500) ka data .then() ke price parameter mein aaya.

    console.log(price);

    // Ab addToCart(price) call kar rahe hain.
    //
    // addToCart(500) ek naya Promise return karega.
    //
    // Hum is Promise ko return kar rahe hain.
    //
    // Ye return bahut important hai.
    //
    // Isse agla .then() addToCart() ke Promise ke complete hone
    // ka wait karega.
    //
    // Agar return hata diya,
    // toh agla .then() addToCart() ke complete hone ka
    // wait nahi karega.

    return addToCart(price);

  })

  // ==========================================================
  // 7. SECOND .THEN() - ADD TO CART COMPLETE
  // ==========================================================

  .then(function (price) {

    // Ye tab execute hoga jab addToCart() ka Promise resolve hoga.
    //
    // addToCart() ne resolve(price) kiya tha.
    //
    // Isliye yahan bhi price = 500 milega.

    // Ab payment function call kar rahe hain.
    //
    // payment(price) ek Promise return karega.
    //
    // Is Promise ko return karna zaroori hai,
    // taaki agla .then() payment complete hone ka wait kare.

    return payment(price);

  })

  // ==========================================================
  // 8. THIRD .THEN() - PAYMENT COMPLETE
  // ==========================================================

  .then(function () {

    // Ye tab execute hoga jab payment() ka Promise
    // successfully resolve ho jayega.
    //
    // Payment function mein resolve() likha hai,
    // resolve ke andar koi value nahi di.
    //
    // Isliye yahan parameter nahi liya hai.

    console.log("Bass aa hee gaya hai pizza! ......");

  })

  // ==========================================================
  // 9. .CATCH() - ERROR HANDLE KARNA
  // ==========================================================

  .catch(function (err) {

    // Agar kisi bhi previous Promise mein rejection hota hai,
    // toh control yahan aa sakta hai.
    //
    // Example:
    // payment() mein isPaymentSuccessful = false.
    //
    // Tab reject("Bhaiya payment feild") execute hoga.
    //
    // Ye error message err parameter mein milega.

    console.log(err);

  });


// ============================================================
// 10. EXPECTED OUTPUT - PAYMENT SUCCESSFUL
// ============================================================
//
// Pizza searching .....
// (2 seconds baad)
// Here is the pizza Menu
// 500
// Pizza Adding to cart...
// (3 seconds baad)
// Pizza Add to cart
// payemnt Initiated, Amount: 500
// (4 seconds baad)
// payemnt completed, Amount: 500
// Bass aa hee gaya hai pizza! ......
//
// Total approximate time = 2 + 3 + 4 = 9 seconds.
//
// ============================================================
// 11. PAYMENT FAIL KARWANE KE LIYE
// ============================================================
//
// payment() function ke andar:
//
// let isPaymentSuccessful = false;
//
// Kar do.
//
// Ab payment fail hogi aur:
//
// reject("Bhaiya payment feild");
//
// Execute hoga.
//
// Uske baad .catch() execute hoga.
//
// Output ka ending:
//
// Pizza Add to cart
// payemnt Initiated, Amount: 500
// Bhaiya payment feild
//
// Payment failure ke case mein
// "Bass aa hee gaya hai pizza!" print nahi hoga.
