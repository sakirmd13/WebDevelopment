
import React, { useState } from "react";

/*
==========================================================
TOPIC: REACT RECONCILIATION
SUBTOPIC: PRESERVING AND RESETTING STATE

React decide karta hai ki component ki previous state
preserve karni hai ya reset karni hai.

React mainly component ki identity aur uski position
ko check karta hai.
==========================================================
*/


// ==========================================================
// COUNTER COMPONENT
// ==========================================================

function Counter() {

  // useState ek React Hook hai.
  // Ye component ke andar state (data) manage karta hai.
  // Initial count ki value 0 hai.

  const [count, setCount] = useState(0);

  return (
    <div>
      {/* Current count screen par show hoga */}
      <h1>{count}</h1>

      {/* 
        Functional state update:

        prev = previous state ki value
        prev + 1 = previous value mein 1 add karna

        Button click hone par count increase hoga.
      */}

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increment
      </button>
    </div>
  );
}


// ==========================================================
// MAIN COMPONENT: REBUILD
// ==========================================================

const Rebuild = () => {

  // changeTag ki initial value true hai.
  // Is state se hum conditional rendering perform karenge.

  const [changeTag, setChangeTag] = useState(true);

  return (
    <div>

      {/* ==================================================
          RULE 1: DIFFERENT ELEMENT TYPE AT THE SAME POSITION
          ==================================================

          SOURCE:
          React Reconciliation
          (Preserving and Resetting State)

          DEFINITION:
          Agar React ko same position par different
          element type milta hai, toh React purane element
          ko destroy karke naya element create karta hai.

          EXAMPLE:
          div -> section

          RESULT:
          - Old div unmount hoga.
          - Old Counter unmount hoga.
          - New section mount hoga.
          - New Counter mount hoga.
          - Counter ki state reset hokar 0 ho jayegi.

          REASON:
          Parent element ka type change ho gaya hai.
      */}

      <div>
        <h1>Rule 1</h1>

        <p>
          Different element type at the same position
          destroy and rebuild.
        </p>

        {changeTag ? (
          <div>
            <Counter />
          </div>
        ) : (
          <section>
            <Counter />
          </section>
        )}

        <button onClick={() => setChangeTag((prev) => !prev)}>
          Change tag
        </button>
      </div>


      {/* ==================================================
          RULE 2: SAME ELEMENT TYPE AT THE SAME POSITION
          ==================================================

          SOURCE:
          React Reconciliation
          (Preserving and Resetting State)

          DEFINITION:
          Agar React ko same position par same element type
          milta hai, toh React existing element ko preserve
          karta hai.

          Element ki properties ya attributes change ho
          sakti hain, lekin element ka type same reh sakta hai.

          EXAMPLE:
          div.active -> div.inactive

          RESULT:
          - Existing div preserve hoga.
          - Counter component preserve hoga.
          - Counter ki previous state preserve rahegi.
          - Count reset nahi hoga.

          REASON:
          Sirf CSS class change hui hai, element type nahi.
      */}

      <div>
        <h2>Rule 2</h2>

        <p>
          Same element type at the same position.
        </p>

        <div className={changeTag ? "active" : "inactive"}>
          <Counter />
        </div>

        <button onClick={() => setChangeTag((prev) => !prev)}>
          Change tag
        </button>
      </div>


      {/* ==================================================
          RULE 3: COMPONENT TYPE AND POSITION MATTER
          ==================================================

          SOURCE:
          React Reconciliation
          (Preserving and Resetting State)

          DEFINITION:
          React component ki identity uske component type
          aur UI tree mein uski position par depend karti hai.

          EXAMPLE:
          <Counter /> -> <Counter />

          RESULT:
          - Component type same hai.
          - Component position same hai.
          - Existing component preserve hoga.
          - Previous state preserve rahegi.

          REASON:
          React ko same component same position par mila.

          IMPORTANT:
          Dono conditions mein Counter hi render ho raha hai.
          Isliye count reset nahi hoga.
      */}

      <div>
        <h2>Rule 3</h2>

        <p>
          Component type and position matter.
        </p>

        {changeTag ? <Counter /> : <Counter />}

        <button onClick={() => setChangeTag((prev) => !prev)}>
          Change tag
        </button>
      </div>

    </div>
  );
};


// ==========================================================
// EXPORT
// ==========================================================

// Rebuild component ko doosri file mein import kar sakte hain.

export default Rebuild;
