
// ============================================================
// STEP 2: HTML ELEMENTS KO JAVASCRIPT KE SAATH CONNECT KARNA
// ============================================================

// querySelector() HTML page se kisi element ko select karta hai.
// # ka matlab hota hai ki hum ID ke through element select kar rahe hain.

// Form select kiya, jiske andar Add button aur input hai.
const todoForm = document.querySelector("#todo-form"); // [STEP 2]

// Input select kiya, jahan user apna kaam likhega.
const todoInput = document.querySelector("#input-todo"); // [STEP 2]

// Ul select kiya, jiske andar hamare saare Todo items dikhaye jayenge.
const todoList = document.querySelector("#todo-list"); // [STEP 3]

// Form ke andar jo button hai, usko select kiya.
// Shuru mein iska text Add hoga aur Edit karte waqt Update ho jayega.
const formBtn = document.querySelector("#todo-form button");

// Cancel button ko select kiya.
// Edit mode mein ye button dikhega aur click karne par editing cancel hogi.
const cancelBtn = document.querySelector("#cancel-btn"); // [STEP 10 NAYA]

// Clear button ko select kiya.
// Iska kaam poori Todo List ko ek saath khali karna hai.
const clearBtn = document.querySelector("#clear-btn"); // [STEP 11 NAYA]


// ============================================================
// STEP 6: EDIT MODE KO TRACK KARNE KE LIYE VARIABLE
// ============================================================

// editingText mein hum us Todo ke text element ka reference rakhenge
// jise user Edit karna chahta hai.
//
// null ka matlab hai ki abhi koi Todo Edit nahi ho raha hai.
//
// Jab user Edit button dabayega, tab editingText mein us Todo ka
// span element store ho jayega.
//
// Is variable ki help se hum samajh payenge ki user Add kar raha hai
// ya kisi purane Todo ko Update kar raha hai.
let editingText = null; // [STEP 6]


// ============================================================
// STEP 2: FORM SUBMIT EVENT HANDLE KARNA
// ============================================================

// addEventListener() kisi event ke hone ka wait karta hai.
//
// Yahan hum form ke submit event ko listen kar rahe hain.
// Jab user Add button dabayega ya Enter press karega,
// tab ye function execute hoga.
todoForm.addEventListener("submit", (e) => {

  // STEP 2:
  // Browser form submit hone par page reload kar sakta hai.
  // preventDefault() browser ke is default behavior ko rokta hai.
  //
  // Isse hamara Todo App bina page reload hue kaam karega.
  e.preventDefault(); // [STEP 2]


  // ==========================================================
  // STEP 3: EMPTY INPUT CHECK KARNA
  // ==========================================================

  // todoInput.value se input ke andar likha hua text milta hai.
  //
  // trim() text ke aage aur peeche ke extra spaces hata deta hai.
  //
  // Agar user ne kuch nahi likha ya sirf spaces likhe hain,
  // to value empty string ("") ban jayegi.
  //
  // return ka matlab hai ki yahin se function ko rok do.
  // Empty Todo ko list mein add nahi hone dena hai.
  if (todoInput.value.trim() === "") return; // [STEP 3]


  // ==========================================================
  // STEP 6: CHECK KARNA KI USER EDIT KAR RAHA HAI YA ADD
  // ==========================================================

  // editingText ki default value null hai.
  //
  // Agar editingText null nahi hai, iska matlab user ne kisi
  // Todo ke Edit button par click kiya hua hai.
  //
  // Agar null hai, to user naya Todo Add kar raha hai.
  if (editingText !== null) { // [STEP 6]

    // STEP 6:
    // editingText usi Todo ke span element ko point karta hai
    // jise user Edit karna chahta hai.
    //
    // textContent ki help se hum us purane text ko naye text
    // se replace kar dete hain.
    //
    // Example:
    // Purana text: Learn HTML
    // Naya text: Learn JavaScript
    // Ab list mein Learn JavaScript dikhai dega.
    editingText.textContent = todoInput.value; // [STEP 6]


    // ========================================================
    // STEP 10: EDIT MODE KO RESET KARNA
    // ========================================================

    // Pehle hum editingText, formBtn aur todoInput ko alag-alag
    // reset kar rahe the.
    //
    // Lekin jab same kaam multiple jagah karna ho,
    // tab uske liye ek function bana sakte hain.
    //
    // resetForm() ek hi jagah se poore form ko normal mode mein
    // wapas le aata hai.
    resetForm(); // [STEP 10 BADLA]


    // STEP 7:
    // Todo update hone ke baad saveTodos() call hota hai.
    // Ye current Todo List ko localStorage mein save karta hai.
    saveTodos();


    // STEP 7:
    // Ye original code ki doosri saveTodos() call hai.
    // Is line ko bhi original code ke mutabik rakha gaya hai.
    saveTodos(); // [STEP 7 NAYA]


    // STEP 6:
    // Update complete ho gaya.
    // return ki wajah se neeche naya Todo banane wala code execute
    // nahi hoga.
    //
    // Agar return nahi hota, to Update ke baad wahi text
    // ek naya Todo bhi ban sakta tha.
    return; // [STEP 6]
  } // [STEP 6]


  // ==========================================================
  // STEP 7: NAYA TODO CREATE KARNA
  // ==========================================================

  // Agar editingText null hai, to hum yahan aayenge.
  //
  // createTodo() function ko do values bhej rahe hain:
  // 1. todoInput.value = user ka likha hua text
  // 2. false = naya Todo shuru mein complete nahi hai
  //
  // createTodo() function Todo ka HTML element banata hai
  // aur use Todo List ke andar add karta hai.
  createTodo(todoInput.value, false); // [STEP 7 NAYA]


  // STEP 7:
  // Naya Todo add hone ke baad updated list ko localStorage
  // mein save kar dete hain.
  saveTodos(); // [STEP 7 NAYA]


  // STEP 3:
  // Todo add hone ke baad input box ko khali kar dete hain.
  // Ab user agla Todo likh sakta hai.
  todoInput.value = ""; // [STEP 3]

});


