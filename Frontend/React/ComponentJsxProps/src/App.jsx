/*
==========================================================
                    APP COMPONENT
==========================================================

DEFINITION: APP COMPONENT

App ek React Functional Component hai jo hamari
application ke main UI ko represent karta hai.

Is file mein hum different components ko import karke
ek saath combine karte hain.

----------------------------------------------------------
DEFINITION: COMPONENT COMPOSITION
----------------------------------------------------------

Component Composition ka matlab hai chhote-chhote
reusable components ko combine karke ek bada UI banana.

Example:

Navbar + Header + Sidebar + Footer = Complete Page

Is technique se application ko manage, maintain
aur reuse karna easy ho jata hai.

----------------------------------------------------------
DEFINITION: PARENT COMPONENT
----------------------------------------------------------

Jab ek component ke JSX ke andar doosre components
ko use kiya jata hai, toh outer component ko Parent
Component kehte hain.

----------------------------------------------------------
DEFINITION: CHILD COMPONENT
----------------------------------------------------------

Jo component kisi doosre component ke JSX ke andar
use hota hai, use Child Component kehte hain.

Example:

function App() {
  return (
    <div>
      <Navbar />
    </div>
  );
}

Yahan App = Parent Component
Aur Navbar = Child Component

==========================================================
*/

// ========================================================
// PART 1: DEFAULT EXPORT IMPORT
// ========================================================

/*
IMPORT KYA HAI?

Import JavaScript ES Modules ka feature hai.

Iska use kisi doosri file se exported variable,
function, class ya React component ko current file
mein available karwane ke liye hota hai.

DEFAULT IMPORT:

Default Export ko import karte waqt curly braces
use nahi karte.

Syntax:

import ComponentName from "./filePath";

----------------------------------------------------------
*/

// Deafultexport.jsx se Default Export import kar rahe hain.

import Deafultexport from "./components/Deafultexport";
import DiffrenceNameExportVsDefaultxport from "./components/DiffrenceNameExportVsDefaultxport";

/*
Deafultexport:
Imported component ka local name hai.

"./components/Deafultexport":
Batata hai ki component components folder ki
Deafultexport.jsx file se aa raha hai.
*/

// ExportDefault.jsx se Default Export import kar rahe hain.

import ExportDefault from "./components/ExportDefault";

/*
Yahan bhi Default Import hai.

Default Export hone ki wajah se {} nahi lagaya gaya.
*/

// First.jsx se Default Export import kar rahe hain.

import First from "./components/First";

/*
First.jsx file mein First component default export hai.

Isliye hum use directly First naam se import kar rahe hain.
*/

// ========================================================
// PART 2: NAMED EXPORT IMPORT
// ========================================================

/*
NAMED IMPORT KYA HAI?

Jab hum kisi file se Named Export ko import karte hain,
toh normal named import syntax mein curly braces {}
ka use karna hota hai.

Syntax:

import { ComponentName } from "./filePath";

Curly braces ke andar exported component ka exact
naam likha jata hai.

----------------------------------------------------------
*/

// Namexport.jsx se Named Export import kar rahe hain.

import { Namexport } from "./components/Namexport";

/*
Namexport:
Ye wahi naam hai jisse component original file
mein export kiya gaya hai.

IMPORTANT:

Named Import mein naam match hona chahiye.

Agar local naam change karna hai toh "as" use kar sakte hain.

Example:

import { Namexport as MyComponent }
from "./components/Namexport";
*/

// ========================================================
// PART 3: DEFAULT EXPORT IMPORT
// ========================================================

// Navbar.jsx se Navbar component import kar rahe hain.

import Navbar from "./components/Navbar";
import Product from "./components/Product";

/*
Navbar.jsx mein Navbar component Default Export hai.

Isliye import karte waqt {} use nahi kiya gaya.
*/

// ========================================================
// PART 4: PARENT COMPONENT CREATE KARNA
// ========================================================

function App() {
  /*
  Yahan App naam ka React Functional Component create
  kiya gaya hai.

  App component hamare imported components ko combine
  karke complete UI create karega.

  Is example mein App Parent Component hai.

  Iske andar First, Navbar, Namexport, Deafultexport
  aur ExportDefault Child Components ki tarah use honge.
  */

  // ======================================================
  // PART 5: JSX RETURN KARNA
  // ======================================================

  return (
    /*
    REACT FRAGMENT:

    Fragment multiple JSX elements ko ek group mein
    return karne ki permission deta hai.

    Iska benefit hai ki extra parent DOM element
    create nahi hota.

    Short Syntax:

    <> </>

    Full Syntax:

    <React.Fragment> </React.Fragment>
    */

    <>
      {/* ================================================
          CHILD COMPONENT 1: FIRST
      ================================================= */}

      {/*
      <First /> ek React component usage syntax hai.

      Ye First.jsx file mein defined component ko
      render karne ke liye use hota hai.

      Is component ke andar "Hello Sakir" heading
      display hogi.

      App = Parent
      First = Child
      */}

      <First />

      {/* ================================================
          CHILD COMPONENT 2: NAVBAR
      ================================================= */}

      {/*
      Navbar component website ka navigation section hai.

      Iske andar Home, About aur Contact links/items
      define kiye gaye hain.

      Ye component Navbar.jsx se import hua hai.
      */}

      <Navbar />

      {/* ================================================
          CHILD COMPONENT 3: NAMED EXPORT
      ================================================= */}

      {/*
      Namexport ek Named Export component hai.

      Isko App.jsx mein curly braces ke through import
      kiya gaya hai.

      Yahan component ko JSX mein self-closing tag
      ke form mein use kar rahe hain.
      */}

      <Namexport />

      {/* ================================================
          CHILD COMPONENT 4: DEFAULT EXPORT
      ================================================= */}

      {/*
      Deafultexport ek Default Export component hai.

      Isko bina curly braces ke import kiya gaya hai.

      Is component ka UI browser mein render hoga.
      */}

      <Deafultexport />

      {/* ================================================
          CHILD COMPONENT 5: DIRECT DEFAULT EXPORT
      ================================================= */}

      {/*
      ExportDefault ko direct Default Export function
      declaration ke through create kiya gaya hai.

      Is component ko bhi App ke andar reuse kar rahe hain.
      */}

      <ExportDefault />

      <DiffrenceNameExportVsDefaultxport />

      <Product/>
    </>
  );

  /*
  IMPORTANT:

  App component ke return mein jitne components use
  kiye gaye hain, React un sabka UI component tree
  ke according render karega.

  Components ko is tarah combine karne ko
  Component Composition kehte hain.
  */
}

// ========================================================
// PART 6: APP COMPONENT KO EXPORT KARNA
// ========================================================

export default App;

/*
App component ko Default Export kar rahe hain.

Isse main.jsx file mein App ko import kar sakte hain.

main.jsx:

import App from "./App.jsx";

Aur render:

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

==========================================================
*/
