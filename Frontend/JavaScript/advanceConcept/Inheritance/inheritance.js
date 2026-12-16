
// ============================================================
// INHERITANCE
// ============================================================

// E-commerce website ka example lekar Inheritance samjhenge.

// Hamare paas alag-alag users hain:
// 1. User
// 2. Customer
// 3. Seller
// 4. Admin
// 5. PremiumCustomer

// In sabhi ke kuch common features hain:
// - Login()
// - Logout()

// Lekin sabhi ke apne alag features bhi hain:
// - Customer: buyProduct(), addToCart(), showCartItems()
// - Seller: addProduct()
// - Admin: hideProduct()
// - PremiumCustomer: disCount()

// ============================================================
// LIFE ME 3 SAWAL HAMESHA YAAD RAKHNA
// ============================================================

// 1. KYA?
//    Koi concept ya property kya hai?

// 2. KYU?
//    Hamein uski zarurat kyu hai?

// 3. KAISE?
//    Wo internally kaise kaam karta hai?

// ============================================================
// EXAMPLE 1
// ============================================================

// Is example mein hum dekhenge ki Inheritance use karte waqt
// kya problem aa sakti hai.

// Parent class
// User ek parent class hai.
// Isme wo properties aur methods hain jo sabhi users ke common hain.

// class User {
//   constructor(name, email) {
//     this.name=name,
//     this.email=email
//   }

//   Login() {
//     console.log("Login")
//   }

//   Logout() {
//     console.log("LogOut")
//   }
// }

// ============================================================
// EXTENDS METHOD
// ============================================================

// KYA HAI?
// extends keyword ka use ek class ko dusri class se inherit
// karwane ke liye hota hai.

// KYU USE KARTE HAIN?
// Taaki child class parent class ki properties aur methods
// ko reuse kar sake.

// KAISE KAAM KARTA HAI?
// Customer class, User class ko inherit kar rahi hai.
// Iska matlab Customer ko User ke common features mil sakte hain.

// Child class
// class Customer extends User {

//   constructor(name, email) {

    // YAHAN PROBLEM HAI:

    // ReferenceError:
    // Must call super constructor in derived class before
    // accessing 'this' or returning from derived constructor

    // KYA PROBLEM HAI?
    // Jab koi class kisi dusri class ko extends karti hai,
    // to uske constructor mein this use karne se pehle
    // super() call karna compulsory hota hai.

    // KYU?
    // Kyunki parent class User ka constructor pehle execute
    // hona chahiye, taaki inherited object initialize ho sake.

    // KAISE FIX HOGA?
    // super(name, email) call karna hoga.
    // Isse parent User ka constructor execute hoga.
//
//     this.name = name;
//     this.email = email;
//   }

//   buyProduct() {
//     console.log("buy Product")
//   }

//   addToCart() {
//     console.log("Add to cart")
//   }

//   showCartItems() {
//     console.log("Show cart items")
//   }

  // YAHAN EK AUR IMPORTANT CONCEPT HAI:
//
  // Parent User class mein Login() method already hai.
  // Lekin Customer class mein bhi Login() method bana diya.
//
  // Isko Method Overriding kehte hain.
//
  // Child class mein same naam ka method banane par
  // child class ka method parent class ke method ko override
  // kar deta hai.
//
  // YAHAN Login() EMPTY HAI.
  // Isliye c1.Login() call karne par parent ka Login()
  // execute nahi hoga. Child ka empty Login() execute hoga.
//
//   Login() {}

  // Logout() ke saath bhi same situation hai.
  // Ye parent ke Logout() ko override kar raha hai.
//
//   Logout() {}
// }

// class Seller extends User {

//   constructor(name, email) {

    // YAHAN BHI SAME PROBLEM HAI.
    // Seller ne User ko extends kiya hai.
    // Isliye this use karne se pehle super() call karna hoga.

//     this.name = name;
//     this.email = email;
//   }

//   addProduct() {
//     console.log("Add to product")
//   }

//   // Ye parent ke Login() ko override kar raha hai.
//   Login() {}

//   // Ye parent ke Logout() ko override kar raha hai.
//   Logout() {}
// }

// class Admin extends User {

//   constructor(name, email) {

    // YAHAN BHI super() MISSING HAI.
    // Derived class ke constructor mein this use karne se
    // pehle super() call karna zaruri hai.

//     this.name = name;
//     this.email = email;
//   }

//   hideProduct() {
//     console.log("Hide Product")
//   }

  // Parent ke Login() ko override kar raha hai.
//   Login() {}

  // Parent ke Logout() ko override kar raha hai.
