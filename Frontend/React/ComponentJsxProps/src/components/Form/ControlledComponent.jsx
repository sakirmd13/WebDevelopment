
import React, { useState } from "react";

/*
========================================================
TOPIC: CONTROLLED COMPONENT IN REACT
========================================================

1. Controlled Component kya hota hai?

Controlled Component React ka aisa form element hota hai
jiski current value React state ke through control hoti hai.

Simple language mein:

Jab user input field mein kuch type karta hai,
toh React state update hoti hai aur updated state
input field mein display hoti hai.

Yaani input ki value ka control React ke paas hota hai.

2. Controlled Component kyun use karte hain?

- Input ki value ko React state mein manage karne ke liye.
- User ke input ko track karne ke liye.
- Form validation karne ke liye.
- Conditional UI update karne ke liye.
- Form submit hone se pehle data check karne ke liye.
- Input data ko dynamically update karne ke liye.

3. Controlled Component kaise kaam karta hai?

Step 1: useState se input ki initial value store karte hain.
Step 2: value prop se state ko input ke saath connect karte hain.
Step 3: onChange event user ke input ko detect karta hai.
Step 4: setState function state ko update karta hai.
Step 5: React updated state ko input mein display karta hai.

========================================================
*/

const ControlledComponent = () => {

  /*
  ========================================================
  METHOD 1: SEPARATE STATE FOR EACH INPUT
  ========================================================

  Yahan har input field ke liye alag useState banayi hai.

  name     -> Name input ki value store karega.
  email    -> Email input ki value store karega.
  password -> Password input ki value store karega.

  Initial value empty string hai.

  Is approach mein agar 10 input fields hain,
  toh 10 alag state variables banane pad sakte hain.

  Ye Controlled Component hai kyunki input ki value
  React state se control ho rahi hai.
  */

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  /*
  ========================================================
  METHOD 2: SINGLE OBJECT STATE
  ========================================================

  Problem with Method 1:

  Agar form mein bahut saare input fields hain,
  toh har input ke liye alag useState banana
  code ko lengthy bana sakta hai.

  Solution:

  Hum saare input fields ki values ko ek object
  ke andar store kar sakte hain.

  form = {
    name: "",
    email: "",
    password: ""
  }

  Is approach mein ek state object saare inputs
  ki values ko manage karega.

  IMPORTANT:
  Ye bhi Controlled Component hai.
  Sirf state manage karne ka method alag hai.
  */

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });


  /*
  ========================================================
  METHOD 1: SEPARATE STATE SUBMIT HANDLER
  ========================================================

  Jab user Submit button click karega:

  1. Form submit event trigger hoga.
  2. preventDefault() page reload hone se rokega.
  3. console.log() teeno state ki values print karega.
  */

  function handleSignup(e) {

    // Form submit hone par page reload hone se rokta hai.
    e.preventDefault();

    // Separate state ki values print hongi.
    console.log("Separate State:", {
      name,
      email,
      password
    });
  }


  /*
  ========================================================
  METHOD 2: OBJECT STATE SUBMIT HANDLER
  ========================================================

  Is method mein saari input values ek form object
  ke andar available hain.
  */

  function handleSignup1(e) {

    e.preventDefault();

    // Complete form object print hoga.
    console.log("Object State:", form);
  }


  /*
  ========================================================
  COMMON INPUT HANDLER
  ========================================================

  Ye function Method 2 ke teeno input fields ko manage karega.

  e.target:
  Jis input par event trigger hua hai, us input ko refer karta hai.

  name:
  Input ka name attribute batata hai ki kaunsi field update karni hai.

  value:
  User ne input mein jo value type ki hai.

  Example:

  Agar user Name field mein "Sakir" type karta hai:

  name  = "name"
  value = "Sakir"

  Ab setForm() name property ko update karega.
  */

  function handleInput(e) {

    // Input element se name aur value nikal rahe hain.
    const { name, value } = e.target;

    /*
    Spread Operator (...prev):

    Previous object ki saari properties ko preserve karta hai.

    Computed Property ([name]):

    Dynamic property update karta hai.

    Example:

    [name]: value

    Agar name = "email" hai,
    toh email property update hogi.

    Is tarah ek common function multiple inputs ko manage karta hai.
    */

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  }


  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex flex-col items-center justify-center gap-8">

      {/* 
      ====================================================
      METHOD 1: CONTROLLED COMPONENT - SEPARATE STATE
      ====================================================

      Yahan har input apni alag React state se connected hai.

      value={name}:
      Input mein name state ki current value display hogi.

      onChange:
      User ke type karne par setName() state update karega.

      Isliye React input ko control kar raha hai.
      */}

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-6">

        <h1 className="text-xl font-bold text-gray-800 text-center mb-6">
          Controlled Component - Separate State
        </h1>

        <form onSubmit={handleSignup} className="flex flex-col gap-3">

          <label htmlFor="name1" className="text-sm font-medium text-gray-700">
            Name:
          </label>

          <input
            type="text"
            id="name1"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
          />

          <label htmlFor="email1" className="text-sm font-medium text-gray-700">
            Email:
          </label>

          <input
            type="email"
            id="email1"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
          />

          <label htmlFor="password1" className="text-sm font-medium text-gray-700">
            Password:
          </label>

          <input
            type="password"
            id="password1"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-800"
          />

          <button
            type="submit"
            className="mt-3 w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-semibold rounded-lg transition cursor-pointer shadow-sm"
          >
            Submit
          </button>

        </form>
      </div>

      <hr className="w-full max-w-md border-gray-300" />

      {/*
      ====================================================
      METHOD 2: CONTROLLED COMPONENT - OBJECT STATE
      ====================================================

      Yahan teeno inputs ek hi object state se connected hain.

      value={form.name}:
      Name input form object ki name property se connected hai.

      value={form.email}:
      Email input form object ki email property se connected hai.

      value={form.password}:
      Password input form object ki password property se connected hai.

      onChange={handleInput}:
      Teeno inputs ek common function use kar rahe hain.

      Input ka name attribute decide karega ki object ki
      kaunsi property update karni hai.

      IMPORTANT:
      Ye method bhi Controlled Component hai.
      */}

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-gray-200 p-6">

        <h1 className="text-xl font-bold text-gray-800 text-center mb-6">
          Controlled Component - Object State
        </h1>

        <form onSubmit={handleSignup1} className="flex flex-col gap-3">

          <label htmlFor="name2" className="text-sm font-medium text-gray-700">
            Name:
          </label>

          <input
            type="text"
            id="name2"
            name="name"
            value={form.name}
            onChange={handleInput}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-gray-800"
          />

          <label htmlFor="email2" className="text-sm font-medium text-gray-700">
            Email:
          </label>

          <input
            type="email"
            id="email2"
            name="email"
            value={form.email}
            onChange={handleInput}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-gray-800"
          />

          <label htmlFor="password2" className="text-sm font-medium text-gray-700">
            Password:
          </label>

          <input
            type="password"
            id="password2"
            name="password"
            value={form.password}
            onChange={handleInput}
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-gray-800"
          />

          <button
            type="submit"
            className="mt-3 w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-semibold rounded-lg transition cursor-pointer shadow-sm"
          >
            Submit
          </button>

        </form>
      </div>

    </div>
  );
};

export default ControlledComponent;


/*
========================================================
FINAL REVISION: CONTROLLED COMPONENT
========================================================

Definition:

A Controlled Component is a form element whose value
is controlled by React state.

Important concepts:

1. useState:
   Input ki current value store karta hai.

2. value:
   React state ko input ke saath connect karta hai.

3. onChange:
   User ke input changes ko detect karta hai.

4. setState:
   React state ko update karta hai.

5. preventDefault:
   Form submit hone par default page reload ko rokta hai.

6. Spread Operator:
   Object ki existing properties ko preserve karta hai.

7. Computed Property:
   Dynamic property update karta hai.

Controlled Component ka main purpose:

Form data ko React ke control mein rakhna,
taaki hum data ko read, update, validate aur
submit karne se pehle manage kar sakein.

Remember:

value + onChange + React State = Controlled Input

========================================================
*/
