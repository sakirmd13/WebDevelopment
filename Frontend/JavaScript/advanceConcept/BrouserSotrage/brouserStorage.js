// <!-- brouser storage kya hota hai kyu use karte hai kaise dekhe kaha dekhe  -->
// <!-- local storege -->
// <!-- Aplication storage   -->

// <!-- local storege VS Aplication storage   -->

// .setItem(key,value)//key our value dono string hota hain 

let Storage = localStorage.setItem("num", "3");
let Storage1 = localStorage.setItem("num1", "6");
let Storage2 = localStorage.setItem("num2", "9");

//.getItem(key)
let result=localStorage.getItem("num")
console.log(result)

//.key(index)
let result1=localStorage.key("0")
let result2=localStorage.key("1")
console.log(result1)
console.log(result2)

//.removeItem(key)
// let result3=localStorage.removeItem("num")
// console.log(result3)

//.clear()
// let result4=localStorage.clear()
// console.log(result4)

let btn=document.querySelector("#clear-local-storage").addEventListener("click",()=>{
    localStorage.clear()
})
let btn1=document.querySelector("#add-session-storage").addEventListener("click",()=>{
    sessionStorage.setItem("session","item")
})

