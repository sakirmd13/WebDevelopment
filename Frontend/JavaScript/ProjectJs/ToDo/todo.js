
// ============================================================
//                  TODO APP - COMPLETE JAVASCRIPT
// ============================================================
//
// Is project mein hum ye features banayenge:
//
// 1. Existing Todo show karna
// 2. New Todo add karna
// 3. Todo edit karna
// 4. Edited Todo update karna
// 5. Todo delete karna
// 6. Todo complete / incomplete karna
// 7. Total task count dynamically update karna
// 8. Completed task count dynamically update karna
// 9. Edit ko Cancel karna
//
// ============================================================
// STEP 1: TODO DATA / ARRAY
// ============================================================

// let todos = ["AJ", "KL", "Persho"];
//
// Ye tumhara purana array tha.
// Isme sirf Todo ka text store hota tha.
//
// Problem:
// Humein ye pata nahi chal sakta tha ki Todo complete hai ya nahi.
//
// Isliye ab hum array ke andar objects store kar rahe hain.

// Har Todo object ke andar 3 properties hain:
//
// id          = Har Todo ki unique identity.
// text        = Todo ka actual text.
// isCompleted = Todo complete hui hai ya nahi.

let todos = [
  {
    id: Date.now() + 1,
    text: "AJ",
    isCompleted: true,
  },
  {
    id: Date.now() + 2,
    text: "Kl",
    isCompleted: false,
  },
  {
    id: Date.now() + 3,
    text: "Perso",
    isCompleted: false,
  },
];

// Date.now():
// Current time ko milliseconds mein return karta hai.
//
// +1, +2, +3:
// Starting ke Todo objects ko alag IDs dene ke liye use kiya hai.
//
// isCompleted: true:
// Matlab Todo complete hai.
//
// isCompleted: false:
// Matlab Todo abhi complete nahi hui hai.


// ============================================================
// STEP 2: HTML ELEMENTS SELECT KARNA
// ============================================================

// document:
// Current HTML document ko represent karta hai.
//
// querySelector():
// HTML mein diye gaye CSS selector ki help se element find karta hai.
//
// # ka matlab ID selector hota hai.

// HTML form ko select kar rahe hain.
const todoForm = document.querySelector("#todo-form");

// User jis input field mein Todo likhega, use select kar rahe hain.
const todoInput = document.querySelector("#input-todo");

// Jis ul ke andar saare Todo items show honge, use select kar rahe hain.
const todoList = document.querySelector("#todo-list");

// Add / Update button ko select kar rahe hain.
const formBtn = document.querySelector("#form-btn");

// Total tasks show karne wale element ko select kar rahe hain.
const taskCount = document.querySelector("#task-count");

// Completed tasks show karne wale element ko select kar rahe hain.
const completeCount = document.querySelector("#complete-count");

// Cancel button ko select kar rahe hain.
const cancelBtn = document.querySelector("#cancel-btn");


// ============================================================
// STEP 3: EDIT MODE KO TRACK KARNA
// ============================================================

// Flag ka matlab hota hai ek aisi value
// jisse hum kisi condition ya state ko track kar sakein.
//
// editTodoId = null:
// Iska matlab abhi koi Todo edit nahi ho rahi hai.
//
// Jab user Edit button click karega,
// tab editTodoId mein us Todo ki ID store hogi.
//
// ID stored hai:
// Matlab hum Edit / Update mode mein hain.
//
// null hai:
// Matlab hum normal Add mode mein hain.

let editTodoId = null;


// ============================================================
// STEP 4: FORM SUBMIT EVENT
// ============================================================

// addEventListener():
// Kisi element par hone wale event ko listen karta hai.
//
// "submit":
// Jab form submit hota hai tab callback function execute hota hai.
//
// e:
// Event object hai jo browser event ki information deta hai.

