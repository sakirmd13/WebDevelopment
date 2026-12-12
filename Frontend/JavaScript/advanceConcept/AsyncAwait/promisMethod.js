
// ============================================================
// 1. PROMISE.all() KYA HOTA HAI?
// ============================================================

// Promise.all() ka use tab hota hai jab hume multiple Promises
// ko ek saath execute karna ho aur sabhi ke complete hone ka wait karna ho.

// Iska simple rule:
// 1. Sabhi Promises fulfilled hone chahiye.
// 2. Sabhi fulfilled hue toh ek array me sabhi values milengi.
// 3. Ek bhi Promise reject hua toh Promise.all() reject ho jayega.
// 4. Baaki Promises automatically cancel nahi hote.

// YouTube Example:
// Maan lo tum YouTube par ek video upload kar rahe ho.
// Video upload karne ke liye 3 kaam hain:
//
// 1. Video file upload karna.
// 2. Thumbnail upload karna.
// 3. Video details save karna.
//
// Tum chahte ho ki teeno kaam successful hone ke baad hi
// tumhe final success result mile.
//
// Yahan Promise.all() use kar sakte ho.


// ------------------------------------------------------------
// EXAMPLE 1: NORMAL PROMISES
// ------------------------------------------------------------

// function fun1() {
//   return Promise.resolve("fun1");
// }

// function fun2() {
//   return Promise.resolve("fun2");
// }

// function fun3() {
//   return Promise.resolve("fun3");
// }

// function fun4() {
//   return Promise.reject("Reject ho gaya yaar main tho");
// }


// ------------------------------------------------------------
// CASE 1: SABHI PROMISES FULFILLED
// ------------------------------------------------------------

// let result = Promise.all([fun1(), fun2(), fun3()]);

// Yahan kya ho raha hai?
//
// Step 1:
// fun1() call hoga aur fulfilled Promise return karega.
//
// Step 2:
// fun2() call hoga aur fulfilled Promise return karega.
//
// Step 3:
// fun3() call hoga aur fulfilled Promise return karega.
//
// Step 4:
// Teeno Promises Promise.all() ko array ke andar milenge.
//
// Step 5:
// Promise.all() teeno Promises ke result ka wait karega.
//
// Step 6:
// Teeno successful hone ke baad Promise.all() bhi fulfilled hoga.
//
// Final result:
// ["fun1", "fun2", "fun3"]
//
// Important:
// Promise.all() result array me values ka order input array ke
// order ke according rakhta hai, completion order ke according nahi.
//
// console.log(result) karoge toh Promise ka current state dikhega.
// Agar Promise abhi settle nahi hua hai toh pending dikh sakta hai.
// Console me Promise ka representation browser aur Node.js ke
// according alag ho sakta hai.
//
// Result ki value dekhne ke liye .then() use karte hain.

// result.then((data) => {
//   console.log(data);
// });


// ------------------------------------------------------------
// CASE 2: EK PROMISE REJECT HO GAYA
// ------------------------------------------------------------

// let resultFun1 = Promise.all([fun1(), fun2(), fun3(), fun4()]);

// Yahan kya ho raha hai?
//
// fun1() -> Fulfilled
// fun2() -> Fulfilled
// fun3() -> Fulfilled
// fun4() -> Rejected
//
// Promise.all() ka rule hai ki ek bhi Promise reject hua
// toh Promise.all() bhi reject ho jayega.
//
// .then() ka success callback execute nahi hoga.
// .catch() ka error callback execute hoga.

// resultFun1
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// Output:
// Reject ho gaya yaar main tho


// ============================================================
// 2. PROMISE.all() WITH setTimeout()
// ============================================================

// Ab hum setTimeout() ke through asynchronous Promises samjhenge.
//
// setTimeout() ek callback ko baad me execute karne ke liye
// schedule karta hai.
//
// Is example me humne delay nahi diya hai.
// Isliye delay 0 milliseconds maana jayega.
// Lekin callback turant execute nahi hota.

function fun5() {
  // Ek naya Promise create kar rahe hain.
  return new Promise((resolve, reject) => {

    // setTimeout() callback ko baad me execute karne ke liye schedule karega.
    setTimeout(() => {

      // resolve() Promise ko fulfilled kar dega.
      // "fun5" is Promise ki fulfilled value hai.
      resolve("fun5");

    });
  });
}

function fun6() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("fun6");
    });
  });
}

function fun7() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("fun7");
    });
  });
}

function fun8() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("fun8");
    });
  });
}


// Ab chaaron functions ko call karke Promise.all() me pass kar rahe hain.

let resultFun2 = Promise.all([fun5(), fun6(), fun7(), fun8()]);

// .then() tab execute hoga jab Promise.all() fulfilled ho jayega.
// data ke andar sabhi Promises ki values ek array me milengi.

resultFun2
  .then((data) => {
    console.log(data);
  })

  // Agar inme se koi bhi Promise reject hua toh catch execute hoga.
  .catch((error) => {
    console.log(error);
  });

