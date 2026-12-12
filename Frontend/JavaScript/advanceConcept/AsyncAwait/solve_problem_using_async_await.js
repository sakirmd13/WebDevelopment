
// ============================================================
// 1. TRY-CATCH KYA HOTA HAI?
// ============================================================

// try-catch ka use JavaScript mein errors ko handle karne ke liye hota hai.

// Real-life example:
// Socho tum pizza order kar rahe ho.
// 1. Pizza search karna hai.
// 2. Pizza cart mein add karna hai.
// 3. Payment karna hai.
// 4. Payment successful hone par pizza order complete hoga.

// Lekin beech mein koi problem aa sakti hai:
// - Pizza menu load nahi hua.
// - Cart mein pizza add nahi hua.
// - Payment fail ho gaya.

// Agar error aata hai toh hum nahi chahte ki poora program
// bina error handle kiye ruk jaye.

// Isliye try-catch use karte hain.

// TRY:
// Iske andar woh code likhte hain jahan error aa sakta hai.

// CATCH:
// Agar try ke andar error aata hai,
// toh control catch block mein chala jata hai.

// FINALLY:
// Ye success ho ya error, dono situations mein normal flow mein execute hota hai.
// Iska use cleanup jaise loading spinner band karne ke liye hota hai.

// Syntax:

// try {
//     // Yahan risky code likhte hain.
// } catch(error) {
//     // Yahan error handle karte hain.
// } finally {
//     // Yahan cleanup ka code likhte hain.
// }

// IMPORTANT:
// Promise reject hone par await us rejection ko error ki tarah throw karta hai.
// Isliye async function mein try-catch se Promise rejection handle kar sakte hain.


// ============================================================
// 2. SEARCH PIZZA FUNCTION
// ============================================================

function searchPizza() {

    // new Promise() ek naya Promise object create karta hai.
    // Ye Promise future mein pizza search ka result dega.

    return new Promise(function (resolve, reject) {

        // Ye executor function hai.
        // Promise create hote hi ye function turant execute hota hai.
        // Isliye ye console.log synchronous execute hoga.

        console.log("Pizza searching .....");

        // setTimeout browser/Node.js environment ka timer function hai.
        // Ye callback ko kam se kam 2 seconds baad execute hone ke liye schedule karta hai.
        // Iske dauran JavaScript doosra kaam kar sakti hai.

        setTimeout(function () {

            // 2 seconds ke baad ye callback execute hoga.
            console.log("Here is the pizza Menu");

            // Pizza ki price 500 rakhi hai.
            let price = 500;

            // resolve(price) Promise ko fulfilled kar dega.
            // Price 500 Promise ki fulfillment value ban jayegi.

            resolve(price);

        }, 2000);

    });

    // IMPORTANT:
    // Promise executor ke andar setTimeout lagaya gaya hai.
    // Promise tab tak pending rahega jab tak resolve ya reject call nahi hota.
}


// ============================================================
// 3. ADD TO CART FUNCTION
// ============================================================

function addToCart(price) {

    // Is function ko price argument chahiye.
    // Ye price pizza ki search function se aayegi.

    return new Promise(function (resolve, reject) {

        // Executor function turant execute hoga.
        console.log("Pizza Adding to cart...");

        // Pizza ko cart mein add karne ke liye 3 seconds ka timer.
        setTimeout(function () {

            // 3 seconds baad ye message print hoga.
            console.log("Pizza Add to cart");

            // resolve(price) Promise ko fulfilled karega.
            // Jo price function ko mili thi, wahi aage return hogi.

            resolve(price);

        }, 3000);

    });

    // IMPORTANT:
    // resolve(price) ke karan addToCart() ka Promise
    // fulfilled hoga aur uski value price hogi.
}


// ============================================================
// 4. PAYMENT FUNCTION
// ============================================================

function payment(price) {

    // Payment function ko bhi price chahiye.
    // Taaki payment ke samay correct amount show ho.

    return new Promise(function (resolve, reject) {

        // Payment process start hote hi ye message print hoga.
        console.log(`Payment Initiated, Amount: ${price}`);

        // Payment complete hone ke liye 4 seconds ka timer.
        setTimeout(function () {

            // Ye variable decide karega ki payment successful hai ya nahi.
            // true ka matlab payment successful.
            // false ka matlab payment fail.

            let isPaymentSuccessful = true;

            // Agar payment successful hai:
            if (isPaymentSuccessful) {

                // Payment successful hone ka message.
                console.log(`Payment completed, Amount: ${price}`);

                // resolve() Promise ko fulfilled kar dega.
                // Yahan humne koi value pass nahi ki.
                // Isliye fulfillment value undefined hogi.

                resolve();

            } else {

                // Agar payment fail hua:
                // reject() Promise ko rejected kar dega.

                reject("Bhaiya payment failed");

            }

        }, 4000);

    });

    // IMPORTANT:
    // Payment successful hone par resolve() call hoga.
    // Payment fail hone par reject() call hoga.
}


// ============================================================
// 5. TRY-CATCH KE SAATH ERROR HANDLING
// ============================================================

