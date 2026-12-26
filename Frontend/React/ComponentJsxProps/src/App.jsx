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

import Props from "./components/Promps";

import Products from "./components/Products";

import Books from "./components/Books";
// Child.jsx ke children prop demo ke liye is component ko App parent mein import kiya gaya hai.
import Child from "./components/Child";
import Counter from "./components/hooks/Counter";
import Parent from "./components/LiftingStateUp/Parent";
import Todo from "./components/Event/Todo";
import ReactElement from "./components/vartual_DOM/ReactElement";
import Rebuild from "./components/vartual_DOM/Rebuild";
import Key from "./components/vartual_DOM/Key";
import ProductsTest from "./components/vartual_DOM/ProductsTest";
import ControlledComponent from "./components/Form/ControlledComponent";
import UnControlledComponent from "./components/Form/UnControlledComponent";
import UseRefUsingUncontrolComponent from "./components/UseRef/UseRefUsingUncontrolComponent";
import UseEffectInReact from "./components/UseEffect/UseEffectInReact";
import CleanupFunctionInReact from "./components/UseEffect/CleanupFunctionInReact";
import Axios from "./components/UseEffect/Axios";
import Routing from "./components/ReactRouter/Routing/JugarRouting";
import ReactRoutingDOM from "./components/ReactRouter/Routing/ReactRoutingDOM";
import SideBarRoute from "./components/ReactRouter/Routing/SideBarRoute";
import SidebarRoutWithLink from "./components/ReactRouter/Routing/SidebarRoutWithLink";
import SidebarRoutWithNavLink from "./components/ReactRouter/Routing/SidebarRoutWithNavLink";

import { BrowserRouter } from "react-router-dom";
import Propdriling from "./components/ContextAPI/Propdriling";
import ContextApi from "./components/ContextAPI/ContextApi";
import ThemNavBar from "./components/ContextAPI/Theme/ThemNavBar";
import ThemeChnage from "./components/ContextAPI/Theme/ThemeChnage";
import { ThemeProvider } from "./components/ContextAPI/Theme/ThemeContext";
/*
Navbar.jsx mein Navbar component Default Export hai.

Isliye import karte waqt {} use nahi kiya gaya.
*/

// ========================================================
// PART 4: Props data
// ========================================================
const students = [
  // Har object ek student record represent karta hai.
  // id React list rendering ke liye unique key banega.
  {
    id: 1,
    name: "Aarav Sharma",
    roll: 101,
    email: "aarav.sharma@example.com",
    city: "Delhi",
  },
  {
    id: 2,
    name: "Priya Verma",
    roll: 102,
    email: "priya.verma@example.com",
    city: "Mumbai",
  },
  {
    id: 3,
    name: "Rohan Khan",
    roll: 103,
    email: "rohan.khan@example.com",
    city: "Bengaluru",
  },
  {
    id: 4,
    name: "Ananya Singh",
    roll: 104,
    email: "ananya.singh@example.com",
    city: "Lucknow",
  },
  {
    id: 5,
    name: "Vikram Patel",
    roll: 105,
    email: "vikram.patel@example.com",
    city: "Ahmedabad",
  },
  {
    id: 6,
    name: "Neha Gupta",
    roll: 106,
    email: "neha.gupta@example.com",
    city: "Jaipur",
  },
];

const products = [
  // Array of objects product catalog ka data model hai.
  // Ye data parent App se Products child ko props ke through bheja jayega.
  {
    id: 1,
    name: "Classic Cotton T-Shirt",
    title: "Men's Premium White Crew Neck Cotton T-Shirt",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    description:
      "100% pure breathable cotton se bana comfortable aur lightweight white t-shirt, daily wear ke liye best.",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    title: "Noise Cancelling Over-Ear Bluetooth Headphones",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    description:
      "Deep bass, active noise cancellation aur 30 ghante ki battery life ke saath aane wale wireless headphones.",
  },
  {
    id: 3,
    name: "Running Sneakers",
    title: "Lightweight Breathable Mesh Sports Running Shoes",
    price: 1899,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    description:
      "Cushioned sole aur air-mesh fabric ke saath running aur gym workouts ke liye design kiye gaye shoes.",
  },
  {
    id: 4,
    name: "Smart Watch",
    title: "AMOLED Display Fitness & Heart Rate Smart Watch",
    price: 3299,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    description:
      "Water-resistant design, heart rate monitor, step counter aur call notifications ke saath smart watch.",
  },
  {
    id: 5,
    name: "Travel Backpack",
    title: "Waterproof Laptop & Everyday Travel Backpack (30L)",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    description:
      "15.6-inch laptop compartment, multiple pockets aur waterproof material ke saath durable backpack.",
  },
  {
    id: 6,
    name: "Ceramic Coffee Mug",
    title: "Matte Finish Handcrafted Ceramic Coffee Mug (350ml)",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
    description:
      "Microwave aur dishwasher safe matte black ceramic mug, chai aur coffee lovers ke liye.",
  },
];