// Expected Output:
// ["fun5", "fun6", "fun7", "fun8"]
//
// Execution ko samjho:
//
// 1. fun5() call hua.
// 2. fun5() ne Promise return kiya aur setTimeout schedule kiya.
// 3. fun6() call hua aur usne bhi Promise return kiya.
// 4. fun7() call hua aur usne bhi Promise return kiya.
// 5. fun8() call hua aur usne bhi Promise return kiya.
// 6. Promise.all() in sabhi Promises ka wait karega.
// 7. Sabhi setTimeout callbacks execute honge.
// 8. Sabhi Promises fulfilled hone ke baad .then() execute hoga.
//
// Important:
// Promise.all() values ko input order me return karta hai.
// Isliye result me fun5, fun6, fun7, fun8 isi order me milenge.


// ============================================================
// 3. PROMISE.allSettled() KYA HOTA HAI?
// ============================================================

// Promise.allSettled() bhi multiple Promises ko handle karta hai.
//
// Lekin Promise.all() aur Promise.allSettled() me difference hai.
//
// Promise.all():
// Ek Promise reject hua toh poora Promise.all() reject ho jata hai.
//
// Promise.allSettled():
// Koi Promise fulfilled ho ya rejected, dono ka result deta hai.
//
// Iska rule:
//
// 1. Sabhi Promises ke settle hone ka wait karta hai.
// 2. Har Promise ka status batata hai.
// 3. Fulfilled Promise ke liye value deta hai.
// 4. Rejected Promise ke liye reason deta hai.
// 5. Ek Promise reject hone par bhi allSettled() reject nahi hota.
//
// YouTube Example:
//
// Maan lo tum 4 videos upload kar rahe ho.
//
// Video 1 -> Upload successful.
// Video 2 -> Upload successful.
// Video 3 -> Upload failed.
// Video 4 -> Upload successful.
//
// Tumhe har video ka status dekhna hai.
// Yahan Promise.allSettled() use kar sakte ho.

function fun9() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      // Promise fulfilled hoga.
      resolve("fun9");

    });
  });
}

function fun10() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("fun10");
    });
  });
}

function fun11() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("fun11");
    });
  });
}

function fun12() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      // Promise rejected hoga.
      reject("fun12");

    });
  });
}


// Chaaron Promises ko ek array me pass kar rahe hain.

let resultFun3 = Promise.allSettled([fun9(), fun10(), fun11(), fun12()]);

resultFun3
  .then((data) => {

    // data ke andar sabhi Promises ke status aur result honge.
    console.log(data);

  })
  .catch((error) => {

    // Is example me catch execute nahi hoga.
    // Kyunki Promise.allSettled() individual rejection ki wajah se
    // khud reject nahi hota.

    console.log(error);
  });

// Expected Output:
//
// [
//   { status: "fulfilled", value: "fun9" },
//   { status: "fulfilled", value: "fun10" },
//   { status: "fulfilled", value: "fun11" },
//   { status: "rejected", reason: "fun12" }
// ]
//
// Ab output ko samjho:
//
// Pehla object:
// status: "fulfilled"
// Matlab fun9() successful hua.
// value: "fun9"
// Matlab successful result "fun9" hai.
//
// Chautha object:
// status: "rejected"
// Matlab fun12() fail hua.
// reason: "fun12"
// Matlab reject hone ka reason "fun12" hai.
//
// Important:
// Fulfilled result me value property hoti hai.
// Rejected result me reason property hoti hai.


// ============================================================
// 4. PROMISE.race() KYA HOTA HAI?
// ============================================================

// Promise.race() multiple Promises me se sabse pehle SETTLE hone
// wale Promise ka result deta hai.
//
// Settle ka matlab:
// 1. Fulfilled hona.
// 2. Rejected hona.
//
// Iska rule:
//
// 1. Multiple Promises ko ek saath pass karte hain.
// 2. Jo Promise sabse pehle settle hoga, uska result milega.
// 3. Pehla Promise fulfilled hua toh race fulfilled hoga.
// 4. Pehla Promise rejected hua toh race rejected hoga.
//
// YouTube Example:
//
// Maan lo YouTube ek video ko 3 alag servers se check kar raha hai.
//
// Server 1 -> 5 seconds.
// Server 2 -> 2 seconds.
// Server 3 -> 4 seconds.
//
// Tumhe sabse pehle response dene wale server ka result chahiye.
// Yahan Promise.race() use kar sakte ho.
//
// Important:
// Promise.race() first successful Promise nahi dekhta.
// Ye first settled Promise dekhta hai.

function fun13() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      // Promise fulfilled hoga.
      resolve("fun13");

    });
  });
}

function fun14() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("fun14");
    });
  });
}

function fun15() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("fun15");
    });
  });
}

function fun16() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      // Promise rejected hoga.
      reject("fun16");

    });
  });
}


// Chaaron Promises ko Promise.race() me pass kar rahe hain.

