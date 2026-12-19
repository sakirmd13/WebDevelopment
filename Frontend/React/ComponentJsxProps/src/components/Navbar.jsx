/*
==========================================================
                  NAVBAR COMPONENT
==========================================================

DEFINITION: NAVBAR

Navbar ka full form Navigation Bar hai.

Navbar website ka ek UI section hota hai jisme
navigation links hote hain.

In links ki help se user website ke different
pages ya sections par navigate kar sakta hai.

Examples:

1. Home
2. About
3. Contact
4. Services
5. Products

DEFINITION: REACT FRAGMENT

React Fragment ek special React component hai
jo multiple JSX elements ko ek group mein wrap karta hai.

Iska main purpose unnecessary parent DOM element
create kiye bina multiple elements return karna hai.

FRAGMENT KE DO SYNTAX:

1. Short Syntax: <> ... </>
2. Full Syntax: <React.Fragment> ... </React.Fragment>

IMPORTANT:

Fragment browser DOM mein extra div create nahi karta.

==========================================================
*/

// STEP 1: NAVBAR FUNCTIONAL COMPONENT

const Navbar = ({ user }) => {

  // Nested object destructuring user prop se isLoggedIn aur name values nikalti hai.
  const {isLoggedIn,name}=user;
  /*
  Navbar ek Arrow Function Component hai.

  Jab App.jsx mein Navbar component ko use karenge,
  React is function ke returned UI ko render karega.
  */

  // STEP 2: JSX RETURN

  return (
    // STEP 3: SHORT FRAGMENT

    <>
      {/*
      Yahan Short Fragment Syntax use kiya gaya hai.

      Fragment multiple JSX elements ko group karta hai.

      Iska benefit ye hai ki browser DOM mein
      extra parent div create nahi hota.

      IMPORTANT:

      Is example mein sirf ek ul element return ho raha hai.
      Isliye Fragment ki zarurat nahi hai.

      Hum directly ul return kar sakte hain.
      */}

      {/* STEP 4: UNORDERED LIST */}

      <ul>
        {/*
        ul ka full form Unordered List hai.

        Iska use related list items ko group karne ke liye
        kiya jata hai.

        Browser mein generally bullet points dikhte hain.
        */}

        {/* STEP 5: LIST ITEMS */}

        <li>Home</li>

        {/*
        li ka full form List Item hai.

        Har li element ek individual list item represent
        karta hai.
        */}

        <li>About</li>

        <li>Contact</li>

        {/*conditinal randring */}
        {/* Ternary operator login state ke according name ya "Login" text choose karta hai. */}
        <li>{isLoggedIn ? name : "Login"}</li>
      </ul>
    </>
  );

  /*
  RETURN:

  Navbar component ka JSX return karta hai.

  React is UI ko parent component ke andar render karega.
  */
};

// STEP 6: DEFAULT EXPORT

export default Navbar;

/*
Ab Navbar component ko doosri file mein import kar sakte hain.

App.jsx:

import Navbar from "./components/Navbar";

Use:

<Navbar />

==========================================================
*/
