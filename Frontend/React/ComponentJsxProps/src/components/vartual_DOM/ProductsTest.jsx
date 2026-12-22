
import { useState } from "react";

/*
==========================================================
TOPIC: REACT LISTS AND KEYS

SUBTOPIC:
1. Rendering Lists Using map()
2. Understanding Keys in React
3. Component Identity
4. Independent Component State
5. State Preservation During List Updates

DEFINITION:

React mein jab hum array se multiple components render
karte hain, toh har component ko unique key deni chahiye.

Key React ko identify karne mein help karti hai ki
kaunsa component add, remove ya update hua hai.

Isse React reconciliation ke time correct component
ki state preserve kar sakta hai.
==========================================================
*/


// ==========================================================
// COMPONENT 1: PRODUCT
// ==========================================================

function Product({ name }) {

  /*
  TOPIC: INDEPENDENT COMPONENT STATE

  useState ek React Hook hai jo component ke andar
  state (data) manage karta hai.

  quantity:
  Current quantity ki value store karta hai.

  setQuantity:
  Quantity ki value update karne ke liye use hota hai.

  useState(0):
  Initially quantity ki value 0 hogi.

  IMPORTANT:

  Har Product component ki apni independent state hoti hai.

  Example:

  Mouse    -> quantity = 2
  Keyboard -> quantity = 5
  Monitor  -> quantity = 3

  Mouse ki quantity change karne se Keyboard aur Monitor
  ki quantity change nahi hogi.
  */

  const [quantity, setQuantity] = useState(0);

  return (
    <div>

      {/* Product ka name display hoga */}
      <h1>{name}</h1>

      {/* Current quantity screen par show hogi */}
      <p>{quantity}</p>

      {/*
      TOPIC: EVENT HANDLING AND STATE UPDATE

      onClick:
      Button click hone par function execute hoga.

      setQuantity((prev) => prev + 1):

      prev = Previous state ki value.
      prev + 1 = Previous quantity mein 1 add karna.

      Functional state update use kiya hai taaki
      latest state ke basis par quantity update ho.
      */}

      <button onClick={() => setQuantity((prev) => prev + 1)}>
        Count
      </button>

    </div>
  );
}


// ==========================================================
// COMPONENT 2: PRODUCTS TEST
// ==========================================================

const ProductsTest = () => {

  /*
  TOPIC: ARRAY STATE USING useState()

  products:
  Ye current products array ko store karta hai.

  setProducts:
  Products array ko update karne ke liye use hota hai.

  Initially 3 products hain:

  1. Mouse
  2. KeyBoard
  3. Monitor

  Har product ke paas:
  id   = Unique product identity
  name = Product ka naam

  IMPORTANT:

  useState ke andar array store karne se React
  products state ko manage kar sakta hai.

  Jab products array update hoga, React component
  ko re-render karega.
  */

  const [products, setProducts] = useState([
    { id: 1, name: "Mouse" },
    { id: 2, name: "KeyBoard" },
    { id: 3, name: "Monitor" },
  ]);


  // ========================================================
  // FUNCTION: REMOVE FIRST PRODUCT
  // ========================================================

  function removeFirstProduct() {

    /*
    TOPIC: ARRAY slice() METHOD

    slice() JavaScript ka array method hai.

    Ye original array ko modify nahi karta.
    Ye ek naya array return karta hai.

    prev:
    Previous products array ki value.

    prev.slice(1):
    Index 1 se lekar last element tak items return karega.

    EXAMPLE:

    Previous Array:

    [
      { id: 1, name: "Mouse" },
      { id: 2, name: "KeyBoard" },
      { id: 3, name: "Monitor" }
    ]

    slice(1) ke baad:

    [
      { id: 2, name: "KeyBoard" },
      { id: 3, name: "Monitor" }
    ]

    Mouse remove ho jayega.

    setProducts():
    Naye array ko React state mein update karega.

    React new state ke according UI re-render karega.
    */

    setProducts((prev) => prev.slice(1));
  }


  // ========================================================
  // JSX: RENDERING PRODUCTS LIST
  // ========================================================

  return (
    <div>

      <ul>

        {/*
        ====================================================
        TOPIC: RENDERING LISTS USING map()
        ====================================================

        map():
        JavaScript array method hai.

        Ye array ke har element par callback function
        execute karta hai aur ek naya array return karta hai.

        DESTRUCTURING:

        ({ id, name }, i)

        id:
        Current product ki unique ID.

        name:
        Current product ka naam.

        i:
        Current product ka array index.

        EXAMPLE:

        Mouse    -> id=1, index=0
        KeyBoard -> id=2, index=1
        Monitor  -> id=3, index=2

        RETURN:

        Curly braces {} ke saath arrow function use karne
        par JSX return karna zaroori hota hai.

        Yahan explicit return use kiya gaya hai.
        ====================================================
        */}

        {products.map(({ id, name }, i) => {

          /*
          ==================================================
          TOPIC: KEY PROP IN REACT
          ==================================================

          key={id}:

          Key React ka special attribute hai.

          Ye har Product component ko unique identity provide
          karta hai.

          EXAMPLE:

          Mouse    -> key=1
          KeyBoard -> key=2
          Monitor  -> key=3

          KEY KYUN USE KARTE HAIN?

          1. List items ko uniquely identify karne ke liye.
          2. Added items ko track karne ke liye.
          3. Removed items ko track karne ke liye.
          4. Reordered items ko identify karne ke liye.
          5. Existing component ki state preserve karne mein
             React ki help karne ke liye.

          IMPORTANT:

          Yahan id ko key banaya hai, index ko nahi.

          Kyunki jab Mouse remove hoga, tab:

          Keyboard ka index 1 se 0 ho jayega.
          Monitor ka index 2 se 1 ho jayega.

          Lekin unki IDs change nahi hongi.

          Isliye React unki correct identity identify
          kar sakta hai.

          NOTE:

          key React ka special prop hai.
          Child component mein props.key se ise access
          nahi kar sakte.
          ==================================================
          */

          return <Product name={name} key={id} />;

        })}

      </ul>


      {/* ==================================================
          TOPIC: EVENT HANDLING
          ==================================================

          Button click hone par removeFirstProduct()
          function execute hoga.

          Ye function products array ka first item remove
          karke remaining products ko screen par show karega.
          ================================================== */}

      <button onClick={removeFirstProduct}>
        Remove First Item
      </button>

    </div>
  );
};


// ==========================================================
// IMPORTANT CONCEPT: STATE PRESERVATION
// ==========================================================

/*
Jab Mouse remove hota hai:

BEFORE:

Mouse    -> key=1 -> quantity=2
KeyBoard -> key=2 -> quantity=5
Monitor  -> key=3 -> quantity=3

AFTER:

KeyBoard -> key=2 -> quantity=5
Monitor  -> key=3 -> quantity=3

React key ki help se identify karta hai ki Keyboard
aur Monitor wahi existing components hain.

Isliye unki previous quantity state preserve rehti hai.

Agar key={i} use karte, toh items ke indexes shift
hone ki wajah se component state galat product ke saath
associate ho sakti thi.

ISI LIYE DYNAMIC LISTS MEIN STABLE UNIQUE ID KO KEY
BANANA BETTER PRACTICE HAI.
*/


// ==========================================================
// EXPORT
// ==========================================================

// ProductsTest component ko doosri file mein use karne
// ke liye default export kiya gaya hai.

export default ProductsTest;
