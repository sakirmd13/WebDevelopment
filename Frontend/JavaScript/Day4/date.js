// Date

// date 1 jan 1970 se lekar ab tak ke milliseconds ko represent karta hai. Ye ek number hai jo ki 1 jan 1970 se lekar ab tak ke milliseconds ko represent karta hai. Ye number har second me badhta hai. Iska use hum date aur time ko represent karne ke liye karte hai.


// unix timestamp ka use karte hai date aur time ko represent karne ke liye. Ye ek number hai jo ki 1 jan 1970 se lekar ab tak ke seconds ko represent karta hai. Ye number har second me badhta hai. Iska use hum date aur time ko represent karne ke liye karte hai.

// Date.now() ka use karte hai current timestamp ko get karne ke liye. Ye ek number return karta hai jo ki 1 jan 1970 se lekar ab tak ke milliseconds ko represent karta hai. Ye number har second me badhta hai. Iska use hum date aur time ko represent karne ke liye karte hai.
console.log(Date.now()) // Output: 1680000000000 (current timestamp in milliseconds)

// Date.UTC() ka use karte hai date aur time ko represent karne ke liye. Ye ek number return karta hai jo ki 1 jan 1970 se lekar ab tak ke milliseconds ko represent karta hai. Ye number har second me badhta hai. Iska use hum date aur time ko represent karne ke liye karte hai. Ye function 7 arguments leta hai: year, month, day, hour, minute, second, millisecond. Month ka value 0 se lekar 11 tak hota hai. Yani January ka value 0 hota hai aur December ka value 11 hota hai.
console.log(Date.UTC(2024, 0, 1)) // Output: 1704067200000 (timestamp for January 1, 2024)


let date = new Date();
// new Date() ka use karte hai current date aur time ko get karne ke liye. Ye ek object return karta hai jo ki current date aur time ko represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai.
console.log(date) // Output: current date and time


// date.getFullYear() ka use karte hai current year ko get karne ke liye. Ye ek number return karta hai jo ki current year ko represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai.
console.log(date.getFullYear()) // Output: current year


// date.getMonth() ka use karte hai current month ko get karne ke liye. Ye ek number return karta hai jo ki current month ko represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai. Month ka value 0 se lekar 11 tak hota hai. Yani January ka value 0 hota hai aur December ka value 11 hota hai.
console.log(date.getMonth()) // Output: current month (0-11)


// date.getDate() ka use karte hai current date ko get karne ke liye. Ye ek number return karta hai jo ki current date ko represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai.
console.log(date.getDate()) // Output: current date (1-31)



// date.getDay() ka use karte hai current day ko get karne ke liye. Ye ek number return karta hai jo ki current day ko represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai. Day ka value 0 se lekar 6 tak hota hai. Yani Sunday ka value 0 hota hai aur Saturday ka value 6 hota hai.
console.log(date.getDay()) // Output: current day (0-6)

// date.getHours() ka use karte hai current hour ko get karne ke liye. Ye ek number return karta hai jo ki current hour ko represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai. Hour ka value 0 se lekar 23 tak hota hai. Yani 12 AM ka value 0 hota hai aur 11 PM ka value 23 hota hai.
console.log(date.getHours()) // Output: current hour (0-23)

// date.getMinutes() ka use karte hai current minute ko get karne ke liye. Ye ek number return karta hai jo ki current minute ko represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai. Minute ka value 0 se lekar 59 tak hota hai.
console.log(date.getMinutes()) // Output: current minute (0-59)

// date.getSeconds() ka use karte hai current second ko get karne ke liye. Ye ek number return karta hai jo ki current second ko represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai. Second ka value 0 se lekar 59 tak hota hai.
console.log(date.getSeconds()) // Output: current second (0-59)



// date.toLocaleDateString() ka use karte hai current date ko local format me get karne ke liye. Ye ek string return karta hai jo ki current date ko local format me represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai.
console.log(date.toLocaleDateString()) // Output: current date in local format


// date.toLocaleTimeString() ka use karte hai current time ko local format me get karne ke liye. Ye ek string return karta hai jo ki current time ko local format me represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai.
console.log(date.toLocaleTimeString()) // Output: current time in local format


// date.toLocaleString() ka use karte hai current date aur time ko local format me get karne ke liye. Ye ek string return karta hai jo ki current date aur time ko local format me represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai.
console.log(date.toLocaleString()) // Output: current date and time in local format

// date.toISOString() ka use karte hai current date aur time ko ISO format me get karne ke liye. Ye ek string return karta hai jo ki current date aur time ko ISO format me represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai.
console.log(date.toISOString()) // Output: current date and time in ISO format



// date.toDateString() ka use karte hai current date ko string format me get karne ke liye. Ye ek string return karta hai jo ki current date ko string format me represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai.
console.log(date.toDateString) // Output: current date in string format

// date.toTimeString() ka use karte hai current time ko string format me get karne ke liye. Ye ek string return karta hai jo ki current time ko string format me represent karta hai. Iska use hum date aur time ko represent karne ke liye karte hai.
console.log(date.toTimeString()) // Output: current time in string format