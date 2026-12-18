
/*
==========================================================
                NAMED EXPORT IN REACT
==========================================================

DEFINITION:

Named Export JavaScript ES Modules ka feature hai,
jiska use ek JavaScript file se multiple values,
functions, variables ya React components ko export
karne ke liye kiya jata hai.

React mein Named Export ka use components ko
doosri files mein available karwane ke liye hota hai.

PURPOSE:

Maan lo tumhare paas ek file hai jisme:

1. Header Component
2. Footer Component
3. Sidebar Component

Teeno components hain.

Tum teeno ko ek hi file se Named Export ke through
export kar sakte ho aur doosri file mein import kar sakte ho.

SYNTAX:

export const ComponentName = () => {
  return <h1>Hello</h1>;
};

IMPORT SYNTAX:

import { ComponentName } from "./ComponentName";

IMPORTANT RULES:

1. Ek file mein multiple Named Exports ho sakte hain.
2. Normal Named Import mein {} lagana hota hai.
3. Import name exported name se match hona chahiye.
4. Alias ke liye as keyword use kar sakte hain.
5. Named Export mein export keyword declaration ke
   saath ya declaration ke baad bhi use kar sakte hain.

==========================================================
                   PRACTICAL EXAMPLE
==========================================================
*/


// STEP 1: NAMED EXPORT + ARROW FUNCTION

export const Namexport = () => {

  /*
  Yahan hum Namexport naam ka React Functional Component
  create kar rahe hain aur usi statement mein export bhi
  kar rahe hain.

  export:
  Is declaration ko doosri files ke liye available
  banata hai.

  const:
  Constant variable declare karta hai.

  Namexport:
  Component ka naam hai.

  () =>:
  Arrow Function syntax hai.

  IMPORTANT:

  Yahan export keyword ki wajah se ye Named Export hai.

  Isko import karte waqt normal named import syntax mein
  curly braces lagana compulsory hai.
  */


  // STEP 2: JSX RETURN KARNA

  return (
    <div>

      <h1>Name Export</h1>

      <p>
        Named Export ki help se hum apne components ko
        unke exported names ke through import kar sakte hain.
      </p>

    </div>
  );

  /*
  RETURN:

  Component ka UI return karta hai.

  React is JSX ko render karke browser mein display karta hai.
  */
};


/*
==========================================================
              NAMED EXPORT KA SECOND METHOD
==========================================================

Hum pehle component declare kar sakte hain aur
baad mein export bhi kar sakte hain.

Example:

const Header = () => {
  return <h1>Header Component</h1>;
};

const Footer = () => {
  return <h1>Footer Component</h1>;
};

export { Header, Footer };

Is tarah ek file se multiple components export ho sakte hain.

==========================================================
                   IMPORT EXAMPLE
==========================================================

App.jsx:

import { Namexport } from "./components/Namexport";

Yahan {} ka use Named Export ko import karne ke liye
kiya gaya hai.

==========================================================
                 ALIAS EXAMPLE
==========================================================

Agar import karte waqt component ka local naam
change karna ho, toh as keyword use karte hain.

import { Namexport as MyComponent }
from "./components/Namexport";

Ab hum component ko MyComponent naam se use kar sakte hain.

<MyComponent />

==========================================================
*/