let resultFun4 = Promise.race([fun13(), fun14(), fun15(), fun16()]);

resultFun4
  .then((data) => {

    // Sabse pehle fulfilled Promise ka result yahan aayega,
    // agar race ka pehla settled Promise fulfilled hua.

    console.log(data);

  })
  .catch((error) => {

    // Agar sabse pehle settled Promise rejected hua,
    // toh uska rejection reason yahan aayega.

    console.log(error);
  });

// Expected Output:
// fun13
//
// Kyun?
// 1. Chaaron functions call hue.
// 2. Chaaron setTimeout callbacks schedule hue.
// 3. Sabhi callbacks ka delay 0 milliseconds hai.
// 4. Is example me callbacks registration order me execute honge.
// 5. fun13() sabse pehle resolve hoga.
// 6. Isliye Promise.race() fulfilled ho jayega.
//
// Tumhare original code me yahan ek mistake thi:
//
// Tumne resultFun4 banaya tha.
// Lekin neeche resultFun3 par .then() lagaya tha.
//
// resultFun3 Promise.allSettled() ka result tha.
// Race ka result dekhne ke liye resultFun4 use karna zaroori hai.
//
// Important:
// Promise.race() baaki Promises ko cancel nahi karta.


// ============================================================
// 5. PROMISE.any() KYA HOTA HAI?
// ============================================================

// Promise.any() multiple Promises me se sabse pehle FULFILLED
// hone wale Promise ka result deta hai.
//
// Iska rule:
//
// 1. Multiple Promises ko ek saath pass karte hain.
// 2. Jo Promise sabse pehle fulfilled hoga, uska result milega.
// 3. Agar koi Promise reject ho gaya toh any() turant reject nahi hota.
// 4. Ye doosre Promises ke successful hone ka wait karta hai.
// 5. Agar sabhi Promises reject ho gaye toh any() reject hota hai.
//
// YouTube Example:
//
// Maan lo tum ek video ko 4 alag servers se download kar rahe ho.
//
// Server 1 -> Failed.
// Server 2 -> Failed.
// Server 3 -> Successful.
// Server 4 -> Successful.
//
// Tumhe kisi bhi ek server se successful result chahiye.
// Yahan Promise.any() use kar sakte ho.
//
// Important:
// Promise.any() first fulfilled Promise dekhta hai.
// Promise.race() first settled Promise dekhta hai.

function fun17() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      // Promise fulfilled hoga.
      resolve("fun17");

    });
  });
}

function fun18() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("fun18");
    });
  });
}

function fun19() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("fun19");
    });
  });
}

function fun20() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {

      // Promise rejected hoga.
      reject("fun20");

    });
  });
}


// Chaaron Promises ko Promise.any() me pass kar rahe hain.

let resultFun5 = Promise.any([fun17(), fun18(), fun19(), fun20()]);

resultFun5
  .then((data) => {

    // Jo Promise sabse pehle fulfilled hoga,
    // uski value yahan milegi.

    console.log(data);

  })
  .catch((error) => {

    // Agar sabhi Promises reject ho gaye,
    // toh yahan AggregateError milega.

    console.log(error);

    // AggregateError ke andar sabhi rejection reasons hote hain.
    // Unhe dekhne ke liye error.errors use kar sakte hain.

    console.log(error.errors);
  });

// Expected Output:
// fun17
//
// Kyun?
// 1. Chaaron functions call hue.
// 2. Chaaron setTimeout callbacks schedule hue.
// 3. Is example me sabhi ka delay 0 milliseconds hai.
// 4. Registration order ke according fun17() pehle resolve hoga.
// 5. Promise.any() ko pehla fulfilled result mil jayega.
// 6. Isliye .then() execute hoga.
//
// Agar chaaron Promises reject ho jaate:
// .catch() execute hota.
// Error ka type AggregateError hota.
// error.errors me sabhi rejection reasons milte.


// ============================================================
// 6. CHHAARO PROMISE METHODS KA FINAL DIFFERENCE
// ============================================================

// Promise.all()
//
// Sabhi Promises successful hone chahiye.
// Ek bhi reject hua toh Promise.all() reject ho jayega.
//
// Promise.allSettled()
//
// Sabhi Promises ke complete hone ka wait karta hai.
// Fulfilled aur rejected dono ka result deta hai.
//
// Promise.race()
//
// Sabse pehle settle hone wale Promise ka result deta hai.
// Fulfilled ya rejected, dono me se kuch bhi ho sakta hai.
//
// Promise.any()
//
// Sabse pehle fulfilled hone wale Promise ka result deta hai.
// Rejected Promises ko ignore karke successful result ka wait karta hai.


// ============================================================
// 7. YAAD RAKHNE KI TRICK
// ============================================================

// all        = Sabhi successful hone chahiye.
// allSettled = Sabhi ka status chahiye.
// race       = Sabse pehle settle kaun hua?
// any        = Sabse pehle successful kaun hua?
