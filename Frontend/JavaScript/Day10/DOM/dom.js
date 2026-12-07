// DOM
// Parsing

//-- ===================================================== -->
//-- JAVASCRIPT -->
//-- ===================================================== -->

// ====================================================
// 1. DOM KYA HAI?
// ====================================================

// DOM = Document Object Model.
//
// Browser HTML document ko tree structure mein
// convert karta hai.
//
// JavaScript document object ke through HTML
// elements ko access aur modify kar sakti hai.

// ====================================================
// 2. DOCUMENT OBJECT
// ====================================================

console.log(document); //Document html ke parent hota hai our ye pura html code hota hai document ek object hota hai jiske under sara properties hota hai 


console.log(window);//window document ke parent hota hai our ye pura document code hota hai window ek object hota hai jiske under sara properties hota hai 

// document current HTML document ko represent karta hai.

console.log(document.documentElement);

// Complete HTML element.

console.log(document.head);

// HTML ka head section.

console.log(document.body);

// HTML ka body section.

console.log(document.title);

// Page ka title.

// ====================================================
// 3. DOM SE ELEMENT SELECT KARNA
// ====================================================

// A. getElementById()

const heading = document.getElementById("mainTitle");

console.log(heading);

// ID ke through ek element select karta hai.

// B. getElementsByClassName()

const cards = document.getElementsByClassName("card");

console.log(cards);

// Class ke through matching elements return karta hai.
// Return type: HTMLCollection.
// Ye live collection hoti hai.

// C. getElementsByTagName()

const paragraphs = document.getElementsByTagName("p");

console.log(paragraphs);

// Tag name ke through elements select karta hai.
// Return type: HTMLCollection.

// D. querySelector()

const firstCard = document.querySelector(".card");

console.log(firstCard);

// CSS selector ke according first matching element deta hai.

// E. querySelectorAll()

const allCards = document.querySelectorAll(".card");

console.log(allCards);

// CSS selector ke according all matching elements deta hai.
// Return type: static NodeList.

// ====================================================
// 4. ELEMENT KA TEXT CHANGE KARNA
// ====================================================

// textContent:
// Element ke andar ka text read ya change karta hai.

console.log(heading.textContent);

heading.textContent = "Welcome to JavaScript DOM";

// Ab heading ka text change ho gaya.

// ====================================================
// 5. INNERHTML
// ====================================================

const description = document.getElementById("description");

description.innerHTML = "<b>Learning DOM is interesting</b>";

// innerHTML HTML markup ko parse karke insert karta hai.
//
// WARNING:
// Unknown ya untrusted user input ko innerHTML mein
// directly insert mat karo.
// Isse Cross-Site Scripting (XSS) vulnerability ho sakti hai.

// ====================================================
// 6. TEXTCONTENT VS INNERHTML VS INNERtext
// ====================================================

// textContent:
// Text ko as text insert karta hai.

// innerHTML:
// HTML markup ko parse karta hai.

// innerText:
// Rendered/visible text ko represent karta hai.
// Ye CSS visibility/layout se influence ho sakta hai.

// Example:

// description.textContent = "<b>Hello</b>";
// Screen par literal <b>Hello</b> text dikhega.

// description.innerHTML = "<b>Hello</b>";
// Screen par bold Hello dikhega.

// ====================================================
// 7. CSS STYLE CHANGE KARNA
// ====================================================

// JavaScript se CSS change kar sakte hain.

heading.style.color = "blue";

heading.style.backgroundColor = "lightyellow";

heading.style.padding = "10px";

heading.style.borderRadius = "8px";

// CSS property camelCase mein likhte hain.
// background-color -> backgroundColor

// ====================================================
// 8. CLASSLIST
// ====================================================

// classList classes ko manage karta hai.

const firstCardElement = document.querySelector(".card");

// Class add karna.
firstCardElement.classList.add("active");

// Class remove karna.
// firstCardElement.classList.remove("active");

// Class toggle karna.
firstCardElement.classList.toggle("active");

// Class exist karti hai ya nahi?
console.log(firstCardElement.classList.contains("active"));

// Saari classes dekhna.
console.log(firstCardElement.classList);

// ====================================================
// 9. ATTRIBUTES
// ====================================================

// HTML attributes ko access kar sakte hain.

const titleElement = document.getElementById("mainTitle");

// Attribute set karna.
titleElement.setAttribute("title", "Main Heading");

// Attribute read karna.
console.log(titleElement.getAttribute("title"));

// Attribute exist karta hai?
console.log(titleElement.hasAttribute("id"));

