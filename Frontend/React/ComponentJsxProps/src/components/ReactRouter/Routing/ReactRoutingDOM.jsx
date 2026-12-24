
import React from "react";
import { Route, Routes } from "react-router-dom";

import HomeComponent from "../RoutingComponent/HomeComponent";
import ProductComponent from "../RoutingComponent/ProductComponent";
import AboutUsComponent from "../RoutingComponent/AboutUsComponent";

const ReactRoutingDOM = () => {
  return (
    // Step 2: Saare Route components ko Routes ke andar wrap karenge.
    <Routes>

      {/* Step 3: Har Route ke andar do important props hote hain:
          1. path: Browser ka URL path define karta hai.
          2. element: URL match hone par kaunsa component render hoga, ye batata hai.
      */}

      {/* Jab URL "/" hoga, tab HomeComponent render hoga */}
      <Route path="/" element={<HomeComponent />} />

      {/* Jab URL "/product-page" hoga, tab ProductComponent render hoga */}
      <Route path="/product-page" element={<ProductComponent />} />

      {/* Jab URL "/about-us" hoga, tab AboutUsComponent render hoga */}
      <Route path="/about-us" element={<AboutUsComponent />} />

    </Routes>
  );
};

export default ReactRoutingDOM;


// ==========================================
// REACT ROUTER DOM IMPLEMENTATION STEPS
// ==========================================

// Step 1:
// Sabse pehle App.jsx mein BrowserRouter ko import karenge.
// Phir apne main application component ko BrowserRouter ke andar wrap karenge.

// Example:

// import { BrowserRouter } from "react-router-dom";
// import ReactRoutingDOM from "./ReactRoutingDOM";

// function App() {
//   return (
//     <BrowserRouter>
//       <ReactRoutingDOM />
//     </BrowserRouter>
//   );
// }

// export default App;


// Step 2:
// ReactRoutingDOM.jsx ke return ke andar Routes component use karenge.
// Routes ke andar saare Route components ko define karenge.


// Step 3:
// Ab Route component ke andar do important props set karenge:

// 1. path:
// Ye browser ka URL path define karta hai.

// 2. element:
// Ye define karta hai ki URL match hone par kaunsa component render hoga.

// Example:
// <Route path="/" element={<HomeComponent />} />

// Iska matlab:
// Agar browser ka URL "/" hai,
// toh HomeComponent render hoga.