//   Logout() {}
// }

// const c1 = new Customer("sakir", "mds079@gmail.com");

// Customer ka object create karte waqt constructor execute hoga.
// Lekin constructor mein super() se pehle this use ho raha hai.
// Isliye ReferenceError aayega.

// console.log(c1);

// c1.Login()
// c1.Logout()

// ============================================================
// EXAMPLE 2
// ============================================================

// Ab hum super() ka use samjhenge.

// class User {
//   constructor(name, email) {
//     this.name=name,
//     this.email=email
//   }

//   Login() {
//     console.log("Login")
//   }

//   Logout() {
//     console.log("LogOut")
//   }
// }

// Extends method
// Child class

// class Customer extends User {

//   constructor(name, email) {

    // super() KYA HOTA HAI?
    // super() ek special keyword hai jo child class ke
    // constructor se parent class ke constructor ko call karta hai.

    // super() KYU USE KARTE HAIN?
    // Taaki parent class ki properties initialize ho sakein
    // aur child class ko common properties dobara likhni na padein.

    // super() KAISE KAAM KARTA HAI?
    // super(name, email) call karne par User ka constructor
    // execute hota hai aur name aur email initialize hote hain.
//
//     super(name, email)
//   }

//   buyProduct() {
//     console.log("buy Product")
//   }

//   addToCart() {
//     console.log("Add to cart")
//   }

//   showCartItems() {
//     console.log("Show cart items")
//   }

  // Ye methods parent ke methods ko override kar rahe hain.
  // Empty hone ki wajah se parent wale methods execute nahi honge.
//   Login() {}

//   Logout() {}
// }

// class Seller extends User {

//   constructor(name, email) {

    // YAHAN ABHI BHI PROBLEM HAI.
    // Seller bhi User ko extend kar raha hai.
    // Lekin yahan super() call nahi kiya gaya.

    // Isliye this access karne par ReferenceError aayega.

//     this.name = name;
//     this.email = email;
//   }

//   addProduct() {
//     console.log("Add to product")
//   }

//   Login() {}

//   Logout() {}
// }

// class Admin extends User {

//   constructor(name, email) {

    // YAHAN BHI super() MISSING HAI.
    // Admin bhi User ki child class hai.
    // Isliye this se pehle super() zaruri hai.

//     this.name = name;
//     this.email = email;
//   }

//   hideProduct() {
//     console.log("Hide Product")
//   }

//   Login() {}

//   Logout() {}
// }

// const c2 = new Customer("sakir", "mds079@gmail.com");

// Customer constructor mein super(name, email) hai.
// Isliye parent User constructor execute hoga.
// c2 mein name aur email initialize ho jayenge.

// const s2 = new Seller("sakir", "mds079@gmail.com");

// Seller constructor mein super() nahi hai.
// Isliye yahan ReferenceError aayega.

// const a2 = new Admin("sakir", "mds079@gmail.com");

// Admin constructor mein bhi super() nahi hai.
// Isliye yahan bhi ReferenceError aayega.

// console.log(c2);
// console.log(s2);
// console.log(a2);

// ============================================================
// EXAMPLE 3
// ============================================================

// Ab hum Inheritance ka correct working example dekhenge.

// Parent class: User
// E-commerce website mein Customer, Seller aur Admin
// sabhi User hain.

// Isliye unke common features User class mein rakhenge.

class User {

  constructor(name, email) {

    // this current object ko refer karta hai.
    // Jab new User ya child class ka object create hota hai,
    // tab us object mein name aur email properties add hoti hain.

    this.name = name;
    this.email = email;
  }

  Login() {

    // Ye common method hai.
    // Customer, Seller aur Admin sabhi ise inherit kar sakte hain.

    console.log("Login");
  }

  Logout() {

    // Ye bhi common method hai.
    // Sabhi child classes ko ye method mil sakta hai.

    console.log("LogOut");
  }

  // ==========================================================
  // STATIC METHOD
  // ==========================================================

  // Tumhare comment mein ise private property kaha gaya hai,
  // lekin ek important correction samjho:
  //
  // static ka matlab private nahi hota.
  //
  // Static method class ke saath belong karta hai,
  // kisi individual object ke saath nahi.
  //
  // Isko User.sendEmail() se call kar sakte hain.
  //
  // Child classes bhi ise inherit kar sakti hain.
  //
  // Lekin c3.sendEmail() se ise call nahi kar sakte,
  // kyunki ye instance method nahi hai.
  //
  // Actual private static method banane ke liye
  // static #sendEmail() syntax use hota hai.

  static sendEmail() {
    console.log("Send email")
  }
}

