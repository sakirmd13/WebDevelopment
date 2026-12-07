
// ======================================================
// JAVASCRIPT DATE - COMPLETE HINGLISH GUIDE
// ======================================================

// Date object date aur time ko represent karta hai.

// JavaScript Date ka timestamp 1 January 1970, 00:00:00 UTC
// se milliseconds ke difference ko represent karta hai.

// Is starting point ko Unix Epoch kehte hain.
// JavaScript timestamps milliseconds mein hote hain.
// Unix timestamp commonly seconds mein represent hota hai.

// Important:
// JavaScript Date leap seconds ko separately count nahi karta.


// ======================================================
// 1. DATE.NOW()
// ======================================================

// Date.now() current timestamp milliseconds mein return karta hai.

console.log(Date.now());

// Unix timestamp seconds mein convert karna.

console.log(Math.floor(Date.now() / 1000));


// ======================================================
// 2. DATE OBJECT CREATION
// ======================================================

// A. Current date and time.

let currentDate = new Date();

console.log(currentDate);


// B. Timestamp se date create karna.

let timestampDate = new Date(1704067200000);

console.log(timestampDate);


// C. Date string se date create karna.
// ISO date-time string recommended format hai.

let stringDate = new Date("2024-01-01T10:30:00Z");

console.log(stringDate);

// Date string ke liye ISO format use karna sabse bharosemand aadat hai.
// ISO date-only string, jaise "2024-01-01", UTC ke roop mein parse hoti hai.
// ISO date-time mein Z ho to waqt UTC hota hai; +05:30 jaisa offset bhi likh sakte ho.
// Date-time string mein Z/offset na ho to waqt aam taur par device ke local timezone ka hota hai.
// Isi wajah se ek hi Date ko alag timezone mein print karne par ghadi ya calendar date badal sakti hai.
// Non-standard date strings har browser mein ek jaise parse hon, iski guarantee nahi.


// D. Individual values se date create karna.
// Format: year, monthIndex, day, hours, minutes, seconds, milliseconds.

// Important:
// Month index 0 se start hota hai.
// January = 0, December = 11.

let customDate = new Date(2024, 0, 1, 10, 30, 0);

console.log(customDate);


// ======================================================
// 3. DATE.UTC()
// ======================================================

// Date.UTC() UTC date ke milliseconds return karta hai.
// Ye Date object return nahi karta.

// Syntax:
// Date.UTC(year, monthIndex, day, hours, minutes, seconds, milliseconds)

let utcTimestamp = Date.UTC(2024, 0, 1);

console.log(utcTimestamp);

// UTC timestamp se Date object create karna.

let utcDate = new Date(utcTimestamp);

console.log(utcDate);

// Note:
// Date.UTC() mein year 0 se 99 ke beech ho to
// JavaScript usmein 1900 add karta hai.

console.log(Date.UTC(99, 0, 1));


// ======================================================
// 4. GET DATE METHODS
// ======================================================

// Getters Date object se date aur time ki information nikalte hain.

// getFullYear() - Full year return karta hai.

console.log(currentDate.getFullYear());

// getMonth() - Month index return karta hai (0-11).

console.log(currentDate.getMonth());

// getDate() - Month ki date return karta hai (1-31).

console.log(currentDate.getDate());

// getDay() - Weekday index return karta hai (0-6).
// Sunday = 0, Monday = 1, Saturday = 6.

console.log(currentDate.getDay());

// getHours() - Hours return karta hai (0-23).

console.log(currentDate.getHours());

// getMinutes() - Minutes return karta hai (0-59).

console.log(currentDate.getMinutes());

// getSeconds() - Seconds return karta hai (0-59).

console.log(currentDate.getSeconds());

// getMilliseconds() - Milliseconds return karta hai (0-999).

console.log(currentDate.getMilliseconds());

// getTime() - Timestamp milliseconds mein return karta hai.

console.log(currentDate.getTime());


// ======================================================
// 5. UTC GETTER METHODS
// ======================================================

// Local getter methods local timezone ke according values dete hain.
// UTC getter methods UTC timezone ke according values dete hain.

// Practical farq: 2024-01-01T00:00:00Z ek fixed UTC waqt hai.
// Asia/Kolkata mein local getters 05:30 dikhayenge, UTC getters 00:00.
// Local getter device ki setting follow karta hai; UTC getter timezone shift nahi karta.
// Date compare karte waqt zaroorat ho to getTime() ke timestamp compare karo.

// getUTCFullYear()

console.log(currentDate.getUTCFullYear());

// getUTCMonth()

console.log(currentDate.getUTCMonth());

// getUTCDate()

console.log(currentDate.getUTCDate());

// getUTCDay()

console.log(currentDate.getUTCDay());

// getUTCHours()

console.log(currentDate.getUTCHours());

// getUTCMinutes()

