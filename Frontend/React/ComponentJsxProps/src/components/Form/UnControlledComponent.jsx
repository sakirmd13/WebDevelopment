
import React from "react";

/*
========================================================
TOPIC: UNCONTROLLED COMPONENT IN REACT
========================================================

1. Uncontrolled Component kya hota hai?

Uncontrolled Component React ka aisa form element hota hai
jiski current value React state ke through control nahi hoti.

Ismein input field apni value khud DOM ke andar manage karta hai.

Simple language mein:

Controlled Component mein input ki value React state manage karti hai.

Uncontrolled Component mein input ki value DOM manage karta hai.

Example:

Jab user Name input mein "Sakir" type karta hai,
toh value input element ke andar store hoti hai.

React har typing par useState ke through value update
nahi kar raha hota.

2. Uncontrolled Component kyun use karte hain?

- Jab humein har typing par React state update nahi karni ho.
- Jab form ki values sirf submit hone par chahiye hon.
- Jab simple forms ko handle karna ho.
- Jab browser ke built-in FormData API ka use karna ho.
- Jab DOM se directly form values read karni hon.

3. Uncontrolled Component kaise kaam karta hai?

Step 1: Input field create karte hain.
Step 2: Input mein user apni value enter karta hai.
Step 3: DOM input ki current value manage karta hai.
Step 4: User Submit button click karta hai.
Step 5: FormData API form ki values collect karti hai.
Step 6: Object.fromEntries() collected data ko object mein convert karta hai.

========================================================
*/

const UnControlledComponent = () => {


  /*
  ========================================================
  FORM SUBMIT HANDLER
  ========================================================

  Jab user Submit button click karta hai,
  toh ye function execute hota hai.

  e:
  React event object hai.

  e.preventDefault():
  Form submit hone par browser ka default page reload
  hone wala behaviour rokta hai.

  e.target:
  Us form element ko refer karta hai jisne submit event
  trigger kiya hai.

  FormData:
  Browser ki built-in Web API hai.
  Ye form ke andar available input values collect karti hai.

  IMPORTANT:
  FormData unhi input fields ki values collect karega
  jinke paas name attribute hai.
  */

  function handleSignup(e) {

    // Default form submission aur page reload ko rokta hai.
    e.preventDefault();


    /*
    ====================================================
    STEP 1: FORMDATA OBJECT CREATE KARNA
    ====================================================

    e.target se current form milta hai.

    FormData(e.target) form ke andar se input values
    collect karta hai.

    Example:

    Name     = Sakir
    Email    = sakir@gmail.com
    Password = 123456

    FormData in values ko key-value pairs ke roop mein
    collect karega.
    */

    const formData = new FormData(e.target);


    /*
    ====================================================
    STEP 2: OBJECT.FROMENTRIES()
    ====================================================

    FormData ek iterable collection return karta hai.

    Object.fromEntries() us collection ko normal
    JavaScript object mein convert karta hai.

    Example:

    FormData entries:

    [
      ["name", "Sakir"],
      ["email", "sakir@gmail.com"],
      ["password", "123456"]
    ]

    Converted object:

    {
      name: "Sakir",
      email: "sakir@gmail.com",
      password: "123456"
    }
    */

    console.log(Object.fromEntries(formData.entries()));

  }


  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex items-center justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-6">

        <h1 className="text-xl font-bold text-gray-800 text-center mb-6">
          UnControlled Component - Separate State
        </h1>

        <form onSubmit={handleSignup} className="flex flex-col gap-3">

          {/*
          ==================================================
          NAME INPUT
          ==================================================

          type="text":
          Normal text input create karta hai.

          id="name1":
          Label ko input ke saath connect karta hai.

          name="name":
          FormData isi name ko object ki key banayega.

          IMPORTANT:

          Yahan value prop nahi hai.
          Yahan onChange se React state update nahi ho rahi.

          Isliye input apni value DOM ke andar manage karta hai.
          */}

          <label htmlFor="name1" className="text-sm font-medium text-gray-700">
            Name:
          </label>

          <input
            type="text"
            id="name1"
            name="name"
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800"
          />


          {/*
          ==================================================
          EMAIL INPUT
          ==================================================

          type="email":
          Email input create karta hai.

          name="email":
          FormData object mein email key create hogi.

          User ki entered value DOM manage karega.
          */}

          <label htmlFor="email1" className="text-sm font-medium text-gray-700">
            Email:
          </label>

          <input
            type="email"
            id="email1"
            name="email"
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800"
          />


          {/*
          ==================================================
          PASSWORD INPUT
          ==================================================

          type="password":
          User ki entered password value ko screen par
          hide karke display karta hai.

          name="password":
          FormData object mein password key create hogi.

          Yahan bhi React useState input ko control nahi kar raha.
          */}

          <label htmlFor="password1" className="text-sm font-medium text-gray-700">
            Password:
          </label>

          <input
            type="password"
            id="password1"
            name="password"
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800"
          />


          {/*
          ==================================================
          SUBMIT BUTTON
          ==================================================

          type="submit":

          Button click karne par form ka onSubmit event trigger hoga.

          Uske baad handleSignup() function execute hoga.
          */}

          <button
            type="submit"
            className="mt-3 w-full py-2.5 bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-semibold rounded-lg transition cursor-pointer shadow-sm"
          >
            Submit
          </button>

        </form>
      </div>

    </div>
  );
};

export default UnControlledComponent;


/*
========================================================
FINAL REVISION: UNCONTROLLED COMPONENT
========================================================

Definition:

Uncontrolled Component is a form element whose current
value is managed by the DOM instead of React state.

Important concepts:

1. DOM:
   Input element ki current value manage karta hai.

2. FormData:
   Form ke input values collect karta hai.

3. e.target:
   Submit hone wale form ko access karta hai.

4. preventDefault():
   Browser ka default form submission behaviour rokta hai.

5. Object.fromEntries():
   FormData entries ko JavaScript object mein convert karta hai.

6. name attribute:
   FormData mein input ki key identify karta hai.

7. useState:
   Is example mein input values manage karne ke liye
   useState ki zaroorat nahi hai.

IMPORTANT:

Uncontrolled Component mein DOM input ki value manage karta hai.

React ko jab value chahiye hoti hai,
tab FormData ya useRef ke through access kar sakte hain.

========================================================
*/
