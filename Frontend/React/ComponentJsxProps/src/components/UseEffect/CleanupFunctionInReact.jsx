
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

      Ye diye gaye time interval par function ko
      baar-baar execute karta hai.

      1000 milliseconds = 1 second

      Yaha har 1 second mein console par
      "Timer Running" print hoga.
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

        Jab Timer component unmount hoga,
        tab cleanup function execute hoga
        aur interval stop ho jayega.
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
  const [isLoading, setIsLoading] = useState(false);

  // ==================================================
  // 5. TOGGLE FUNCTION
  // ==================================================

  function handleToggle() {
    // Button click hone par loader show hoga.
    setIsLoading(true);

    /*
      setTimeout() kya karta hai?

      Diye gaye delay ke baad function ko ek baar
      execute karta hai.

      Yaha 1000ms = 1 second baad:
      1. Loader hide hoga.
      2. Timer show/hide hoga.
    */

    setTimeout(() => {
      setIsLoading(false);

      // Previous state ko reverse karega.
      setShowTimer((prev) => !prev);
    }, 1000);
  }

  // ==================================================
  // 6. JSX / UI
  // ==================================================

  return (
    <div>
      <h1>Cleanup Function in React</h1>

      {/*
        Conditional Rendering:

        isLoading true  = Loader show hoga.
        isLoading false = Timer ki condition check hogi.

        showTimer true  = Timer mount hoga.
        showTimer false = Timer unmount hoga.
      */}

      {isLoading ? (
        <div className="loader"></div>
      ) : (
        showTimer && <Timer />
      )}

      <button onClick={handleToggle}>
        Toggle Timer
      </button>
    </div>
  );
};

export default CleanupFunctionInReact;