todoForm.addEventListener("submit", (e) => {

  // ----------------------------------------------------------
  // 4.1: preventDefault()
  // ----------------------------------------------------------

  e.preventDefault();

  // Form ka default behavior submit hone par page reload
  // ya navigation karna ho sakta hai.
  //
  // preventDefault():
  // Browser ke default form submission behavior ko rokta hai.
  //
  // Hum page reload nahi karna chahte.
  // Todo ko JavaScript se hi add / update karna hai.


  // ----------------------------------------------------------
  // 4.2: INPUT KI VALUE LENA
  // ----------------------------------------------------------

  const todoValue = todoInput.value.trim();

  // todoInput.value:
  // Input field mein user ne jo text likha hai, wo return karta hai.
  //
  // trim():
  // Text ke starting aur ending ke extra spaces remove karta hai.
  //
  // Example:
  // "   Learn JavaScript   "
  //
  // trim() ke baad:
  // "Learn JavaScript"
  //
  // Beech ke spaces remove nahi hote.


  // ----------------------------------------------------------
  // 4.3: EMPTY INPUT CHECK KARNA
  // ----------------------------------------------------------

  // Agar todoValue empty string "" hai,
  // to !todoValue ka result true hoga.
  //
  // ! logical NOT operator hai.
  //
  // !""    = true
  // !"AJ"  = false
  //
  // Agar input empty hai to return karke function stop kar do.

  if (!todoValue) {
    return;
  }


  // ----------------------------------------------------------
  // 4.4: ADD KARNA HAI YA UPDATE, YE CHECK KARNA
  // ----------------------------------------------------------

  // editTodoId mein agar ID stored hai,
  // iska matlab user existing Todo edit kar raha hai.
  //
  // Agar editTodoId null hai,
  // to nayi Todo add hogi.

  if (editTodoId) {

    // ========================================================
    // 4.5: EXISTING TODO UPDATE KARNA
    // ========================================================

    // map():
    // Array ke har element par callback function chalata hai.
    // Ek naya array return karta hai.
    //
    // Hum jis Todo ki ID match hogi,
    // sirf us Todo ka text update karenge.

    todos = todos.map((todo) => {

      // Current Todo ki ID ko editTodoId se compare kar rahe hain.
      //
      // Number(editTodoId):
      // HTML dataset se ID string ke form mein milti hai.
      // Number() use number mein convert karta hai.

      if (todo.id === Number(editTodoId)) {

        // Spread operator (...todo):
        // Existing Todo object ki saari properties copy karta hai.
        //
        // text: todoValue:
        // Purane text ko naye text se replace karta hai.
        //
        // ID aur isCompleted ki value same rahegi.

        return {
          ...todo,
          text: todoValue,
        };
      }

      // Agar ID match nahi hui,
      // to current Todo ko bina change kiye return kar do.

      return todo;
    });

    // Update hone ke baad form ko normal Add mode mein la rahe hain.
    resetFormState();

  } else {

    // ========================================================
    // 4.6: NEW TODO ADD KARNA
    // ========================================================

    // Naya Todo object create kar rahe hain.

    let newTodo = {
      // Nayi Todo ki unique ID.
      id: Date.now(),

      // User ke input ka text.
      text: todoValue,

      // Nayi Todo initially incomplete hogi.
      isCompleted: false,
    };

    // push():
    // Array ke end mein naya element add karta hai.
    //
    // Ab newTodo hamare todos array ka part ban gaya hai.

    todos.push(newTodo);

    // addTodo(newTodo);
    // Ye tumhara pehle ka direct rendering wala code tha.
    // Ab neeche randerTodo() call karenge,
    // jo saari Todo list aur counters update karega.
  }


  // ----------------------------------------------------------
  // 4.7: INPUT FIELD CLEAR KARNA
  // ----------------------------------------------------------

  // Add ya Update hone ke baad input field khali kar rahe hain.

  todoInput.value = "";


  // ----------------------------------------------------------
  // 4.8: UPDATED LIST SCREEN PAR SHOW KARNA
  // ----------------------------------------------------------

  // randerTodo():
  // Updated todos array ke according saari Todo list render karega.
  // Total aur Completed counters bhi update karega.

  randerTodo();

});


// ============================================================
// STEP 5: TODO LIST RENDER KARNA
// ============================================================