// ============================================================
// STEP 7: TODO CREATE KARNE KA REUSABLE FUNCTION
// ============================================================

// Is function ka kaam ek naya Todo banana hai.
//
// name = Todo ka text
// done = Todo complete hai ya nahi
//
// Example:
// createTodo("Learn HTML", false);
//
// Iska matlab:
// Todo ka naam Learn HTML hai.
// Todo abhi complete nahi hua hai.
//
// Isi function ko hum do jagah use kar rahe hain:
// 1. Jab user naya Todo add karta hai.
// 2. Jab page load hone par localStorage se Todo wapas laate hain.
function createTodo(name, done) { // [STEP 7 NAYA]


  // ==========================================================
  // STEP 3: LIST ITEM CREATE KARNA
  // ==========================================================

  // createElement() ek naya HTML element banata hai.
  //
  // Yahan ek naya li element create kiya gaya hai.
  // Har Todo ke liye ek alag li element banega.
  //
  // Abhi ye element page par nahi dikhega.
  // Page par dikhane ke liye ise todoList ke andar append karna hoga.
  const li = document.createElement("li"); // [STEP 3]


  // ==========================================================
  // STEP 5: CHECKBOX CREATE KARNA
  // ==========================================================

  // Har Todo ke saamne ek checkbox banana hai.
  // User checkbox ko tick karke Todo complete mark kar sakta hai.
  const checkbox = document.createElement("input"); // [STEP 5]

  // Input ka type checkbox set kiya.
  // Ab browser ise checkbox ki tarah display karega.
  checkbox.type = "checkbox"; // [STEP 5]

  // done variable ke andar jo value aayi hai,
  // wahi checkbox ki checked property mein set kar di.
  //
  // Agar done true hai, checkbox tick dikhega.
  // Agar done false hai, checkbox empty dikhega.
  //
  // Naya Todo banate waqt hum false bhejte hain.
  // Lekin localStorage se Todo load karte waqt
  // uski purani completed value yahan aati hai.
  checkbox.checked = done; // [STEP 7 NAYA]


  // ==========================================================
  // STEP 5: TODO KA TEXT CREATE KARNA
  // ==========================================================

  // span element ke andar Todo ka text rakhenge.
  // Har Todo ka text alag span element mein rahega.
  const text = document.createElement("span"); // [STEP 5]

  // name variable ke andar jo Todo ka naam mila hai,
  // use span ke textContent mein set kar diya.
  //
  // textContent sirf text insert karta hai.
  // Ye HTML tags ko actual HTML ki tarah execute nahi karta.
  //
  // Example:
  // name = "Learn JavaScript"
  // To span ke andar Learn JavaScript dikhai dega.
  text.textContent = name; // [STEP 7 BADLA]


  // STEP 7:
  // Agar Todo complete hai, to uske text par line-through lagao.
  //
  // done true hone par text ke beech mein line aayegi.
  // done false hone par ye condition execute nahi hogi.
  if (done) text.style.textDecoration = "line-through"; // [STEP 7 NAYA]


  // ==========================================================
  // STEP 6: EDIT BUTTON CREATE KARNA
  // ==========================================================

  // Har Todo ke liye ek Edit button create kiya.
  const editBtn = document.createElement("button"); // [STEP 6]

  // Button ke andar Edit text dikhaya.
  editBtn.textContent = "Edit"; // [STEP 6]


  // ==========================================================
  // STEP 4: DELETE BUTTON CREATE KARNA
  // ==========================================================

  // Har Todo ke liye ek Delete button create kiya.
  const deleteBtn = document.createElement("button"); // [STEP 4]

  // Button ke andar Delete text dikhaya.
  deleteBtn.textContent = "Delete"; // [STEP 4]


  // ==========================================================
  // STEP 6: SAARE ELEMENTS KO LI KE ANDAR JODNA
  // ==========================================================

  // Abhi humne li, checkbox, span, Edit aur Delete button
  // alag-alag create kiye hain.
  //
  // append() ki help se in sabhi elements ko li ke andar jod diya.
  //
  // Final structure kuch is tarah banega:
  //
  // li
  // ├── checkbox
  // ├── span (Todo ka text)
  // ├── Edit button
  // └── Delete button
  li.append(checkbox, text, editBtn, deleteBtn); // [STEP 6]


  // ==========================================================
  // STEP 5: CHECKBOX CHANGE EVENT
  // ==========================================================

  // change event tab execute hota hai jab checkbox ki
  // checked state change hoti hai.
  //
  // User checkbox ko tick ya untick karega,
  // tab ye function execute hoga.
  checkbox.addEventListener("change", () => { // [STEP 5]

    // Check kar rahe hain ki checkbox tick hai ya nahi.
    if (checkbox.checked) { // [STEP 5]

      // Agar checkbox tick hai, to Todo complete hai.
      // Isliye text par line-through lagao.
      text.style.textDecoration = "line-through"; // [STEP 5]

    } else { // [STEP 5]

      // Agar checkbox untick hai, to Todo complete nahi hai.
      // Isliye text se line-through hata do.
      text.style.textDecoration = "none"; // [STEP 5]

    } // [STEP 5]


    // STEP 7:
    // Checkbox ki state change hone ke baad
    // current Todo List ko localStorage mein save karo.
    //
    // Isse page refresh hone ke baad bhi completed state bani rahegi.
    saveTodos(); // [STEP 7 NAYA]

  }); // [STEP 5]


  // ==========================================================
  // STEP 6: EDIT BUTTON KA CLICK EVENT
  // ==========================================================

  // Jab user Edit button par click karega,
  // tab ye function execute hoga.
  editBtn.addEventListener("click", () => { // [STEP 6]

    // STEP 6:
    // Jis Todo ke Edit button par click hua,
    // uske span element ka reference editingText mein store kar diya.
    //
    // Ab editingText null nahi rahega.
    // Iska matlab hum Edit mode mein hain.
    editingText = text; // [STEP 6]


    // STEP 6:
    // Selected Todo ka purana text input box mein dikhao.
    // User purane text ko dekhkar usmein changes kar sakta hai.
    todoInput.value = text.textContent; // [STEP 6]


    // STEP 6:
    // Form button ka text Add se Update kar do.
    // Isse user ko pata chalega ki ab wo naya Todo nahi,
    // balki purana Todo update kar raha hai.
    formBtn.textContent = "Update"; // [STEP 6]


    // STEP 10:
    // Edit mode mein Cancel button ko visible kar do.
    // hidden = false karne se button dikhne lagega.
    cancelBtn.hidden = false; // [STEP 10 NAYA]

  }); // [STEP 6]


  // ==========================================================
  // STEP 4: DELETE BUTTON KA CLICK EVENT
  // ==========================================================

  // Jab user kisi Todo ke Delete button par click karega,
  // tab ye function execute hoga.
  deleteBtn.addEventListener("click", () => { // [STEP 4]


    // STEP 6:
    // Check kar rahe hain ki jis Todo ko delete kiya ja raha hai,
    // kya wahi Todo abhi Edit mode mein bhi hai?
    //
    // editingText mein current editing Todo ka span reference hai.
    // text mein current Todo ka span reference hai.
    //
    // Dono same hain to user usi Todo ko delete kar raha hai
    // jise wo edit bhi kar raha tha.
    if (editingText === text) { // [STEP 6]

      // STEP 10:
      // Agar Edit mode wala Todo delete ho raha hai,
      // to form ko normal Add mode mein reset kar do.
      //
      // Isse input mein purana text nahi rahega
      // aur button wapas Add ho jayega.
      resetForm(); // [STEP 10 BADLA]

    } // [STEP 6]


    // STEP 4:
    // remove() current li element ko HTML page se hata deta hai.
    //
    // Dhyan do:
    // Yahan sirf wahi Todo delete hoga
    // jis Todo ke Delete button par click hua hai.
    li.remove(); // [STEP 4]


    // STEP 7:
    // Todo delete hone ke baad updated list ko localStorage mein save karo.
    saveTodos(); // [STEP 7 NAYA]

  }); // [STEP 4]


  // ==========================================================
  // STEP 3: TODO KO HTML PAGE PAR DIKHANA
  // ==========================================================

  // Ab li ke andar checkbox, text aur buttons sab add ho chuke hain.
  //
  // append() se poore li element ko ul ke andar add kar diya.
  //
  // Ab naya Todo browser mein dikhne lagega.
  todoList.append(li); // [STEP 3]

} // [STEP 7 NAYA]


