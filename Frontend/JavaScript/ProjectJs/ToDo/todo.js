// let todos = ["AJ", "KL", "Persho"];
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

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#input-todo");
const todoList = document.querySelector("#todo-list");
const formBtn = document.querySelector("#form-btn");
todoForm.addEventListener("submit", (e) => {
  e.preventDefault(); //ye kyu likhte hai iska kya kaam hai
  const todoValue = todoInput.value.trim();


  if (!todoValue){
    return
  }
  //   let newTodo = {
  //     id: Date.now(),
  //     text: todoValue,
  //     isCompleted: false,
  //   };
  //   //   todos.push(todoValue); //this for saving
  //   todos.push(newTodo);
  //   //   addTodo(todoValue)
  //   addTodo(newTodo);

  if (editTodoId) {
    todos = todos.map((todo) => {
      if (todo.id === Number(editTodoId)) {
        return {
          ...todo,
          text: todoValue,
        };
      }
      return todo;
    });
    todoInput.value=""
    randerTodo();
  } else {
    let newTodo = {
      id: Date.now(),
      text: todoValue,
      isCompleted: false,
    };
    todos.push(newTodo);
    addTodo(newTodo);
  }
  //   console.log(todoInput.value);
  //   console.log("under function todo:", todos);

  //   randerTodo(); //jab koi naya toto add hoga first update todos render ho jayega
});

function randerTodo() {
  todoList.innerHTML = "";
  //   todoList.textContent = ""; //dono sahi hai
  todos.forEach(function (todo) {
    // const li = document.createElement("li");
    // li.textContent = todo;
    // todoList.append(li);
    addTodo(todo);
  });
}
randerTodo(); //jab pahli bar file execute hogi  tab exsiting  todo render ho jayegi

function addTodo(todo) {
  const li = document.createElement("li");
  //   li.textContent = todo;
  //   li.textContent = todo.text;
  {
    /* <li data-id="1" class="flex gap-2 border border-slate-300 p-4 rounded-2xl"> */
  }
  li.dataset.id = todo.id;
  //   li.setAttribute("Class","flex gap-2 border border-slate-300 p-4 rounded-2xl")
  li.className = `flex gap-2 border border-slate-300 p-4 rounded-2xl`;
  li.innerHTML = ` <!-- Todo Template-->
                    <input  data-action="toggle" data-id=${todo.id} type="checkbox" ${todo.isCompleted === true ? "checked" : ""}>
                    <p class="flex-1 ${todo.isCompleted ? "line-through text-gray-400" : ""}">${todo.text}</p>

                    <div class="flex  gap-2">
                        <button data-id=${todo.id} data-action="edit" class="text-amber-300">Edit</button>
                        <button data-id=${todo.id} data-action="delete"  class="text-red-700">Delete</button>
                    </div>
                `;
  todoList.append(li);
}

//flag
let editTodoId = null;
//event delegration
todoList.addEventListener("click", (e) => {
  let li = e.target.closest("li");
  let btn = e.target.closest("button");
  let id = li?.dataset?.id;
  let action = btn?.dataset.action;

//   let checkbox = e.target.closest('input[type="checkbox"]'); //css selector to slect inly checkbox
  //   console.log(btn);
  //   console.log(btn?.dataAction);
  //   console.log(btn?.dataset.action);
  if (action === "edit") {
    console.log("editing .....");
    editTodo(id);
  }
  if (action === "delete") {
    // e.target.closest('li').remove()
    // console.log("deleting .....");
    // todos=todos.filter((todo)=>{
    //     if(todo.id !== Number(id)){
    //         return todo
    //     }
    // })
    // randerTodo()
    deleteTodo(e, id);
  }
  if (action==="toggle") {
    todos = todos.map((todo) => {
      if (todo.id === Number(id)) {
        return {
          ...todo,
          isCompleted: !todo.isCompleted,
        };
      }
      return todo;
    });
    randerTodo()
  }
});

function deleteTodo(e, id) {
  e.target.closest("li").remove();
  console.log("deleting .....");
  todos = todos.filter((todo) => {
    if (todo.id !== Number(id)) {
      return todo;
    }
  });
}
function editTodo(id) {
  editTodoId = id;
  //find method kya karta hai
  let currenTodos = todos.find((todo) => {
    if (todo.id === Number(id)) {
      return todo;
    }
  });
  // object return karega
  // todoInput.value=currenTodos
  // todoInput.value="sakir"
  todoInput.value = currenTodos.text;

  // edit button ko update button me change karna
  formBtn.classList.remove("bg-black");
  formBtn.classList.add("bg-red-600");
  formBtn.textContent = "Update";
}
