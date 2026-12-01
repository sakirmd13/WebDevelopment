// Number Methods in JavaScript
// Number.isFinite() ka use karte hai ye check karne ke liye ki given value finite number hai ya nahi. Agar value finite number hai to ye true return karega aur agar value infinite number hai to ye false return karega. Yani agar aapko check karna hai ki given value finite number hai ya nahi to aap Number.isFinite(value) likh sakte hai. Ye function ek argument leta hai: value jisko check karna hai.
console.log(Number.isFinite(Infinity))
console.log(Number.isFinite(54))
console.log(Number.isFinite(parseInt("54")))

// Number.parseInt() ka use karte hai string ko integer me convert karne ke liye. Yani agar aapko string "54" ko integer 54 me convert karna hai to aap Number.parseInt("54") likh sakte hai. Ye function ek argument leta hai: string jisko integer me convert karna hai.
console.log(Number.parseInt("54"))


// Number.parseFloat() ka use karte hai string ko floating point number me convert karne ke liye. Yani agar aapko string "54.5" ko floating point number 54.5 me convert karna hai to aap Number.parseFloat("54.5") likh sakte hai. Ye function ek argument leta hai: string jisko floating point number me convert karna hai.
console.log(Number.parseFloat("54.5"))



// Number.toFixed() ka use karte hai number ko fixed point notation me convert karne ke liye. Yani agar aapko number 54.567 ko 2 decimal places me convert karna hai to aap num.toFixed(2) likh sakte hai. Ye function ek argument leta hai: number of decimal places jisko convert karna hai.
let num = 54.567
console.log(num.toFixed(2)) // Output: 54.57

let num1="54.5"
let num2 ="45.5"

console.log(Number.parseFloat(num1 )+ Number.parseFloat(num2))

// Number.toPrecision() ka use karte hai number ko specified precision me convert karne ke liye. Yani agar aapko number 54.567 ko 2 significant digits me convert karna hai to aap num.toPrecision(2) likh sakte hai. Ye function ek argument leta hai: number of significant digits jisko convert karna hai.
let num4 = 54.567
console.log(num4.toPrecision(2)) // Output: 55
let num3 =532524.4566758
console.log(num3.toPrecision(2)) // Output: 530000

console.log(num3.toFixed(2)) // Output: 532524.46


let str = "Hello World"
let email = "exapmle@email.com"
console.log(email.includes("@")) // Output: true
console.log(str.includes("Hello")) // Output: true
console.log(str.includes("hello")) // Output: false


console.log(email.includes("@") && email.includes(".com")) // Output: true