// ============================================================
// EXTENDS METHOD
// ============================================================

// Customer class, User class ko inherit kar rahi hai.
// Matlab Customer ko User ke common features milenge.

// Customer
class Customer extends User {

  // ==========================================================
  // CLASS FIELD
  // ==========================================================

  // cart = [] ek class field hai.
  //
  // Jab bhi Customer ka naya object banega,
  // us object ke liye ek naya empty array create hoga.
  //
  // Iska matlab har customer ka apna separate cart hoga.
  //
  // c3 ka cart aur kisi dusre customer ka cart alag hoga.

  cart = [];

  constructor(name, email,passWord) {

    // ========================================================
    // SUPER() KYA, KYU AUR KAISE?
    // ========================================================

    // KYA?
    // super() child class se parent class ke constructor ko
    // call karne ke liye use hota hai.

    // KYU?
    // Customer ko User ki name aur email properties chahiye.
    // In properties ko dobara likhne ke bajaye parent constructor
    // se initialize karwa sakte hain.

    // KAISE?
    // super(name, email) User constructor ko name aur email
    // arguments pass karta hai.
    //
    // User constructor execute hota hai:
    // this.name = name
    // this.email = email
    //
    // Iske baad Customer constructor ka remaining code execute hota hai.

    // IMPORTANT:
    // Derived class ke constructor mein super() ko
    // this use karne se pehle call karna compulsory hai.

    super(name, email);

    // Parent constructor execute hone ke baad
    // ab hum child class ki apni property initialize kar sakte hain.

    this.passWord=passWord;
  }

  buyProduct() {

    // Ye Customer ka apna method hai.
    // Seller aur Admin ko ye method automatically nahi milega.

    console.log("buy Product");
  }

  addToCart(item) {

    // item parameter mein jo product milega,
    // use current customer ke cart array mein add karenge.

    // this.cart current Customer object ke cart ko refer karta hai.
    // push() array ke end mein naya item add karta hai.

    this.cart.push(item);
  }

  showCartItems() {

    // Current customer ke cart ke saare items console mein show honge.

    console.log(this.cart);
  }
}

// ============================================================
// SELLER
// ============================================================

// Seller bhi User ki child class hai.
// Isliye Seller ko User ke name, email, Login aur Logout milenge.

class Seller extends User {

  // ==========================================================
  // CONSTRUCTOR KYU NAHI LIKHA?
  // ==========================================================

  // Yahan constructor comment kiya gaya hai.
  //
  // JavaScript child class mein agar hum apna constructor
  // nahi banate, to default derived constructor use hota hai.
  //
  // Ye arguments ko parent constructor tak forward karta hai.
  //
  // Isliye new Seller(name, email) likhne par
  // User constructor ko arguments mil jate hain.

  //   constructor(name, email) {
  //     this.name = name;
  //     this.email = email;
  //   }

  addProduct() {

    // Ye Seller ka apna method hai.
    // Seller website par product add kar sakta hai.

    console.log("Add to product");
  }
}

// ============================================================
// ADMIN
// ============================================================

// Admin bhi User ki child class hai.
// Isliye Admin ko bhi User ke common features milenge.

class Admin extends User {

  // Yahan bhi constructor comment kiya gaya hai.
  // Default derived constructor parent constructor ko arguments
  // forward kar deta hai.

  //   constructor(name, email) {
  //     this.name = name;
  //     this.email = email;
  //   }

  hideProduct() {

    // Ye Admin ka apna method hai.
    // Admin product ko hide kar sakta hai.

    console.log("Hide Product");
  }
}

// ============================================================
// OBJECT CREATION
// ============================================================

// new keyword se Customer class ka object create kar rahe hain.
//
// JavaScript Customer constructor execute karega.
// Customer constructor super(name, email) call karega.
// Uske baad User constructor name aur email initialize karega.
// Phir Customer constructor password initialize karega.

const c3 = new Customer("sakir", "mds079@gmail.com","qwer345");

// Seller ka object create kar rahe hain.
//
// Seller mein apna constructor nahi hai.
// Isliye default derived constructor parent User constructor
// ko arguments forward karega.

const s3 = new Seller("sakir", "mds079@gmail.com");

// Admin ka object create kar rahe hain.
//
// Admin mein bhi apna constructor nahi hai.
// Isliye default derived constructor User constructor ko
// arguments forward karega.

const a3 = new Admin("sakir", "mds079@gmail.com");

// ============================================================
// OBJECTS KO CONSOLE ME DEKHNA
// ============================================================

// Customer object ke andar:
// name, email, passWord aur cart properties hongi.