// Render ka matlab:
// Data ko HTML elements mein convert karke browser screen par show karna.
//
// Jab bhi Todo add, update, delete ya complete hogi,
// hum is function ko call karenge.

function randerTodo() {

  // ----------------------------------------------------------
  // 5.1: PURANI TODO LIST CLEAR KARNA
  // ----------------------------------------------------------

  todoList.innerHTML = "";

  // innerHTML = "":
  // todo-list ke andar ka existing HTML remove kar deta hai.
  //
  // Hum purani list clear karte hain,
  // taaki latest todos array se list dobara bana sakein.
  //
  // Agar clear nahi karenge,
  // to baar-baar render hone par duplicate Todo items aa sakte hain.


  // ----------------------------------------------------------
  // 5.2: ARRAY KE HAR TODO KO SCREEN PAR SHOW KARNA
  // ----------------------------------------------------------

  todos.forEach(function (todo) {

    // forEach():
    // Array ke har element par ek baar function execute karta hai.
    //
    // todo:
    // Current iteration ka Todo object hai.
    //
    // Example:
    // First iteration  = AJ
    // Second iteration = Kl
    // Third iteration  = Perso

    // const li = document.createElement("li");
    // li.textContent = todo;
    // todoList.append(li);
    //
    // Ye tumhara purana basic example tha.
    // Ab addTodo() function complete Todo item banayega.

    addTodo(todo);

  });


  // ----------------------------------------------------------
  // 5.3: TOTAL TASK COUNT UPDATE KARNA
  // ----------------------------------------------------------

  taskCount.textContent = `TASK: ${todos.length}`;

  // todos.length:
  // Array mein total kitne elements hain, wo batata hai.
  //
  // Example:
  // Agar todos array mein 3 objects hain,
  // to todos.length = 3
  //
  // Screen par:
  // TASK: 3


  // ----------------------------------------------------------
  // 5.4: COMPLETED TASK COUNT UPDATE KARNA
  // ----------------------------------------------------------

  completeCount.textContent = `COMPLETED: ${todos.filter((todo) => todo.isCompleted).length}`;

  // filter():
  // Array ke un elements ka naya array banata hai
  // jo di gayi condition ko satisfy karte hain.
  //
  // todo.isCompleted:
  // true hai to Todo completed hai.
  // false hai to Todo incomplete hai.
  //
  // Example:
  // AJ    = true
  // Kl    = false
  // Perso = false
  //
  // filter() sirf AJ ko select karega.
  // Filtered array ki length 1 hogi.
  //
  // Screen par:
  // COMPLETED: 1

}


// ============================================================
// STEP 6: INITIAL RENDER
// ============================================================

// JavaScript file execute hote hi randerTodo() call hoga.
//
// Iska matlab:
// Page open hote hi todos array ke existing tasks screen par show honge.
//
// Agar ye function call nahi karenge,
// to array mein data hone ke bawajood Todo list automatically show nahi hogi.

randerTodo();


// ============================================================
// STEP 7: EK TODO KA HTML CREATE KARNA
// ============================================================

// addTodo() function ko ek Todo object milega.
//
// Example:
// {
//   id: 123,
//   text: "Learn JavaScript",
//   isCompleted: false
// }