// Attribute remove karna.
// titleElement.removeAttribute("title");

// ====================================================
// 10. DATASET
// ====================================================

// HTML mein custom data attributes use kar sakte hain.
//
// Example HTML:
// <div id="product" data-price="500"></div>

// const product = document.getElementById("product");
// console.log(product.dataset.price);
//
// data-price -> dataset.price
// data-user-name -> dataset.userName

// ====================================================
// 11. DOM TRAVERSAL
// ====================================================

// DOM traversal ka matlab hai:
// Ek element se uske parent, children aur siblings
// tak jaana.

const parent = document.getElementById("parent");

// Parent element:
console.log(parent.parentElement);

// Child elements:
console.log(parent.children);

// First child element:
console.log(parent.firstElementChild);

// Last child element:
console.log(parent.lastElementChild);

// Next sibling element:
console.log(parent.firstElementChild.nextElementSibling);

// Previous sibling element:
console.log(parent.lastElementChild.previousElementSibling);

// ====================================================
// 12. CHILDREN VS CHILDNODES
// ====================================================

// children:
// Sirf element nodes deta hai.

console.log(parent.children);

// childNodes:
// Text, comments aur element nodes sab include kar sakta hai.

console.log(parent.childNodes);

// Formatting spaces aur new lines bhi text nodes
// create kar sakte hain.

// ====================================================
// 13. CREATE ELEMENT
// ====================================================

// JavaScript se new HTML element create kar sakte hain.

const newParagraph = document.createElement("p");

// Element ka text set karna.
newParagraph.textContent = "I am a new paragraph";

// Parent mein add karna.
parent.appendChild(newParagraph);

// ====================================================
// 14. APPEND VS PREPEND
// ====================================================

const newHeading = document.createElement("h3");

newHeading.textContent = "New Heading";

// append() end mein add karta hai.
parent.append(newHeading);

// prepend() starting mein add karta hai.
const topHeading = document.createElement("h3");

topHeading.textContent = "Top Heading";

parent.prepend(topHeading);

// ====================================================
// 15. REMOVE ELEMENT
// ====================================================

// Kisi element ko remove karna.

// topHeading.remove();

// Parent se child remove karna:
// parent.removeChild(newHeading);

// ====================================================
// 16. CLONE ELEMENT
// ====================================================

// Existing element ki copy bana sakte hain.

const clonedCard = firstCardElement.cloneNode(true);

// true = deep clone.
// Isme child elements bhi copy hote hain.

// false = shallow clone.
// Isme sirf selected element copy hota hai.

// parent.appendChild(clonedCard);

// ====================================================
// 17. EVENT LISTENER
// ====================================================

// Event ka matlab user ya browser ki koi activity.
//
// Examples:
// click
// input
// change
// submit
// mouseover
// keydown

const changeTextButton = document.getElementById("changeText");

changeTextButton.addEventListener("click", function () {
  heading.textContent = "Text Changed Successfully";
});

// User button par click karega to heading change hogi.

// ====================================================
// 18. CHANGE COLOR BUTTON
// ====================================================

const changeColorButton = document.getElementById("changeColor");

changeColorButton.addEventListener("click", function () {
  heading.style.color = "red";
});

// ====================================================
// 19. NEW CARD ADD KARNA
// ====================================================

const addCardButton = document.getElementById("addCard");

addCardButton.addEventListener("click", function () {
  const card = document.createElement("div");

  card.classList.add("card");

  card.textContent = "New Card Created";

  parent.appendChild(card);
});

// ====================================================
// 20. LAST CARD REMOVE KARNA
// ====================================================

const removeCardButton = document.getElementById("removeCard");

removeCardButton.addEventListener("click", function () {
  const lastChild = parent.lastElementChild;

  if (lastChild) {
    lastChild.remove();
  }
});

// ====================================================
// 21. FORM SUBMIT EVENT
// ====================================================

const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");

const result = document.getElementById("result");

studentForm.addEventListener("submit", function (event) {
  // Default form submission ko rokna.
  event.preventDefault();

  // Input ki value read karna.
  const name = studentName.value;

  if (name.trim() === "") {
    result.textContent = "Please enter your name";

    return;
  }

  result.textContent = "Welcome " + name;
});

// ====================================================
// 22. EVENT OBJECT
// ====================================================

changeTextButton.addEventListener("click", function (event) {
  console.log(event);

  // Event type:
  console.log(event.type);

  // Event target:
  console.log(event.target);

  // Current listener element:
  console.log(event.currentTarget);
});

