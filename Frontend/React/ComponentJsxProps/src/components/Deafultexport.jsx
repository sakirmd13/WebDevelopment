
/*
==========================================================
              DEFAULT EXPORT IN REACT
==========================================================

DEFINITION:

Default Export JavaScript ES Modules ka feature hai.
Iska use kisi JavaScript file se ek main value,
function, class ya React component ko export karne ke
liye kiya jata hai.

React mein Default Export ki help se hum ek component
ko doosri file mein available karwa sakte hain.

PURPOSE:

Jab hum multiple components wali application banate hain,
toh har component ko alag file mein rakh sakte hain.

Default Export ki help se hum us component ko doosri
file mein import karke reuse kar sakte hain.

SYNTAX:

const ComponentName = () => {
  return <h1>Hello</h1>;
};

export default ComponentName;

IMPORTANT RULES:

1. Ek file mein sirf ONE default export allowed hai.
2. Import karte waqt curly braces {} nahi lagate.
3. Import karte waqt local name change kar sakte hain.
4. Default Export JavaScript ka concept hai,
   React ka exclusive feature nahi.

==========================================================
                 PRACTICAL EXAMPLE
==========================================================
*/


// STEP 1: React Functional Component Create Karna

const Deafultexport = () => {

  /*
  FUNCTIONAL COMPONENT:

  Functional Component ek normal JavaScript function
  hota hai jo React mein UI return karne ke liye use hota hai.

  const:
  JavaScript mein variable declare karta hai.

  Deafultexport:
  Component ka naam hai.

  () =>:
  Arrow Function syntax hai.

  Is function ko React component ki tarah use kar sakte hain
  kyunki iska naam Capital Letter se start ho raha hai
  aur ye JSX return kar raha hai.
  */


  // STEP 2: JSX RETURN KARNA

  return (
    <div>

      {/* h1 ek HTML heading element hai. */}
      <h1>Default export</h1>

      {/*
      p ek HTML paragraph element hai.

      JSX mein HTML jaise elements likhkar hum
      apne component ka User Interface define karte hain.
      */}

      <p>
        Default Export ki help se hum component ko
        doosri files mein import karke use kar sakte hain.
      </p>

    </div>
  );

  /*
  RETURN STATEMENT:

  return ka use function se output wapas dene ke liye hota hai.

  React Functional Component mein return ke andar
  hum JSX ya React elements return karte hain.

  Ye returned UI React browser mein render karta hai.
  */
};


// STEP 3: DEFAULT EXPORT

export default Deafultexport;

/*
EXPORT DEFAULT KYA KARTA HAI?

export default Deafultexport;

Is statement ka matlab hai ki hum Deafultexport
component ko current file ka default export bana rahe hain.

AB ISKO DOOSRI FILE MEIN KAISE IMPORT KAREN?

import Deafultexport from "./components/Deafultexport";

IMPORT EXPLANATION:

import:
Doosri file se exported component ko current file
mein available karwata hai.

Deafultexport:
Import ke liye local variable/component name hai.

from:
Batata hai ki component kis file se import ho raha hai.

"./components/Deafultexport":
Component file ka relative path hai.

IMPORTANT:
Default Export import karte waqt {} nahi lagate.

==========================================================
*/