async function orderFood() {

    // async function hamesha Promise return karta hai.
    // Is function ke andar hum await use kar sakte hain.

    try {

        // STEP 1: PIZZA SEARCH

        let price = await searchPizza();

        // searchPizza() ek Promise return karta hai.
        // await us Promise ke result ka wait karega.
        // Jab Promise fulfilled hoga, price = 500 ho jayega.

        // IMPORTANT:
        // Jab tak searchPizza() ka Promise settle nahi hota,
        // orderFood() ka aage ka execution pause rahega.
        // Lekin poora JavaScript program block nahi hoga.


        // STEP 2: ADD TO CART

        await addToCart(price);

        // YAHAN TUMHARI ORIGINAL CODE MEIN GALTI THI:
        //
        // Tumne likha tha:
        // await addToCart()
        //
        // Lekin addToCart function ko price chahiye.
        // Isliye price pass karna zaroori hai.
        //
        // Sahi:
        // await addToCart(price)
        //
        // Agar price pass nahi karoge,
        // toh addToCart ke andar price ki value undefined hogi.
        //
        // Is example mein addToCart(price) ka fulfilled result
        // hum kisi variable mein store nahi kar rahe,
        // kyunki humein iski value aage use nahi karni.


        // STEP 3: PAYMENT

        await payment(price);

        // Payment function ko bhi price pass kar rahe hain.
        // Jab payment Promise fulfilled hoga,
        // tabhi next line execute hogi.
        //
        // Agar payment reject hua,
        // toh await rejection ko error ki tarah throw karega.
        // Control seedha catch block mein chala jayega.


        // STEP 4: ORDER COMPLETE

        console.log("Bass aa hee gaya hai pizza! ......");

        // Ye message sirf tab execute hoga
        // jab search, add to cart aur payment teeno successfully complete honge.

    } catch (error) {

        // Agar try block ke andar kisi bhi awaited Promise ne reject kiya,
        // toh control catch block mein aa jayega.

        // error ke andar rejection reason milega.
        console.log(error);

        // IMPORTANT:
        // Error catch hone ke baad try block ki remaining lines execute nahi hoti.
        // Isliye payment fail hone par pizza wala success message print nahi hoga.

    }

    // Is example mein finally nahi lagaya gaya hai.
    // Agar tumhe success ya failure dono cases mein koi kaam karna ho,
    // toh try-catch ke baad finally add kar sakte ho.
}


// ============================================================
// 6. ORDERFOOD FUNCTION CALL
// ============================================================

// Function declare karne se uska code execute nahi hota.
// Isliye orderFood() call karna zaroori hai.

orderFood();

// ============================================================
// 7. SUCCESSFUL PAYMENT KA EXPECTED OUTPUT
// ============================================================

// Tumhare code mein isPaymentSuccessful = true hai.
// Isliye expected output:

// Pizza searching .....
// Here is the pizza Menu
// Pizza Adding to cart...
// Pizza Add to cart
// Payment Initiated, Amount: 500
// Payment completed, Amount: 500
// Bass aa hee gaya hai pizza! ......

// Execution timing ka idea:
//
// Search Pizza : 2 seconds
// Add to Cart  : 3 seconds
// Payment      : 4 seconds
//
// Total waiting time: approximately 9 seconds.
//
// IMPORTANT:
// Ye 2 + 3 + 4 seconds isliye add ho rahe hain,
// kyunki humne teeno operations ko ek ke baad ek await kiya hai.


// ============================================================
// 8. AGAR PAYMENT FAIL HO JAYE TOH KYA HOGA?
// ============================================================

// payment() function mein:
//
// let isPaymentSuccessful = false;
//
// Kar doge toh reject() call hoga.

// Expected output:

// Pizza searching .....
// Here is the pizza Menu
// Pizza Adding to cart...
// Pizza Add to cart
// Payment Initiated, Amount: 500
// Bhaiya payment failed

// Payment failed hone par:
// 1. payment() ka Promise rejected hoga.
// 2. await payment(price) rejection ko throw karega.
// 3. Control catch block mein jayega.
// 4. console.log(error) failure message print karega.
// 5. Pizza success message execute nahi hoga.


// ============================================================
// 9. FINALLY KAB USE KARTE HAIN?
// ============================================================

// Agar tum success ya failure dono cases mein ek kaam karna chahte ho,
// toh finally use kar sakte ho.

// Example:

// async function orderFood() {
//     try {
//         let price = await searchPizza();
//         await addToCart(price);
//         await payment(price);
//
//         console.log("Pizza order successful!");
//
//     } catch (error) {
//         console.log(error);
//
//     } finally {
//         console.log("Pizza order process finished.");
//     }
// }

// finally mein aisa code likh sakte ho jo dono cases mein chahiye.
// Jaise loading spinner band karna, temporary resources clean karna,
// ya request process complete hone ka message dena.


// ============================================================
// 10. IMPORTANT REVISION
// ============================================================

// 1. try:
//    Risky code ko try ke andar likhte hain.

// 2. catch:
//    Error ya rejected Promise ko handle karta hai.

// 3. finally:
//    Normal try-catch flow mein success aur failure dono ke baad execute hota hai.

// 4. async:
//    Function ko Promise return karne wala banata hai.

// 5. await:
//    Promise settle hone tak current async function ka aage ka execution pause karta hai.

// 6. resolve:
//    Promise ko fulfilled karta hai.

// 7. reject:
//    Promise ko rejected karta hai.

// 8. setTimeout:
//    Callback ko delay ke baad execute hone ke liye schedule karta hai.

// 9. await searchPizza():
//    Search ka result aane ka wait karta hai.

// 10. await addToCart(price):
//     Pizza ko cart mein add hone ka wait karta hai.

// 11. await payment(price):
//     Payment complete ya fail hone ka wait karta hai.