// target:
// Jis actual element par event hua.

// currentTarget:
// Jis element par current event listener attached hai.

// ====================================================
// 23. EVENT BUBBLING
// ====================================================

// Jab child element par event hota hai,
// event parent elements ki taraf bubble kar sakta hai.

parent.addEventListener("click", function () {
  console.log("Parent clicked");
});

// Child par click karne se parent ka click listener
// bhi trigger ho sakta hai.

// ====================================================
// 24. EVENT DELEGATION
// ====================================================

// Parent par ek listener lagakar multiple children
// ke events handle kar sakte hain.

parent.addEventListener("click", function (event) {
  if (event.target.matches(".child")) {
    console.log("Child clicked:", event.target.textContent);
  }
});

// Dynamic children ke liye event delegation useful hai.

// ====================================================
// 25. NODE TYPES
// ====================================================

console.log(document.nodeType);

// Document node = 9

console.log(heading.nodeType);

// Element node = 1

// Text node example:
console.log(heading.firstChild?.nodeType);

// Text node = 3

// Comment node = 8

// ====================================================
// 26. DOM CONTENT LOADED
// ====================================================

// DOMContentLoaded event tab fire hota hai
// jab initial HTML parse ho chuka hota hai
// aur deferred/module scripts execute ho chuki hoti hain.

document.addEventListener("DOMContentLoaded", function () {
  console.log("HTML parsing completed");
});

// Is example mein script body ke end mein hai,
// isliye DOM elements pehle hi available hain.
//
// External scripts mein defer use karna bhi useful hai.

// ====================================================
// 27. HTML COLLECTION VS NODELIST
// ====================================================

const htmlCollection = document.getElementsByClassName("card");

const nodeList = document.querySelectorAll(".card");

console.log(htmlCollection);

console.log(nodeList);

// HTMLCollection:
// Live collection.
// DOM mein matching elements change honge to collection
// automatically update ho sakti hai.

// querySelectorAll():
// Static NodeList.
// Baad mein naye matching elements add hone par
// purani NodeList automatically update nahi hoti.

// ====================================================
// 28. PARSING CONCEPT
// ====================================================

// Parsing ka matlab source code ko read karke
// uski structure aur grammar samajhna.
//
// HTML parsing:
// HTML -> Tokens -> DOM Tree
//
// CSS parsing:
// CSS -> Rules -> CSSOM
//
// JavaScript parsing:
// JavaScript source -> Tokens -> AST
//
// AST = Abstract Syntax Tree.
//
// Browser JavaScript engine source code ko parse karta hai
// aur execute karne ke liye internal representations
// jaise bytecode/machine code use kar sakta hai.

// ====================================================
// 29. HTML PARSING PROCESS
// ====================================================

// Simplified steps:
//
// 1. Bytes receive hote hain.
// 2. Characters mein decode hote hain.
// 3. Tokens generate hote hain.
// 4. DOM nodes construct hote hain.
// 5. DOM tree banti hai.
//
// Example HTML:
//
// <h1>Hello</h1>
//
// Browser:
// h1 start tag
// Text: Hello
// h1 end tag
//
// DOM element aur text node create karta hai.

// ====================================================
// 30. JAVASCRIPT PARSING
// ====================================================

// Example:
//
// let age = 24;
//
// function greet() {
//     console.log("Hello");
// }
//
// JavaScript engine:
//
// 1. Source code read karta hai.
// 2. Tokens identify karta hai.
// 3. Syntax check karta hai.
// 4. AST create kar sakta hai.
// 5. Code ko execute karne ke liye prepare karta hai.
//
// Syntax error parsing ke time detect ho sakta hai.

// ====================================================
// 31. WRONG VS CORRECT
// ====================================================

// WRONG:
//
// document.getElementById("wrongId").textContent = "Hello";
//
// Agar element nahi mila to null return hoga.
// null.textContent access karne par TypeError aayega.

// CORRECT:

const safeElement = document.getElementById("wrongId");

if (safeElement) {
  safeElement.textContent = "Hello";
} else {
  console.log("Element not found");
}

// ====================================================
// 32. IMPORTANT SECURITY RULE
// ====================================================

// User input ko innerHTML mein directly insert mat karo.
//
// Risky:
//
// element.innerHTML = userInput;
//
// Safer:
//
// element.textContent = userInput;
//
// textContent input ko text ki tarah treat karta hai,
// HTML markup ki tarah parse nahi karta.

// ====================================================
// END OF DOM AND PARSING
// ====================================================

console.log("DOM and Parsing chapter completed!");
