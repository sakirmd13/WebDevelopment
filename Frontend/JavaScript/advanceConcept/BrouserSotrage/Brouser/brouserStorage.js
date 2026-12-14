
// ============================================================
// 1. BROWSER STORAGE KYA HOTA HAI?
// ============================================================

// Browser Storage ek aisi facility hai jisme hum browser ke andar
// apne data ko store kar sakte hain.
//
// Example:
// 1. User ka naam.
// 2. User ki theme preference.
// 3. Login related information.
// 4. Shopping cart ka data.
// 5. Form ka temporary data.
//
// Browser Storage ka data browser ke andar save hota hai.
// Iske liye har baar server par request bhejne ki zaroorat nahi hoti.
//
// Browser Storage ke important types:
//
// 1. localStorage
// 2. sessionStorage
//
// Dono me data key-value pair ke form me store hota hai.
//
// Important:
// localStorage aur sessionStorage dono Web Storage API ka part hain.
// Ye JavaScript language ke core feature nahi hain.


// ============================================================
// 2. LOCAL STORAGE KYA HOTA HAI?
// ============================================================

// localStorage browser me data ko save karta hai.
//
// Iski important baatein:
//
// 1. Data browser close karne ke baad bhi normally save rehta hai.
// 2. Browser dobara open karne par bhi data mil sakta hai.
// 3. Data tab tak rahega jab tak manually remove na kiya jaye,
//    ya browser/site data clear na kiya jaye.
// 4. Same origin ke pages localStorage access kar sakte hain.
//
// Origin ka matlab:
// Protocol + Domain + Port
//
// Example:
// https://example.com
//
// Is origin ke andar alag pages same localStorage share kar sakte hain.


// ============================================================
// 3. setItem(key, value)
// ============================================================

// setItem() ka use localStorage me data save karne ke liye hota hai.
//
// Syntax:
// localStorage.setItem("key", "value");
//
// Key  = Data ko identify karne ka naam.
// Value = Jo actual data save karna hai.
//
// Important:
// Web Storage me key aur value dono string ke form me store hote hain.
//
// Example:
// "name"  -> Key
// "Sakir" -> Value


// Pehla data localStorage me save kar rahe hain.
let Storage = localStorage.setItem("num", "3");

// Yahan:
// "num" -> Key
// "3"   -> Value
//
// localStorage ke andar data save ho jayega.
//
// Important:
// setItem() koi meaningful result return nahi karta.
// Isliye Storage variable ke andar undefined milega.


// Dusra data save kar rahe hain.
let Storage1 = localStorage.setItem("num1", "6");

// Teesra data save kar rahe hain.
let Storage2 = localStorage.setItem("num2", "9");

// Ab localStorage me ye data available hai:
//
// num  = "3"
// num1 = "6"
// num2 = "9"


// ============================================================
// 4. getItem(key)
// ============================================================

// getItem() ka use localStorage se data read karne ke liye hota hai.
//
// Syntax:
// localStorage.getItem("key");
//
// Agar key mil gayi toh uski value return hogi.
// Agar key nahi mili toh null return hoga.

let result = localStorage.getItem("num");

// "num" key ki value read karke result variable me store hogi.
//
// result ki value:
// "3"
//
// Important:
// Value string hoti hai, number nahi.
//
// Agar tumhe number chahiye toh:
// Number(result) use kar sakte ho.

console.log(result);

// Output:
// 3
//
// Console me string "3" print hogi.


// ============================================================
// 5. key(index)
// ============================================================

// key() ka use localStorage me kisi index par available key ka naam
// pata karne ke liye hota hai.
//
// Syntax:
// localStorage.key(index);
//
// Index 0 se start hota hai.
// Index 0 = Pehli key.
// Index 1 = Dusri key.
// Index 2 = Teesri key.
//
// Important:
// Storage keys ka order guaranteed nahi hota.
// Isliye kisi specific key ko dhoondhne ke liye
// key(index) par depend nahi karna chahiye.

let result1 = localStorage.key("0");

// Index 0 par available key ka naam milega.

let result2 = localStorage.key("1");

// Index 1 par available key ka naam milega.

console.log(result1);
console.log(result2);

// Is example me aam taur par:
// num
// num1
//
// Lekin exact order par depend mat karna.


// ============================================================
// 6. removeItem(key)
// ============================================================