// ============================================================
// STEP 7: LOCAL STORAGE MEIN TODO SAVE KARNA
// ============================================================

// localStorage browser ki storage hai.
// Ismein hum data save kar sakte hain.
//
// Iska fayda:
// Page refresh ya browser dobara open karne par bhi
// saved Todo wapas load kiye ja sakte hain.
//
// saveTodos() function current Todo List ko read karta hai
// aur uska data localStorage mein save karta hai.
function saveTodos() { // [STEP 7 NAYA]


  // Ek empty array banaya.
  // Ismein hum saare Todo objects store karenge.
  const todos = []; // [STEP 7 NAYA]


  // todoList ke andar jitne bhi li elements hain,
  // querySelectorAll("li") un sabko select karta hai.
  //
  // forEach() har li par ek-ek karke kaam karega.
  todoList.querySelectorAll("li").forEach((li) => { // [STEP 7 NAYA]


    // Har li ke liye ek object bana rahe hain.
    // Is object mein Todo ka text aur completion status rahega.
    todos.push({ // [STEP 7 NAYA]


      // li ke andar jo span hai, uska textContent nikal rahe hain.
      // Yahi hamare Todo ka naam hai.
      name: li.querySelector("span").textContent, // [STEP 7 NAYA]


      // li ke andar jo input checkbox hai,
      // uski checked property se pata chalega ki Todo complete hai ya nahi.
      //
      // true = complete
      // false = incomplete
      done: li.querySelector("input").checked, // [STEP 7 NAYA]

    }); // [STEP 7 NAYA]

  }); // [STEP 7 NAYA]


  // JSON.stringify() JavaScript array/object ko JSON string mein convert karta hai.
  //
  // localStorage mein data string ke form mein save hota hai.
  //
  // "todos" = localStorage mein data ka key/name
  // JSON.stringify(todos) = save hone wala Todo data
  localStorage.setItem("todos", JSON.stringify(todos)); // [STEP 7]


  // STEP 9:
  // Todo save hone ke baad total aur completed Todo ki counting update karo.
  updateCount(); // [STEP 9 NAYA]

} // [STEP 7]


