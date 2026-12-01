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
// String.includes() ka use karte hai ye check karne ke liye ki given string me specified substring exist karti hai ya nahi. Agar substring exist karti hai to ye true return karega aur agar substring exist nahi karti hai to ye false return karega. Yani agar aapko check karna hai ki given string me specified substring exist karti hai ya nahi to aap str.includes(substring) likh sakte hai. Ye function ek argument leta hai: substring jisko check karna hai.
console.log(email.includes("@")) // Output: true
console.log(str.includes("Hello")) // Output: true
console.log(str.includes("hello")) // Output: false


console.log(email.includes("@") && email.includes(".com")) // Output: true


let fileName= "example.pdf"
// String.endsWith() ka use karte hai ye check karne ke liye ki given string specified substring se end hoti hai ya nahi. Agar string specified substring se end hoti hai to ye true return karega aur agar string specified substring se end nahi hoti hai to ye false return karega. Yani agar aapko check karna hai ki given string specified substring se end hoti hai ya nahi to aap str.endsWith(substring) likh sakte hai. Ye function ek argument leta hai: substring jisko check karna hai.
console.log(fileName.endsWith(".pdf")) // Output: true
console.log(fileName.endsWith(".png")) // Output: false
console.log(fileName.endsWith(".jpg")) // Output: false
console.log(fileName.endsWith(".pdf") || fileName.endsWith(".png") || fileName.endsWith(".jpg"));// Output: true

//string.replace() ka use karte hai ye replace karne ke liye specified substring ko given string me. Agar string me specified substring exist karti hai to ye usko replace karega aur agar string me specified substring exist nahi karti hai to ye original string return karega. Yani agar aapko replace karna hai specified substring ko given string me to aap str.replace(substring, newSubstring) likh sakte hai. Ye function do argument leta hai: substring jisko replace karna hai aur newSubstring jisko replace karna hai.
let str1 = "Hello World"
console.log(str1.replace("World", "JavaScript")) // Output: Hello JavaScript
console.log(str1.replace("world", "JavaScript")) // Output: Hello World


// string.replaceAll() ka use karte hai ye replace karne ke liye specified substring ko given string me. Agar string me specified substring exist karti hai to ye usko replace karega aur agar string me specified substring exist nahi karti hai to ye original string return karega. Yani agar aapko replace karna hai specified substring ko given string me to aap str.replaceAll(substring, newSubstring) likh sakte hai. Ye function do argument leta hai: substring jisko replace karna hai aur newSubstring jisko replace karna hai.
let str2 = "Hello World, Welcome to the World"
console.log(str2.replaceAll("World", "JavaScript")) // Output: Hello JavaScript, Welcome to the JavaScript

// isme ye hua ki ye case sensitive hai. Yani agar aapko replace karna hai specified substring ko given string me to aapko exact match karna hoga. Agar aapko case insensitive replace karna hai to aapko regular expression ka use karna hoga.
console.log(str2.replaceAll("world", "JavaScript")) // Output: Hello World, Welcome to the World