function addTodo(todo) {

  // ----------------------------------------------------------
  // 7.1: NAYA li ELEMENT CREATE KARNA
  // ----------------------------------------------------------

  const li = document.createElement("li");

  // document.createElement("li"):
  // JavaScript memory mein ek naya li element create karta hai.
  //
  // Abhi ye page par show nahi hua hai.
  // Page par show karne ke liye append() use karenge.


  // ----------------------------------------------------------
  // 7.2: TODO KI ID STORE KARNA
  // ----------------------------------------------------------

  // Ye tumhara HTML ka example hai:
  {
    /* <li data-id="1" class="flex gap-2 border border-slate-300 p-4 rounded-2xl"> */
  }

  li.dataset.id = todo.id;

  // dataset:
  // HTML ke data-* attributes ko JavaScript se access karne deta hai.
  //
  // dataset.id = todo.id:
  // li element par data-id attribute set karta hai.
  //
  // Example:
  // <li data-id="123">
  //
  // Is ID ki help se hum pata laga sakte hain
  // ki user ne kis Todo par Edit, Delete ya Complete click kiya.


  // ----------------------------------------------------------
  // 7.3: li KO CSS CLASSES DENA
  // ----------------------------------------------------------

  // Ye tumhara purana setAttribute example hai:
  // li.setAttribute("Class","flex gap-2 border border-slate-300 p-4 rounded-2xl")

  li.className = `flex gap-2 border border-slate-300 p-4 rounded-2xl`;

  // className:
  // Element ki CSS classes set karne ke liye use hota hai.
  //
  // flex:
  // Elements ek row mein arrange honge.
  //
  // gap-2:
  // Elements ke beech spacing.
  //
  // border:
  // Border show hoga.
  //
  // p-4:
  // Padding milegi.
  //
  // rounded-2xl:
  // Rounded corners honge.


  // ----------------------------------------------------------
  // 7.4: TODO KA COMPLETE HTML CREATE KARNA
  // ----------------------------------------------------------

  li.innerHTML = ` <!-- Todo Template-->

                    <input
                        data-action="toggle"
                        data-id=${todo.id}
                        ${todo.isCompleted === true ? "checked" : ""}
                        type="checkbox"
                    >

                    <p class="flex-1 ${todo.isCompleted ? "line-through text-gray-400" : ""} ">${todo.text}</p>

                    <div class="flex gap-2">

                        <button data-id=${todo.id} data-action="edit" class="text-amber-300">Edit</button>

                        <button data-id=${todo.id} data-action="delete" class="text-red-700">Delete</button>

                    </div>
                `;

  // ----------------------------------------------------------
  // 7.5: CREATED li KO ACTUAL PAGE PAR ADD KARNA
  // ----------------------------------------------------------

  todoList.append(li);

  // append():
  // Created li element ko todo-list ke andar add karta hai.
  //
  // Ab ye Todo browser screen par visible ho jayegi.
}


// ============================================================
// STEP 8: EVENT DELEGATION
// ============================================================

// Event Delegation ka matlab:
// Child elements ke events ko parent element par handle karna.
//
// Hamare case mein:
// Parent   = todoList
// Children = Checkbox, Edit button, Delete button
//
// Har Todo ke button par alag listener lagane ki zaroorat nahi.
// Sirf parent par ek listener lagaya hai.

todoList.addEventListener("click", (e) => {

  // ----------------------------------------------------------
  // 8.1: CLICK KI GAYI TODO KA li ELEMENT FIND KARNA
  // ----------------------------------------------------------

  let li = e.target.closest("li");

  // e.target:
  // Jis actual element par user ne click kiya hai.
  //
  // closest("li"):
  // Click kiye gaye element se lekar uske parents mein
  // sabse paas wala li element find karta hai.
  //
  // Example:
  // User Edit button par click karta hai.
  // e.target = Edit button
  // closest("li") = Us Todo ka li


  // ----------------------------------------------------------
  // 8.2: CLICK KIYE GAYE ACTION ELEMENT KO FIND KARNA
  // ----------------------------------------------------------

  // let btn = e.target.closest("button");

  let actionElement = e.target.closest("[data-action]");

  // closest("[data-action]"):
  // Aisa nearest element find karega jiske paas data-action attribute hai.
  //
  // Isliye ye checkbox aur buttons dono ko handle kar sakta hai.
  //
  // Sirf closest("button") use karte,
  // to checkbox ka action detect nahi hota.


  // ----------------------------------------------------------
  // 8.3: TODO KI ID AUR ACTION NIKALNA
  // ----------------------------------------------------------

  // let action = btn?.dataset.action;

  let id = li?.dataset?.id;

  // li.dataset.id:
  // Current Todo ki ID deta hai.
  //
  // ?. optional chaining:
  // Agar li null ya undefined hua,
  // to error throw karne ke bajaye undefined return hoga.


  let action = actionElement?.dataset.action;

  // data-action ki value nikal rahe hain.
  //
  // Example:
  // Edit button click   -> "edit"
  // Delete button click -> "delete"
  // Checkbox click      -> "toggle"


  // ----------------------------------------------------------
  // 8.4: EDIT ACTION
  // ----------------------------------------------------------

  if (action === "edit") {

    console.log("editing .....");

    // User ne Edit button click kiya.
    // startEditTodo() ko selected Todo ki ID bhej rahe hain.

    startEditTodo(id);
  }


  // ----------------------------------------------------------
  // 8.5: DELETE ACTION
  // ----------------------------------------------------------

  if (action === "delete") {

    // User ne Delete button click kiya.
    // deleteTodo() ko event aur Todo ki ID bhej rahe hain.

    deleteTodo(e, id);
  }


  // ----------------------------------------------------------
  // 8.6: COMPLETE / INCOMPLETE ACTION
  // ----------------------------------------------------------

  if (action === "toggle") {

    // map():
    // Har Todo ko check karenge.
    // Jiski ID match hogi uska isCompleted update karenge.

    todos = todos.map((todo) => {

      if (todo.id === Number(id)) {

        // Spread operator existing object ki properties copy karta hai.
        //
        // !todo.isCompleted:
        // true ko false aur false ko true bana deta hai.
        //
        // Isse checkbox toggle behavior create hota hai.

        return {
          ...todo,
          isCompleted: !todo.isCompleted,
        };
      }

      // Baaki Todo objects ko same return kar do.
      return todo;
    });

    // Updated data ke according list aur counters dobara render honge.

    randerTodo();
  }

});