// ============================================================
// STEP 7: LOCAL STORAGE SE PURANE TODO LOAD KARNA
// ============================================================

// localStorage.getItem("todos") se saved data milta hai.
//
// JSON.parse() JSON string ko wapas JavaScript array/object mein convert karta hai.
//
// Agar localStorage mein "todos" naam ka data nahi mila,
// to || [] ki wajah se empty array mil jayega.
//
// Isse first time page open hone par error nahi aayega.
const savedTodos = JSON.parse(localStorage.getItem("todos")) || []; // [STEP 7 NAYA]


// savedTodos ke andar jitne bhi Todo objects hain,
// forEach() un sab par ek-ek karke kaam karega.
//
// Har Todo ke liye createTodo() function call hoga.
//
// todo.name = Todo ka text
// todo.done = Todo complete hai ya nahi
//
// Is tarah page refresh hone ke baad purane Todo wapas dikh jayenge.
savedTodos.forEach((todo) => createTodo(todo.name, todo.done)); // [STEP 7 NAYA]


// ============================================================
// STEP 9: TOTAL AUR COMPLETED TODO COUNT KARNA
// ============================================================

// Is function ka kaam Todo List ki counting update karna hai.
//
// Total = List mein kitne Todo hain.
// Done = Unmein se kitne Todo complete hain.
function updateCount() { // [STEP 9 NAYA]


  // querySelectorAll("li").length se total Todo count milta hai.
  //
  // length batata hai ki selected elements kitne hain.
  const total = todoList.querySelectorAll("li").length; // [STEP 9 NAYA]


  // input:checked sirf un checkbox ko select karta hai
  // jo tick yani checked hain.
  //
  // length se completed Todo ki total ginti milti hai.
  const done = todoList.querySelectorAll("input:checked").length; // [STEP 9 NAYA]


  // count ID wale HTML element ko select karke
  // uske andar total aur completed Todo ki ginti dikha rahe hain.
  //
  // Template literal ke andar ${} ka use variable ki value
  // string ke andar insert karne ke liye hota hai.
  //
  // Example:
  // Total: 3 | Ho gaye: 1
  document.querySelector("#count").textContent =
    `Total: ${total} | Ho gaye: ${done}`; // [STEP 9 NAYA]

} // [STEP 9 NAYA]