// removeItem() ka use localStorage se ek particular key delete karne
// ke liye hota hai.
//
// Syntax:
// localStorage.removeItem("key");
//
// Example:
// localStorage.removeItem("num");
//
// Isse sirf "num" key delete hogi.
// "num1" aur "num2" delete nahi honge.
//
// Important:
// removeItem() undefined return karta hai.
//
// let result3 = localStorage.removeItem("num");
// console.log(result3);
//
// Is example ko comment kiya gaya hai.
// Agar uncomment karoge toh "num" key delete ho jayegi.


// ============================================================
// 7. clear()
// ============================================================

// clear() ka use current origin ke localStorage ki sabhi keys
// aur values delete karne ke liye hota hai.
//
// Syntax:
// localStorage.clear();
//
// Example:
// localStorage.clear();
//
// Isse:
// num  delete
// num1 delete
// num2 delete
//
// Important:
// clear() bhi undefined return karta hai.
//
// let result4 = localStorage.clear();
// console.log(result4);
//
// Is example ko comment kiya gaya hai.
// Agar uncomment karoge toh current origin ka poora localStorage clear hoga.


// ============================================================
// 8. BUTTON CLICK EVENT - CLEAR LOCAL STORAGE
// ============================================================

// querySelector() HTML se element select karta hai.
//
// "#clear-local-storage" ka matlab:
// HTML me jis element ki id clear-local-storage hai,
// us element ko select karo.
//
// addEventListener() kisi event par function execute karta hai.
//
// "click" ka matlab button click hone par function execute hoga.

let btn = document
    .querySelector("#clear-local-storage")
    .addEventListener("click", () => {

        // Button click hote hi current origin ka localStorage clear hoga.
        localStorage.clear();

        // Dhyan do:
        // Is button se sessionStorage clear nahi hoga.
    });

// Important:
// addEventListener() undefined return karta hai.
// Isliye btn variable me button element nahi,
// balki undefined store hota hai.
//
// Agar button ko variable me store karna ho toh:
//
// let btn = document.querySelector("#clear-local-storage");
// btn.addEventListener("click", () => {
//     localStorage.clear();
// });


// ============================================================
// 9. BUTTON CLICK EVENT - ADD SESSION STORAGE
// ============================================================

// Is button ko HTML se select kar rahe hain.
// Click hone par sessionStorage me ek key-value pair save hoga.

let btn1 = document
    .querySelector("#add-session-storage")
    .addEventListener("click", () => {

        // sessionStorage me data save kar rahe hain.
        //
        // "session" -> Key
        // "item"    -> Value

        sessionStorage.setItem("session", "item");

    });

// Important:
// sessionStorage ka data current browser tab ke page session
// ke liye hota hai.
//
// Tab reload karne par data normally available rahega.
// Tab ya window close karne par uska page session end ho jata hai.


// ============================================================
// 10. JSON.stringify() KYA HOTA HAI?
// ============================================================

// localStorage aur sessionStorage sirf strings store karte hain.
//
// Lekin JavaScript me humare paas objects aur arrays bhi hote hain.
//
// Example:
// let user = {
//     name: "Sakir",
//     age: 24
// };
//
// Agar hum object ko directly localStorage me save karenge,
// toh object ka useful structure preserve nahi hoga.
//
// Isliye JSON.stringify() ka use karte hain.
//
// JSON.stringify() JavaScript value ko JSON string me convert karta hai.
//
// Syntax:
// JSON.stringify(value);
//
// Example:

let user = {
    name: "Sakir",
    age: 24
};

// Object ko JSON string me convert kar rahe hain.
let userString = JSON.stringify(user);

// Ab userString ek string hai.
//
// Output:
// {"name":"Sakir","age":24}

console.log(userString);

// Ab is JSON string ko localStorage me save kar sakte hain.
localStorage.setItem("user", userString);

// Short method:
//
// localStorage.setItem("user", JSON.stringify(user));


// ============================================================
// 11. JSON.parse() KYA HOTA HAI?
// ============================================================

// JSON.parse() JSON string ko JavaScript value me convert karta hai.
//
// Agar JSON string object represent karti hai,
// toh JavaScript object milega.
//
// Syntax:
// JSON.parse(jsonString);
//
// Example:

// localStorage se user ki JSON string read kar rahe hain.
let storedUser = localStorage.getItem("user");

// JSON string ko JavaScript object me convert kar rahe hain.
let userObject = JSON.parse(storedUser);

// Ab hum object ki properties access kar sakte hain.
console.log(userObject.name);
console.log(userObject.age);

// Output:
// Sakir
// 24
//
// Important:
// JSON.parse() ko invalid JSON string doge toh error aayega.
// Agar getItem() null return kare aur usko parse karoge,
// toh JSON.parse(null) ka result null hota hai.
// Lekin missing data ko handle karna achhi practice hai.


// ============================================================
// 12. API KYA HOTA HAI?
// ============================================================

// API ka full form hai Application Programming Interface.
//
// Simple example:
//
// Maan lo tum ek restaurant me gaye.
// Tum waiter ko order dete ho.
// Waiter tumhara order kitchen tak pahunchata hai.
// Kitchen food banata hai.
// Waiter tumhare paas food lekar aata hai.
//
// Yahan waiter ek messenger ki tarah kaam kar raha hai.
//
// Programming me API bhi ek interface ki tarah kaam karta hai.
// Ek application doosri application ya server se data mang sakti hai.
//
// Example:
// GitHub API se kisi user ki public profile information mangna.


// ============================================================
// 13. URL KYA HOTA HAI?
// ============================================================

// URL ka full form Uniform Resource Locator hai.
//
// URL kisi resource ka address hota hai.
//
// Example:
// https://api.github.com/users/nishantsaini2331
//
// Is URL ke parts:
//
// https://
// Protocol hai.
//
// api.github.com
// Domain hai.
//
// /users/nishantsaini2331
// API endpoint/path hai.
//
// Endpoint ek specific resource ya operation ko identify karta hai.


// ============================================================
// 14. HTTP AUR HTTPS
// ============================================================

// HTTP ka full form Hypertext Transfer Protocol hai.
//
// HTTPS ka full form HTTP Secure hai.
//
// Dono ka use client aur server ke beech communication ke liye hota hai.
//
// HTTPS me TLS encryption ka use hota hai,
// jo communication ko transit me protect karta hai.
//
// Real applications me HTTPS use karna chahiye.


// ============================================================
// 15. XML KYA HOTA HAI?
// ============================================================

// XML ka full form Extensible Markup Language hai.
//
// XML data ko structured format me represent karne ka ek tareeka hai.
//
// Example:
//
// <user>
//     <name>Sakir</name>
//     <age>24</age>
// </user>
//
// XML ek data format hai.
// Ye API request bhejne ka method nahi hai.
//
// Purane JavaScript AJAX examples me XMLHttpRequest ka use hota tha.
// Uska naam XML se aaya hai, lekin ye JSON aur text data bhi handle
// kar sakta hai.


// ============================================================
// 16. OLD METHOD - XMLHttpRequest (AJAX)
// ============================================================

// XMLHttpRequest browser ka ek Web API hai.
//
// Iska use server se data request karne ke liye hota hai.
//
// AJAX ka full form Asynchronous JavaScript and XML hai.
//
// AJAX ka matlab:
// Page ko poora reload kiye bina server se data mangna
// aur JavaScript se us data ko handle karna.
//
// Step 1:
// XMLHttpRequest ka object create kar rahe hain.

let xhttp = new XMLHttpRequest();


// Step 2:
// onreadystatechange event handler set kar rahe hain.
//
// readyState change hone par ye function execute hota hai.
//
// readyState ki values:
//
// 0 = UNSENT
// 1 = OPENED
// 2 = HEADERS_RECEIVED
// 3 = LOADING
// 4 = DONE
//
// Important:
// Response tabhi use karna chahiye jab readyState 4 ho.
// Sirf readyState 4 check karna kaafi nahi hai;
// HTTP status bhi check karna chahiye.

xhttp.onreadystatechange = function () {

    // readyState 4 ka matlab request complete ho chuki hai.
    if (xhttp.readyState === 4) {

        // status 200 ka matlab HTTP request successful hai.
        if (xhttp.status === 200) {

            // responseText server se aaya hua raw text hai.
            let data = xhttp.responseText;

            // GitHub API JSON text return karti hai.
            console.log(data);

            // Agar JavaScript object chahiye toh:
            // let userData = JSON.parse(data);
            // console.log(userData);

        } else {

            // Agar HTTP response successful nahi hai,
            // toh status code aur error information dekh sakte hain.
            console.log("Request failed:", xhttp.status);
        }
    }
};