// ============================================================
// STEP 9: TODO DELETE KARNA
// ============================================================

// Ye tumhara purana commented code hai.
// Isko remove nahi kiya gaya hai.
//
// function deleteTodo(e, id) {
//   e.target.closest("li").remove();
//   console.log("deleting .....");
//   todos = todos.filter((todo) => {
//     if (todo.id !== Number(id)) {
//       return todo;
//     }
//     randerTodo();
//   });
// }
//
// Purane code mein tum DOM se li ko directly remove kar rahe the.
// Lekin sirf HTML remove karne se todos array ka data
// automatically delete nahi hota.
//
// Isliye pehle array update karenge,
// phir updated array ko screen par render karenge.

function deleteTodo(e, id) {

  // ----------------------------------------------------------
  // 9.1: ARRAY SE TODO REMOVE KARNA
  // ----------------------------------------------------------

  todos = todos.filter((todo) => todo.id !== Number(id));

  // filter():
  // Har Todo ki ID check karta hai.
  //
  // todo.id !== Number(id):
  // Jis Todo ki ID selected ID ke equal nahi hai,
  // sirf us Todo ko naye array mein rakho.
  //
  // Jiski ID match ho gayi,
  // wo naye array mein include nahi hogi.
  //
  // Example:
  // IDs = [101, 102, 103]
  // Delete ID = 102
  //
  // New array = [101, 103]


  // ----------------------------------------------------------
  // 9.2: UPDATED LIST RENDER KARNA
  // ----------------------------------------------------------

  randerTodo();

  // Ab deleted Todo screen se bhi remove ho jayegi.
  // Total task aur completed task counters bhi update honge.
  //
  // Agar last Todo delete kar di,
  // to TASK: 0 show hoga.
}


// ============================================================
// STEP 10: TODO EDIT KARNA
// ============================================================

// Jab user Edit button click karega,
// ye function execute hoga.