const user = {
  // Ye object Navbar ko parent se bheja gaya data hai.
  // isLoggedIn login state aur name display naam decide karta hai.
  name: "Sakir",
  // isLoggedIn: false,
  isLoggedIn: true,
};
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

      {/* <First /> */}

      {/* ================================================
          CHILD COMPONENT 2: NAVBAR
      ================================================= */}

      {/*
      Navbar component website ka navigation section hai.

      Iske andar Home, About aur Contact links/items
      define kiye gaye hain.

      Ye component Navbar.jsx se import hua hai.
      */}

      {/* <Navbar user={user} /> */}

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

      {/* <Namexport /> */}

      {/* ================================================
          CHILD COMPONENT 4: DEFAULT EXPORT
      ================================================= */}

      {/*
      Deafultexport ek Default Export component hai.

      Isko bina curly braces ke import kiya gaya hai.

      Is component ka UI browser mein render hoga.
      */}

      {/* <Deafultexport /> */}

      {/* ================================================
          CHILD COMPONENT 5: DIRECT DEFAULT EXPORT
      ================================================= */}

      {/*
      ExportDefault ko direct Default Export function
      declaration ke through create kiya gaya hai.

      Is component ko bhi App ke andar reuse kar rahe hain.
      */}

      {/* <ExportDefault />

      <DiffrenceNameExportVsDefaultxport /> */}

      {/* Products child ko parent ka products array prop ke through bheja gaya hai. */}
      {/* <Products products={products} /> */}

      {/* <div> */}
      {/* map() students array ke har object par chalega aur ek Props card create karega. */}
      {/* Destructuring ke through object ke naam, roll, email, city aur id variables milte hain. */}
      {/* key={id} har list item ko React ke liye stable aur unique identity deta hai. */}
      {/* {students.map(({ name, roll, email, city, id }) => {
          return (
            <Props key={id} name={name} roll={roll} email={email} city={city} />
          );
        })}
      </div> */}
      {/* Books component apna local booksData array map karke reusable Product cards banata hai. */}
      {/* <Books /> */}
      {/* children prop opening aur closing tag ke beech ka JSX receive karta hai. */}
      {/* <div>
        <Child>
          <p>Hello Sakir</p>
          <h3>Welcome to React</h3>
        </Child>
      </div> */}

      {/* HOOKS */}
      {/* <Counter />
      <Parent/> */}

      {/* Event */}
      {/* <Todo/> */}
      {/* <ReactElement /> */}
      {/* <Rebuild /> */}
      {/* <Key/> */}
      {/* <ProductsTest /> */}
      {/* <ControlledComponent/>
      <UnControlledComponent/> */}
      {/* <UseRefUsingUncontrolComponent/> */}
      {/* <UseEffectInReact/> */}
      {/* <CleanupFunctionInReact/> */}
      {/* <Axios/> */}
      {/* <Routing /> */}
      <BrowserRouter>
        {/* <ReactRoutingDOM /> */}
        {/* <SideBarRoute /> */}
        {/* <SidebarRoutWithLink/> */}
        {/* <SidebarRoutWithNavLink/> */}
      </BrowserRouter>
      {/* <Propdriling/> */}
      {/* <ContextApi /> */}

      <ThemeProvider>
        <ThemNavBar />
        <ThemeChnage />
      </ThemeProvider>
      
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
