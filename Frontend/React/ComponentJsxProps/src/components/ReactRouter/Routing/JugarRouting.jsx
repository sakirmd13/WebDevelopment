
import { useState } from "react";

import HomeComponent from "../RoutingComponent/HomeComponent";
import ProductComponent from "../RoutingComponent/ProductComponent";
import AboutUsComponent from "../RoutingComponent/AboutUsComponent";

const Routing = () => {

  // useState ek state variable create karta hai.
  // Initially page ki value "home" hai.
  const [page, setPage] = useState("home");

  return (
    <div>
      <h1>Manual Routing</h1>

      {/* Navigation menu */}
      <ul>

        {/* Click karne par page ki value "home" ho jayegi */}
        <li onClick={() => setPage("home")}>Home</li>

        {/* Click karne par page ki value "productPage" ho jayegi */}
        <li onClick={() => setPage("productPage")}>
          Product Page
        </li>

        {/* Click karne par page ki value "aboutus" ho jayegi */}
        <li onClick={() => setPage("aboutus")}>About us</li>

      </ul>

      {/* Conditional Rendering */}

      {/* Agar page ki value "home" hai, toh HomeComponent render hoga */}
      {page == "home" && <HomeComponent />}

      {/* Agar page ki value "productPage" hai, toh ProductComponent render hoga */}
      {page == "productPage" && <ProductComponent />}

      {/* Agar page ki value "aboutus" hai, toh AboutUsComponent render hoga */}
      {page == "aboutus" && <AboutUsComponent />}

    </div>
  );
};

export default Routing;


// ============================================
// MANUAL ROUTING KI PROBLEMS
// ============================================

// Problem 1: Page Reload Problem

// Jab hum browser ko reload karte hain,
// toh React component dobara execute hota hai.

// useState("home") ki wajah se page ki initial value
// dobara "home" set ho jati hai.

// Isliye reload karne par application HomeComponent par aa jata hai.

// Problem 2: URL Change Problem

// Jab hum Home, Product Page ya About Us par click karte hain,
// toh setPage() sirf React ki state change karta hai.

// Browser ka URL change nahi hota hai.

// Problem 3: Browser Navigation Problem

// Hum browser ke Back aur Forward buttons se
// apne manually selected components ko properly navigate nahi kar sakte.

// ============================================
// SOLUTION: REACT ROUTER DOM
// ============================================

// React Router DOM in problems ko solve karne ke liye use hota hai.

// Iski help se:
// 1. URL change kar sakte hain.
// 2. URL ke according component render kar sakte hain.
// 3. Browser Back aur Forward navigation support milta hai.
// 4. Page reload karne par URL ke according same route open hota hai.