function startEditTodo(id) {

  // ----------------------------------------------------------
  // 10.1: EDIT HONE WALI TODO KI ID STORE KARNA
  // ----------------------------------------------------------

  editTodoId = id;

  // User ne jis Todo par Edit click kiya,
  // uski ID editTodoId mein save ho jayegi.
  //
  // Ab form submit hone par JavaScript samajh jayegi
  // ki nayi Todo add nahi karni, existing Todo update karni hai.


  // ----------------------------------------------------------
  // 10.2: find() METHOD SE TODO OBJECT FIND KARNA
  // ----------------------------------------------------------

  let currenTodos = todos.find((todo) => {

    // find():
    // Array mein pehla element return karta hai
    // jo di gayi condition ko satisfy karta hai.

    if (todo.id === Number(id)) {
      return todo;
    }

  });

  // Example:
  // Agar id 102 hai,
  // to find() ID 102 wala complete Todo object return karega.
  //
  // Example object:
  // {
  //   id: 102,
  //   text: "Learn JavaScript",
  //   isCompleted: false
  // }


  // ----------------------------------------------------------
  // 10.3: INPUT MEIN EXISTING TODO KA TEXT SHOW KARNA
  // ----------------------------------------------------------

  // todoInput.value = currenTodos;
  // Agar poora object assign karenge to input mein object ki
  // string representation aa sakti hai.

  // todoInput.value = "sakir";
  // Ye sirf example hai ki input mein text kaise set hota hai.

  todoInput.value = currenTodos.text;

  // currenTodos.text:
  // Find kiye gaye object ki text property return karega.
  //
  // Ab user input field mein existing Todo ka naam dekh sakta hai.
  // User is text ko edit kar sakta hai.


  // ----------------------------------------------------------
  // 10.4: ADD BUTTON KO UPDATE BUTTON BANANA
  // ----------------------------------------------------------

  // Pehle black background class remove kar rahe hain.

  formBtn.classList.remove("bg-black");

  // Red background class add kar rahe hain.

  formBtn.classList.add("bg-red-600");

  // Button ka text Add se Update kar rahe hain.

  formBtn.textContent = "Update";


  // ----------------------------------------------------------
  // 10.5: CANCEL BUTTON VISIBLE KARNA
  // ----------------------------------------------------------

  // Starting mein Cancel button par hidden class lagi hui thi.
  // remove("hidden") se button visible ho jayega.

  cancelBtn.classList.remove("hidden");
}


// ============================================================
// STEP 11: FORM KO NORMAL MODE MEIN RESET KARNA
// ============================================================

// Is function ka kaam:
// Edit mode ko band karke form ko wapas Add mode mein lana.
//
// Ye function do jagah kaam aayega:
// 1. Todo Update hone ke baad.
// 2. Cancel button click hone par.

function resetFormState() {

  // ----------------------------------------------------------
  // 11.1: EDIT ID RESET KARNA
  // ----------------------------------------------------------

  editTodoId = null;

  // null ka matlab:
  // Abhi koi Todo edit nahi ho rahi.
  //
  // Isliye next form submit par nayi Todo add hogi.


  // ----------------------------------------------------------
  // 11.2: INPUT FIELD CLEAR KARNA
  // ----------------------------------------------------------

  todoInput.value = "";

  // Input field ko empty kar rahe hain.


  // ----------------------------------------------------------
  // 11.3: BUTTON KA COLOR RESET KARNA
  // ----------------------------------------------------------

  formBtn.classList.remove("bg-red-600");

  // Edit mode ka red background remove kar rahe hain.

  formBtn.classList.add("bg-black");

  // Normal Add mode ka black background wapas add kar rahe hain.


  // ----------------------------------------------------------
  // 11.4: BUTTON KA TEXT RESET KARNA
  // ----------------------------------------------------------

  formBtn.textContent = "Add";

  // Update ko wapas Add bana rahe hain.


  // ----------------------------------------------------------
  // 11.5: CANCEL BUTTON HIDE KARNA
  // ----------------------------------------------------------

  cancelBtn.classList.add("hidden");

  // Cancel button par hidden class wapas add kar di.
  // Ab button screen par visible nahi hoga.
}


// ============================================================
// STEP 12: CANCEL BUTTON
// ============================================================

// Cancel button par click event listener laga rahe hain.

cancelBtn.addEventListener("click", () => {

  // User ne agar Edit click kar diya,
  // ya wo editing nahi karna chahta,
  // to Cancel button click karke edit mode band kar sakta hai.

  resetFormState();

  // resetFormState() call hone par:
  //
  // 1. editTodoId = null ho jayega.
  // 2. Input field clear ho jayegi.
  // 3. Button ka color black ho jayega.
  // 4. Button ka text Add ho jayega.
  // 5. Cancel button hide ho jayega.
});
