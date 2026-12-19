
import { useState } from "react";

// ======================================================
// FUNCTIONAL COMPONENT
// ======================================================

// Counter ek React Functional Component hai.
// Is component ke andar hum counter ko increase aur decrease karenge.
const Counter = () => {

  // ======================================================
  // 1. STATE MANAGEMENT USING useState
  // ======================================================

  // useState React Hook hai jo component ke andar state manage karta hai.

  // value = Counter ki current state value.
  // setValue = State ko update karne wala function.
  // 0 = Initial state (starting value).

  const [value, setValue] = useState(0);

  // message = Warning message store karega.
  // setMessage = Warning message update karega.
  // "" = Initially empty string, yani koi warning nahi.

  const [message, setMessage] = useState("");


  // ======================================================
  // 2. INCREMENT FUNCTION
  // ======================================================

  // Increment ka matlab current value ko increase karna.

  function increment() {

    // Check karenge ki current value 20 se chhoti hai ya nahi.
    if (value < 20) {

      // --------------------------------------------------
      // METHOD 1: DIRECT STATE UPDATE
      // --------------------------------------------------

      // Current value mein 1 add karke state update karenge.

      setValue(value + 1);

      // DRY RUN:
      // Initial value = 0
      // setValue(0 + 1)
      // New value = 1

      // IMPORTANT:
      // Agar same event mein ye line 3 baar execute hoti hai:
      //
      // setValue(value + 1);
      // setValue(value + 1);
      // setValue(value + 1);
      //
      // Toh teeno lines same render ki value use karengi.
      // Isliye final output 1 hoga, 3 nahi.


      // --------------------------------------------------
      // METHOD 2: FUNCTIONAL STATE UPDATE
      // --------------------------------------------------

      // Functional updater mein React previous queued state
      // provide karta hai.
      //
      // prev = Previous state value.
      // prev + 1 = Previous value mein 1 add karna.

      // Example:

      // setValue((prev) => prev + 1);
      // setValue((prev) => prev + 1);
      // setValue((prev) => {
      //   return prev + 1;
      // });

      // DRY RUN:
      // Initial value = 0
      //
      // First update:
      // prev = 0
      // 0 + 1 = 1
      //
      // Second update:
      // prev = 1
      // 1 + 1 = 2
      //
      // Third update:
      // prev = 2
      // 2 + 1 = 3
      //
      // FINAL OUTPUT = 3

      // NOTE:
      // Arrow function mein agar {} use karte hain,
      // toh return likhna zaroori hai.
      //
      // Short syntax:
      // (prev) => prev + 1
      //
      // Long syntax:
      // (prev) => {
      //   return prev + 1;
      // }
      //
      // Dono ka output same hota hai.


      // --------------------------------------------------
      // METHOD 3: POST-INCREMENT (value++)
      // --------------------------------------------------

      // Post-Increment ka matlab:
      // Pehle current value return hogi.
      // Uske baad variable ki value 1 se increase hogi.

      // Example:
      //
      // let number = 0;
      //
      // console.log(number++); // Output: 0
      // console.log(number++); // Output: 1
      // console.log(number++); // Output: 2
      // console.log(number);   // Output: 3

      // React experiment:
      //
      // setValue(value++);
      // setValue(value++);
      // setValue(value++);

      // DRY RUN (let binding aur initial value 0):
      //
      // First line:
      // setValue(0)
      // Local value 1 ho jayegi.
      //
      // Second line:
      // setValue(1)
      // Local value 2 ho jayegi.
      //
      // Third line:
      // setValue(2)
      // Local value 3 ho jayegi.
      //
      // Final queued state = 2
      //
      // IMPORTANT:
      // Ye React mein state mutate karne ka incorrect approach hai.
      // State ko directly mutate nahi karna chahiye.


      // --------------------------------------------------
      // METHOD 4: PRE-INCREMENT (++value)
      // --------------------------------------------------

      // Pre-Increment ka matlab:
      // Pehle variable ki value 1 se increase hogi.
      // Uske baad updated value return hogi.

      // Normal JavaScript example:
      //
      // let number = 0;
      //
      // console.log(++number); // Output: 1
      // console.log(++number); // Output: 2
      // console.log(++number); // Output: 3

      // React experiment:
      //
      // setValue(++value);
      // setValue(++value);
      // setValue(++value);

      // DRY RUN (let binding aur initial value 0):
      //
      // First line:
      // ++value = 1
      // setValue(1)
      //
      // Second line:
      // ++value = 2
      // setValue(2)
      //
      // Third line:
      // ++value = 3
      // setValue(3)
      //
      // Final queued state = 3
      //
      // IMPORTANT:
      // Agar value const hai toh ++value par
      // Assignment to constant variable error aayega.
      //
      // let hone par bhi React state ko directly
      // mutate karna incorrect practice hai.


      // --------------------------------------------------
      // POST-INCREMENT vs PRE-INCREMENT
      // --------------------------------------------------

      // value++ = Pehle old value return, phir increment.
      //
      // ++value = Pehle increment, phir new value return.
      //
      // React mein dono approaches avoid karo.
      // Functional state update recommended hai.


      // --------------------------------------------------
      // CLEAR WARNING MESSAGE
      // --------------------------------------------------

      // Counter successfully increase hone par
      // purana warning message clear kar denge.

      setMessage("");

    } else {

      // Agar value 20 ho gayi hai,
      // toh counter ko aur increase nahi karenge.

      setMessage("Maximum limit 20 reached!");
    }
  }


  // ======================================================
  // 3. DECREMENT FUNCTION
  // ======================================================

  // Decrement ka matlab current value ko decrease karna.

  function decrement() {

    // Check karenge ki value 0 se zyada hai ya nahi.
    if (value > 0) {

      // Functional state update use kar rahe hain.
      // Previous value mein se 1 minus karenge.

      setValue((prev) => prev - 1);

      // DRY RUN:
      // Initial value = 5
      // prev = 5
      // 5 - 1 = 4
      // New value = 4

      // Warning message clear kar denge.
      setMessage("");

    } else {

      // Agar value 0 hai,
      // toh counter ko decrease nahi karenge.

      setMessage("Minimum limit 0 reached!");
    }
  }


  // ======================================================
  // 4. JSX RETURN
  // ======================================================

  // JSX ke andar hum define karte hain ki UI mein kya render hoga.

  return (

    // Main container:
    // min-h-screen = Minimum full screen height.
    // flex = Flexbox layout enable.
    // items-center = Vertically center.
    // justify-center = Horizontally center.
    // bg-gray-100 = Light gray background.
    // p-4 = Padding.

    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      {/* ================================================== */}
      {/* 5. COUNTER CARD */}
      {/* ================================================== */}

      {/* max-w-sm = Maximum width small */}
      {/* bg-white = White background */}
      {/* rounded-2xl = Rounded corners */}
      {/* shadow-lg = Shadow effect */}
      {/* border = Border */}
      {/* p-6 = Padding */}
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg border border-gray-200 p-6 text-center">

        {/* COMPONENT HEADING */}
        <h1 className="text-2xl font-bold text-gray-800 uppercase tracking-wide mb-6">
          Counter
        </h1>


        {/* ================================================== */}
        {/* 6. COUNTER CONTROLS */}
        {/* ================================================== */}

        {/* flex = Elements ko row mein rakhega */}
        {/* justify-center = Horizontally center */}
        {/* items-center = Vertically center */}
        {/* gap-6 = Elements ke beech spacing */}

        <div className="flex justify-center items-center gap-6 mb-4">


          {/* DECREMENT BUTTON */}

          {/* onClick = Click event handle karega. */}
          {/* decrement = Click hone par decrement function call hoga. */}

          <button
            onClick={decrement}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-50 text-red-600 border border-red-200 text-2xl font-bold hover:bg-red-100 active:scale-95 transition cursor-pointer"
          >
            -
          </button>


          {/* ================================================== */}
          {/* COUNTER VALUE */}
          {/* ================================================== */}

          {/* {value} = JSX expression. */}
          {/* Current state value UI par render hogi. */}
          {/* State update hone par React component re-render karega. */}

          <p className="text-4xl font-extrabold text-gray-900 w-16">
            {value}
          </p>


          {/* INCREMENT BUTTON */}

          {/* onClick = Click event handle karega. */}
          {/* increment = Click hone par increment function call hoga. */}

          <button
            onClick={increment}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-50 text-green-600 border border-green-200 text-2xl font-bold hover:bg-green-100 active:scale-95 transition cursor-pointer"
          >
            +
          </button>

        </div>


        {/* ================================================== */}
        {/* 7. WARNING MESSAGE CONTAINER */}
        {/* ================================================== */}

        {/* h-6 = Fixed height. */}
        {/* Isse warning aane par card ki height change nahi hogi. */}

        <div className="h-6 flex items-center justify-center">

          {/* CONDITIONAL RENDERING */}

          {/* message && ka matlab:
              Agar message empty nahi hai,
              toh warning paragraph render hoga.
              
              Agar message empty hai,
              toh paragraph render nahi hoga.
          */}

          {message && (
            <p className="text-sm font-medium text-amber-600">
              {message}
            </p>
          )}

        </div>

      </div>
    </div>
  );
};


// ======================================================
// 8. EXPORT DEFAULT
// ======================================================

// export default se hum Counter component ko
// kisi doosri file mein import kar sakte hain.

export default Counter;
