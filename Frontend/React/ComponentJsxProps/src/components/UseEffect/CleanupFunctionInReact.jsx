
import React, { useEffect, useState } from "react";

// ==================================================
// 1. TIMER COMPONENT
// ==================================================

function Timer() {

  useEffect(() => {

    console.log("Timer mounted");

    // ==================================================
    // 2. START TIMER
    // ==================================================

    /*
      setInterval() kya karta hai?

      Ye kisi function ko fixed time interval ke baad
      baar-baar execute karta hai.

      1000 milliseconds = 1 second

      Yaha har 1 second mein console par Timer print hoga.
    */

    let id = setInterval(() => {
      console.log("Timer Running");
    }, 1000);

    // ==================================================
    // 3. CLEANUP FUNCTION
    // ==================================================

    return () => {

      console.log("Timer cleanup");

      /*
        clearInterval(id) kya karta hai?

        setInterval() ko stop karta hai.

        Agar clearInterval nahi lagayenge,
        toh timer background mein chalta reh sakta hai.

        Isliye component unmount hone par timer stop karna
        zaroori hai.
      */

      clearInterval(id);
    };

  }, []);

  return (
    <div>
      <h2>Timer Component</h2>
      <p>Check your browser console.</p>
    </div>
  );
}

// ==================================================
// 4. PARENT COMPONENT
// ==================================================

const CleanupFunctionInReact = () => {

  const [showTimer, setShowTimer] = useState(true);

  return (
    <div>

      <h1>Cleanup Function in React</h1>

      {/*
        Conditional Rendering:

        showTimer true  = Timer component UI mein dikhega.
        showTimer false = Timer component remove ho jayega.

        Remove hone ko Unmounting kehte hain.
      */}

      {showTimer && <Timer />}

      <button onClick={() => setShowTimer((prev) => !prev)}>
        Toggle Timer
      </button>

    </div>
  );
};

export default CleanupFunctionInReact;