console.log(c3);

// Seller object ke andar:
// name aur email properties hongi.

console.log(s3);

// Admin object ke andar:
// name aur email properties hongi.

console.log(a3);

// ============================================================
// CUSTOMER KE METHODS
// ============================================================

// Customer ke cart mein product add kar rahe hain.
//
// c3 current Customer object hai.
// addToCart() method call hoga.
// "mackBook" item parameter mein jayega.
// push() item ko cart array mein add karega.

c3.addToCart("mackBook");

// Ab cart ke andar jo items hain unhe console mein show karenge.

c3.showCartItems();

// Login() method Customer class mein nahi banaya gaya.
// Isliye JavaScript parent User class mein Login() method
// search karega aur usko execute karega.
//
// Ye Inheritance ka important benefit hai:
// common methods ko baar-baar likhne ki zarurat nahi.

c3.Login();

// ============================================================
// PREMIUM CUSTOMER
// ============================================================

// PremiumCustomer ek special type ka Customer hai.
//
// Isliye PremiumCustomer ko Customer class se inherit karenge.
//
// Customer khud User ko inherit karta hai.
//
// Iska matlab PremiumCustomer ko:
// 1. User ke methods aur properties
// 2. Customer ke methods aur properties
// Dono inherit honge.


// Tumhara pehla commented example:
//
// class PremiumCustomer extends Customer{
//   constructor(name,email){
//     super(name,email)
//   }
// }

// ============================================================
// PREMIUM CUSTOMER CLASS
// ============================================================

class PremiumCustomer extends Customer {

  constructor(name,email,pass){

    // Yahan super() Customer class ke constructor ko call karega.
    //
    // Customer constructor ke andar bhi super(name, email) hai.
    // Wo aage User constructor ko call karega.
    //
    // Execution flow:
    // PremiumCustomer constructor
    //          |
//    //          v
    // Customer constructor
    //          |
//    //          v
    // User constructor
    //
    // User name aur email initialize karega.
    // Customer password initialize karega.
    //
    // Is tarah PremiumCustomer ko dono parent classes
    // ki inherited properties aur methods milengi.

    super(name,email,pass)
  }

  disCount(){

    // Ye PremiumCustomer ka apna method hai.
    // Normal Customer ke paas ye method nahi hoga.
    //
    // PremiumCustomer ko special discount mil sakta hai.

    console.log("Discount for primum Customer")
  }
}

// ============================================================
// PREMIUM CUSTOMER OBJECT
// ============================================================

// PremiumCustomer ka object create kar rahe hain.
//
// Arguments:
// 1. "Wasit"           -> name
// 2. "wasit123@g,ail.com" -> email
// 3. "Abdul123Basit"   -> password
//
// NOTE:
// Email string mein comma hai: "g,ail.com"
// Ye tumhare original code mein hai.
// Isliye maine ise change nahi kiya hai.
// Agar ye actual email hai to spelling check karna.

const premium= new PremiumCustomer("Wasit","wasit123@g,ail.com","Abdul123Basit")

// PremiumCustomer object ko console mein dekh sakte hain.
//
// Is object mein inherited properties bhi hongi:
// name, email, passWord, cart.

console.log(premium)

// ============================================================
// INHERITANCE STRUCTURE
// ============================================================

//                  User
//                   |
//       ---------------------------
//       |            |            |
//    Customer      Seller        Admin
//       |
//  PremiumCustomer
//
// User parent class hai.
// Customer, Seller aur Admin User ke child classes hain.
// PremiumCustomer, Customer ki child class hai.
//
// Isliye PremiumCustomer indirectly User ko bhi inherit karta hai.


// ============================================================
// IMPORTANT CONCEPTS - QUICK REVISION
// ============================================================

// 1. extends:
//    Ek class ko dusri class se inherit karwata hai.

// 2. super():
//    Child constructor se parent constructor ko call karta hai.

// 3. this:
//    Current object ko refer karta hai.

// 4. Method Overriding:
//    Child class mein parent ke same naam ka method banana.

// 5. static:
//    Method ko class ke saath attach karta hai, instance ke saath nahi.

// 6. Class Field:
//    Jaise cart = []; har instance ko apna separate array deta hai.

// 7. Inheritance:
//    Code reuse karne aur common functionality ko parent class
//    mein rakhne ka tarika hai.

// 8. Default Derived Constructor:
//    Child class mein constructor nahi likhne par JavaScript
//    parent constructor ko arguments forward kar sakta hai.

// 9. Private Static Method:
//    static akela private nahi hota.
//    Actual private static method: static #sendEmail()
