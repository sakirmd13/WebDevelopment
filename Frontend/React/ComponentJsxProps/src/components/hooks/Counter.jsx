
import { useState } from "react";

// Counter ek functional component hai.
// Is component ke andar hum counter ki value ko increase/decrease karenge.
const Counter = () => {

  // useState ek React Hook hai jo component ke andar state manage karta hai.

  // value = current counter value
  // setValue = value ko update karne wala function
  // 0 = initial state (starting value)
  const [value, setValue] = useState(0);

  // message = warning message store karega.
  // setMessage = warning message update karega.
  // "" = initially koi warning message nahi dikhega.
  const [message, setMessage] = useState("");


  // INCREMENT FUNCTION
  // Ye function counter ki value ko 1 se increase karega.
  function increment() {

    // Condition check: kya current value 20 se chhoti hai?
    if (value < 20) {

      // Agar value 20 se chhoti hai, toh value mein 1 add karo.
      // setValue React state ko update karta hai.
      setValue(value + 1);

      // Counter increase hone par purana warning message clear kar do.
      setMessage("");

    } else {

      // Agar value 20 ya usse zyada hai,
      // toh counter increase nahi hoga.
      // User ko warning message show hoga.
      setMessage("Maximum limit 20 reached!");
    }
  }


  // DECREMENT FUNCTION
  // Ye function counter ki value ko 1 se decrease karega.
  function decrement() {

    // Condition check: kya current value 0 se zyada hai?
    if (value > 0) {

      // Agar value 0 se zyada hai, toh value mein se 1 minus karo.
      setValue(value - 1);

      // Counter decrease hone par purana warning message clear kar do.
      setMessage("");

    } else {

      // Agar value 0 hai, toh counter decrease nahi hoga.
      // User ko minimum limit ka warning message show hoga.
      setMessage("Minimum limit 0 reached!");
    }
  }


  // JSX RETURN
  // return ke andar hum define karte hain ki UI mein kya render hoga.
  return (

    // Main container:
    // min-h-screen = minimum full screen height
    // flex = Flexbox layout enable
    // items-center = vertically center
    // justify-center = horizontally center
    // bg-gray-100 = light gray background
    // p-4 = padding
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">

      {/* Counter Card */}
      {/* max-w-sm = card ki maximum width small rakhega */}
      {/* bg-white = white background */}
      {/* rounded-2xl = rounded corners */}
      {/* shadow-lg = shadow effect */}
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg border border-gray-200 p-6 text-center">

        {/* Component Heading */}
        <h1 className="text-2xl font-bold text-gray-800 uppercase tracking-wide mb-6">
          Counter
        </h1>


        {/* Counter Controls Container */}
        {/* flex = buttons aur value ko ek row mein rakhega */}
        {/* justify-center = horizontally center */}
        {/* items-center = vertically center */}
        {/* gap-6 = elements ke beech spacing */}
        <div className="flex justify-center items-center gap-6 mb-4">

          {/* DECREMENT BUTTON */}
          {/* onClick = click event handle karega */}
          {/* decrement function call hoga jab user button click karega */}
          <button
            onClick={decrement}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-50 text-red-600 border border-red-200 text-2xl font-bold hover:bg-red-100 active:scale-95 transition cursor-pointer"
          >
            -
          </button>


          {/* COUNTER VALUE */}
          {/* {value} = JSX expression */}
          {/* React state ki current value UI mein show hogi */}
          {/* Jab value update hogi, React component ko re-render karega */}
          <p className="text-4xl font-extrabold text-gray-900 w-16">
            {value}
          </p>


          {/* INCREMENT BUTTON */}
          {/* onClick par increment function execute hoga */}
          <button
            onClick={increment}
            className="w-12 h-12 flex items-center justify-center rounded-xl bg-green-50 text-green-600 border border-green-200 text-2xl font-bold hover:bg-green-100 active:scale-95 transition cursor-pointer"
          >
            +
          </button>

        </div>


        {/* WARNING MESSAGE CONTAINER */}
        {/* h-6 = fixed height */}
        {/* Isse warning message aane par card ki height change nahi hogi */}
        <div className="h-6 flex items-center justify-center">

          {/* CONDITIONAL RENDERING */}
          {/* message && ka matlab hai:
              Agar message empty nahi hai, tabhi paragraph render hoga.
              Agar message empty hai, toh paragraph render nahi hoga.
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

// export default se hum is component ko doosri file mein import kar sakte hain.
export default Counter;
