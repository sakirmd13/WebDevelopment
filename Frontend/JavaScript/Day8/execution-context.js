// javaScript kaise internally work karti hai ?
// Execution context
// 1 phases creation
// 2 phases excution



// 1 phases creation
// var ke case me kya hoga
// let and const ke case me kya hoga
// function ke case me kya hoga
// ver function ke case me kya hoga
// let const function ke case me kya hoga

// 2 phases excution
// assinging function
// calling function
// evaluating  expresions

// Excution context
// 1) globle excution Context ye only one time create hota hai 
// 1) function excution Context our ye bar bar jab jab function call hoga 

var a = 5;
let b = 10;
console.log(a+b)


// debugger 

function fun1(){
    console.log("Hi")
}
fun1()

function fun(){
    let num1=10;
    let num2=20;
    return num1 + num2
}

const result= fun()
console.log(result)