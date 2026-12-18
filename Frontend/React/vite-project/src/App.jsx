
// ======================================================
// REACT BASICS: React, JSX, Fragment, JavaScript, map()
// ======================================================

// React library ko import kar rahe hain.
import React from "react";

// Normal JavaScript array.
// Ye React ka feature nahi hai, ye JavaScript hai.
let items = ["Apple", "Banana", "Papaya"];

// React component.
// Component ek reusable function hota hai
// jo UI (User Interface) return karta hai.
function App() {
  return (
    // ==================================================
    // 1. REACT FRAGMENT
    // ==================================================

    // Fragment multiple JSX elements ko ek parent wrapper
    // mein group karta hai, bina extra DOM element banaye.

    <React.Fragment>

      {/* JSX ke andar comment likhne ka tarika */}

      {/* ==================================================
          2. REACT KYA HAI?
      ================================================== */}

      <div>
        <h1>React.js Kya Hai?</h1>

        <p>
          React ek JavaScript library hai jiska use
          interactive aur reusable User Interfaces (UI)
          banane ke liye kiya jata hai.
        </p>

        <h2>React Kyu Use Karte Hain?</h2>

        <ul>
          <li>Reusable Components banane ke liye.</li>
          <li>Interactive UI develop karne ke liye.</li>
          <li>Data change hone par UI update karne ke liye.</li>
          <li>Large applications ko manage karne ke liye.</li>
        </ul>

        <h2>React Kaha Use Hota Hai?</h2>

        <ul>
          <li>E-commerce websites</li>
          <li>Social media applications</li>
          <li>Dashboards</li>
          <li>Banking applications</li>
          <li>Web applications</li>
        </ul>

        {/* ==================================================
            3. REACT FRAGMENT KE 3 TARIKKE
        ================================================== */}

        <h2>React Fragment</h2>

        <p>
          Jab hume multiple JSX elements return karne hote hain,
          tab hume unhe ek parent element ke andar wrap karna
          padta hai.
        </p>

        {/* METHOD 1: React.Fragment */}

        <React.Fragment>
          <h3>Method 1: React.Fragment</h3>
          <p>Ye explicit Fragment syntax hai.</p>
        </React.Fragment>

        {/* METHOD 2: Short Fragment Syntax */}

        <>
          <h3>Method 2: Empty Fragment</h3>
          <p>Ye React Fragment ka short syntax hai.</p>
        </>

        {/* METHOD 3: Normal div */}

        <div>
          <h3>Method 3: Normal div</h3>
          <p>Ye ek actual HTML element hai.</p>
        </div>

        {/* ==================================================
            4. JAVASCRIPT MAP() METHOD
        ================================================== */}

        <h2>JavaScript map() Method</h2>

        <p>
          map() array ke har element par callback function
          execute karta hai aur ek naya array return karta hai.
        </p>

        <h3>Fruits List:</h3>

        <ul>
          {/* 
            items.map() kya kar raha hai?

            1. items array ke har element ko read karta hai.
            2. Har element ke liye callback function chalata hai.
            3. item mein current fruit ki value aati hai.
            4. index mein current element ka index aata hai.
            5. Har fruit ke liye ek JSX li element return hota hai.
            6. React returned elements ko UI mein render karta hai.

            key React ko list ke elements identify karne mein
            help karti hai.
          */}

          {items.map((item, index) => {
            return (
              <li key={item}>
                {index + 1}. {item}
              </li>
            );
          })}
        </ul>

      </div>

    </React.Fragment>
  );
}

// App component ko export kar rahe hain
// taaki doosri files mein ise import kar sakein.
export default App;