console.log(currentDate.getUTCMinutes());

// getUTCSeconds()

console.log(currentDate.getUTCSeconds());

// getUTCMilliseconds()

console.log(currentDate.getUTCMilliseconds());


// ======================================================
// 6. SET DATE METHODS
// ======================================================

// Setters Date object ki date aur time update karte hain.
// Ye original Date object ko modify karte hain.

let updateDate = new Date(2024, 0, 15);

// Year update karna.

updateDate.setFullYear(2025);

console.log(updateDate);

// Month update karna.
// January = 0, February = 1.

updateDate.setMonth(5);

console.log(updateDate);

// Month ki date update karna.

updateDate.setDate(20);

console.log(updateDate);

// Hours update karna.

updateDate.setHours(10);

console.log(updateDate);

// Minutes update karna.

updateDate.setMinutes(30);

console.log(updateDate);

// Seconds update karna.

updateDate.setSeconds(45);

console.log(updateDate);

// Milliseconds update karna.

updateDate.setMilliseconds(500);

console.log(updateDate);

// Timestamp set karna.

updateDate.setTime(1704067200000);

console.log(updateDate);


// ======================================================
// 7. UTC SETTER METHODS
// ======================================================

// UTC timezone ke according date aur time update karte hain.

let utcUpdateDate = new Date();

utcUpdateDate.setUTCFullYear(2025);
utcUpdateDate.setUTCMonth(5);
utcUpdateDate.setUTCDate(15);
utcUpdateDate.setUTCHours(12);
utcUpdateDate.setUTCMinutes(30);
utcUpdateDate.setUTCSeconds(45);

console.log(utcUpdateDate);


// ======================================================
// 8. DATE FORMATTING METHODS
// ======================================================

// toString() complete date aur time ko string mein convert karta hai.

console.log(currentDate.toString());

// toDateString() sirf date ka readable format deta hai.

console.log(currentDate.toDateString());

// toTimeString() sirf time ka readable format deta hai.

console.log(currentDate.toTimeString());

// toISOString() UTC timezone mein ISO format return karta hai.
// ISO format generally YYYY-MM-DDTHH:mm:ss.sssZ hota hai.

console.log(currentDate.toISOString());

// toUTCString() UTC date ko readable string mein return karta hai.

console.log(currentDate.toUTCString());

// toJSON() ISO formatted string return karta hai.

console.log(currentDate.toJSON());


// ======================================================
// 9. LOCALE FORMATTING
// ======================================================

// Locale methods date/time ko local language aur format mein dikhate hain.

// Sirf date.

console.log(currentDate.toLocaleDateString());

// Sirf time.

console.log(currentDate.toLocaleTimeString());

// Date aur time.

console.log(currentDate.toLocaleString());

// Specific locale select karna.

console.log(
  currentDate.toLocaleDateString("en-IN")
);

// Indian date format with time.

console.log(
  currentDate.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata"
  })
);


// ======================================================
// 10. INTL.DATETIMEFORMAT()
// ======================================================

// Intl.DateTimeFormat advanced date formatting ke liye use hota hai.
// Isse date ka format aur timezone customize kar sakte hain.

let formatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata"
});

console.log(formatter.format(currentDate));

// Date aur time dono format karna.

let dateTimeFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata"
});

console.log(dateTimeFormatter.format(currentDate));

// Weekday bhi show karna.

let weekdayFormatter = new Intl.DateTimeFormat("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata"
});

console.log(weekdayFormatter.format(currentDate));


// ======================================================
// 11. DATE.PARSE()
// ======================================================

// Date.parse() date string ko parse karke timestamp milliseconds
// return karta hai.

let parsedTimestamp = Date.parse("2024-01-01T00:00:00Z");

console.log(parsedTimestamp);

// Timestamp ko Date object mein convert karna.

console.log(new Date(parsedTimestamp));

// Invalid date string par NaN return ho sakta hai.

console.log(Date.parse("invalid-date"));

// Galat aadat: "01/02/2024" jaisa ambiguous format bhejna;
// alag jagah par din aur mahina alag samjha ja sakta hai.
// Sahi: "2024-02-01T00:00:00Z" jaisa ISO format aur saaf timezone use karo.
// Date.parse() ka nateeja timestamp hai; invalid string ke liye NaN check karo.


// ======================================================
// 12. DATE COMPARISON
// ======================================================

// Date objects ko compare karne ke liye timestamps use kar sakte hain.

let dateOne = new Date("2024-01-01T00:00:00Z");
let dateTwo = new Date("2025-01-01T00:00:00Z");

console.log(dateOne.getTime() < dateTwo.getTime()); // true

console.log(dateOne.getTime() > dateTwo.getTime()); // false

console.log(dateOne.getTime() === dateTwo.getTime()); // false


// ======================================================
// 13. ADD DAYS TO DATE
// ======================================================