// STEP 9:
// Page load hote hi updateCount() call kar rahe hain.
//
// Isse user ko page open karte hi Todo ki total aur completed
// counting dikh jayegi.
updateCount(); // [STEP 9 NAYA]


// ============================================================
// STEP 10: FORM KO NORMAL ADD MODE MEIN WAPAS LANA
// ============================================================

// resetForm() ek reusable function hai.
//
// Iska kaam Edit mode ko band karke form ko normal Add mode
// mein wapas lana hai.
//
// Is function ko hum kai jagah use kar rahe hain:
// 1. Todo Update hone ke baad.
// 2. Edit mode wala Todo Delete hone par.
// 3. Cancel button click hone par.
// 4. Clear All button click hone par.
function resetForm() { // [STEP 10 NAYA]


  // editingText ko null kar diya.
  // Ab JavaScript ko pata chalega ki koi Todo Edit nahi ho raha.
  editingText = null; // [STEP 10 NAYA]


  // Input box ko khali kar diya.
  // Purana Todo text ab input mein nahi rahega.
  todoInput.value = ""; // [STEP 10 NAYA]


  // Form button ka text wapas Add kar diya.
  // Ab form dobara naya Todo add karne ke liye ready hai.
  formBtn.textContent = "Add"; // [STEP 10 NAYA]


  // Cancel button ko hide kar diya.
  // Normal Add mode mein Cancel button ki zarurat nahi hai.
  cancelBtn.hidden = true; // [STEP 10 NAYA]

} // [STEP 10 NAYA]


// STEP 10:
// Cancel button par click event lagaya.
//
// Jab user Cancel button dabayega,
// resetForm function execute hoga.
//
// Isse Edit mode cancel ho jayega.
// Original Todo List ka text change nahi hoga.
cancelBtn.addEventListener("click", resetForm); // [STEP 10 NAYA]


// ============================================================
// STEP 11: POORI TODO LIST EK SAATH DELETE KARNA
// ============================================================

// Clear button par click event lagaya.
//
// Jab user Sab Hatao button dabayega,
// tab ye function execute hoga.
clearBtn.addEventListener("click", () => { // [STEP 11 NAYA]


  // confirm() browser mein confirmation popup dikhata hai.
  //
  // OK dabane par true return hota hai.
  // Cancel dabane par false return hota hai.
  //
  // ! ka matlab hai NOT.
  // Agar user Cancel dabata hai, to !false = true ho jayega
  // aur return function ko yahin rok dega.
  //
  // Isse galti se saare Todo delete nahi honge.
  if (!confirm("Pakka sab hatana hai?")) return; // [STEP 11 NAYA]


  // todoList.innerHTML = "" ka matlab hai
  // ul ke andar ka poora HTML content empty kar do.
  //
  // Isse saare Todo items ek saath page se remove ho jayenge.
  todoList.innerHTML = ""; // [STEP 11 NAYA]


  // Agar user Edit mode mein tha,
  // to form ko bhi normal Add mode mein wapas le aao.
  resetForm(); // [STEP 11 NAYA]


  // Ab Todo List empty ho chuki hai.
  // saveTodos() empty array ko localStorage mein save karega.
  //
  // Isse refresh karne par purane Todo wapas nahi aayenge.
  saveTodos(); // [STEP 11 NAYA]

}); // [STEP 11 NAYA]