// Step 3:
// open() request ko configure karta hai.
//
// open(method, URL, asynchronous)
//
// GET = Server se data read karna.
// URL = Kis endpoint se data mangna hai.
// true = Asynchronous request.
//
// Asynchronous ka matlab:
// JavaScript baaki kaam karti rahegi.
// Response aane par callback execute hoga.

xhttp.open(
    "GET",
    "https://api.github.com/users/nishantsaini2331",
    true
);


// Step 4:
// send() request server ko bhejta hai.
xhttp.send();


// ============================================================
// 17. NEW METHOD - fetch()
// ============================================================

// fetch() modern JavaScript me HTTP request bhejne ka method hai.
//
// fetch() ek Promise return karta hai.
//
// Syntax:
//
// fetch(URL)
//     .then(response => response.json())
//     .then(data => console.log(data))
//     .catch(error => console.log(error));
//
// Step 1:
// fetch() GitHub API ko GET request bhej raha hai.
//
// Step 2:
// Server ka response aane par pehla .then() execute hoga.
//
// Step 3:
// response.json() response body ko JSON ke roop me parse karta hai.
// Ye khud bhi ek Promise return karta hai.
//
// Step 4:
// Doosra .then() parsed JavaScript data receive karega.
//
// Important:
// fetch() HTTP 404 ya 500 status par automatically reject nahi hota.
// Network error jaise cases me Promise reject ho sakta hai.
// Isliye response.ok check karna chahiye.

fetch("https://api.github.com/users/nishantsaini2331")

    .then((response) => {

        // response.ok true hoga jab HTTP status 200-299 ke beech hoga.
        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        // JSON response ko JavaScript value me convert kar rahe hain.
        return response.json();

    })

    .then((data) => {

        // Ab data ek JavaScript object hai.
        console.log(data);

    })

    .catch((error) => {

        // Network error, JSON parsing error ya upar throw kiya gaya
        // HTTP error yahan handle ho sakta hai.
        console.log(error);

    });


// ============================================================
// 18. FETCH WITH ASYNC / AWAIT
// ============================================================

// fetch() ko async/await ke saath bhi use kar sakte hain.
//
// async function:
// Function hamesha Promise return karta hai.
//
// await:
// Current async function ko Promise settle hone tak pause karta hai.
// Baaki JavaScript execution block nahi hota.


// getUser() ek async function hai.
// userName parameter ki default value di gayi hai.
//
// Agar function ko bina argument call karoge,
// toh default username "nishantsaini2331" use hoga.

async function getUser(userName = "nishantsaini2331") {

    // Step 1:
    // GitHub API ka URL bana rahe hain.
    //
    // Template literal ke andar ${userName} ki value insert hogi.
    //
    // Example:
    // https://api.github.com/users/nishantsaini2331

    const response = await fetch(
        `https://api.github.com/users/${userName}`
    );

    // Step 2:
    // fetch() se response milne ka wait kar rahe hain.
    //
    // Dhyan do:
    // response abhi parsed user object nahi hai.
    // Ye Response object hai.

    // Step 3:
    // response.json() response body ko parse karta hai.
    // Iska result bhi Promise hota hai.
    // await us Promise ke result ka wait karega.

    const data = await response.json();

    // Step 4:
    // Ab data me parsed JavaScript object available hai.
    console.log(data);
}


// Function ko call kar rahe hain.
getUser();

// Kisi doosre username ke liye:
// getUser("octocat");


// Important improvement:
//
// Upar wale getUser() me HTTP error status aur network error
// handle karne ke liye try/catch aur response.ok add karna chahiye.
//
// Example:
//
// async function getUser(userName = "nishantsaini2331") {
//     try {
//         const response = await fetch(
//             `https://api.github.com/users/${userName}`
//         );
//
//         if (!response.ok) {
//             throw new Error("HTTP Error: " + response.status);
//         }
//
//         const data = await response.json();
//         console.log(data);
//
//     } catch (error) {
//         console.log("Error:", error.message);
//     }
// }
//
// Is version me network error, HTTP error aur JSON parsing error
// handle kiye ja sakte hain.