// setDate() ka use karke date mein days add kar sakte hain.
// Month aur year automatically adjust ho sakte hain.

let today = new Date();

let futureDate = new Date(today);

futureDate.setDate(futureDate.getDate() + 7);

console.log("Today:", today);
console.log("After 7 days:", futureDate);


// ======================================================
// 14. SUBTRACT DAYS FROM DATE
// ======================================================

// Date se days subtract karne ke liye negative value use karte hain.

let previousDate = new Date(today);

previousDate.setDate(previousDate.getDate() - 7);

console.log("Previous 7 days:", previousDate);


// ======================================================
// 15. ADD MONTHS TO DATE
// ======================================================

// setMonth() se month add kar sakte hain.
// Month overflow automatically handle hota hai.
// Lekin month ke end par date overflow ho sakta hai.

let monthDate = new Date(2024, 0, 15);

monthDate.setMonth(monthDate.getMonth() + 2);

console.log(monthDate);


// ======================================================
// 16. DATE DIFFERENCE
// ======================================================

// Do dates ke beech milliseconds ka difference calculate karna.

let startDate = new Date("2024-01-01T00:00:00Z");
let endDate = new Date("2024-01-10T00:00:00Z");

let difference = endDate.getTime() - startDate.getTime();

console.log("Milliseconds:", difference);

// Milliseconds ko seconds mein convert karna.

let seconds = difference / 1000;

console.log("Seconds:", seconds);

// Seconds ko minutes mein convert karna.

let minutes = seconds / 60;

console.log("Minutes:", minutes);

// Minutes ko hours mein convert karna.

let hours = minutes / 60;

console.log("Hours:", hours);

// Hours ko days mein convert karna.

let days = hours / 24;

console.log("Days:", days);


// ======================================================
// 17. LEAP YEAR CHECK
// ======================================================

// Leap year mein February ke 29 days hote hain.

// Rules:
// - Year 400 se divisible hai to leap year.
// - Otherwise 100 se divisible hai to leap year nahi.
// - Otherwise 4 se divisible hai to leap year.

function isLeapYear(year) {

  return (
    year % 400 === 0 ||
    (year % 4 === 0 && year % 100 !== 0)
  );

}

console.log(isLeapYear(2024)); // true
console.log(isLeapYear(2025)); // false
console.log(isLeapYear(2000)); // true
console.log(isLeapYear(1900)); // false

// 4 se divisible hona akela kaafi nahi: century year 400 se bhi divisible hona chahiye.
// Isliye 2000 leap year hai, lekin 1900 nahi.


// ======================================================
// 18. INVALID DATE CHECK
// ======================================================

// Invalid date create hone par Invalid Date milta hai.
// getTime() invalid date ke liye NaN return karta hai.

let invalidDate = new Date("invalid");

console.log(invalidDate);

// Date valid hai ya nahi check karna.

console.log(Number.isNaN(invalidDate.getTime())); // true


// ======================================================
// 19. AGE CALCULATOR
// ======================================================

// Date of birth ke according current age calculate karna.

function calculateAge(birthDate) {

  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const hasBirthdayPassed =
    today.getMonth() > birthDate.getMonth() ||
    (
      today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate()
    );

  if (!hasBirthdayPassed) {
    age--;
  }

  return age;

}

// February 29 ko janme vyakti ke liye aam saalon mein birthday kab maana jaye,
// ye rule alag ho sakta hai: kuch jagah Feb 28 aur kuch jagah Mar 1.
// Is function ka month/day comparison non-leap year mein Mar 1 se pehle birthday ko baaki maanta hai;
// isliye age Mar 1 ko badhegi. Agar tumhare app ko Feb 28 ka niyam chahiye,
// to us policy ke liye alag edge-case logic banana hoga.

let birthDate = new Date(2002, 5, 15);

console.log("Age:", calculateAge(birthDate));


// ======================================================
// 20. COUNTDOWN / REMAINING TIME
// ======================================================

// Future date aur current date ka difference calculate karna.

let targetDate = new Date("2027-01-01T00:00:00");

let currentTime = new Date();

let remainingTime = targetDate.getTime() - currentTime.getTime();

if (remainingTime > 0) {

  let remainingDays = Math.floor(remainingTime / (1000 * 60 * 60 * 24));

  let remainingHours = Math.floor(
    (remainingTime / (1000 * 60 * 60)) % 24
  );

  let remainingMinutes = Math.floor(
    (remainingTime / (1000 * 60)) % 60
  );

  let remainingSeconds = Math.floor(
    (remainingTime / 1000) % 60
  );

  console.log({
    remainingDays,
    remainingHours,
    remainingMinutes,
    remainingSeconds
  });

} else {

  console.log("Target date has passed.");

}


// ======================================================
// END OF JAVASCRIPT DATE
// ======================================================
