import { useState } from "react";
import { Outlet } from "react-router-dom";

const NavBarComponent = () => {
  const [page, setPage] = useState("home");

  return (
    <>
      <nav className="bg-white border-b border-slate-200 shadow-sm px-6 py-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Navigation menu */}
          <ul className="flex items-center gap-2 sm:gap-4">
            {/* Click karne par page ki value "home" ho jayegi */}
            <li
              onClick={() => setPage("home")}
              className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition ${
                page === "home"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              Home
            </li>

            {/* Click karne par page ki value "productPage" ho jayegi */}
            <li
              onClick={() => setPage("productPage")}
              className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition ${
                page === "productPage"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              Product Page
            </li>

            {/* Click karne par page ki value "aboutus" ho jayegi */}
            <li
              onClick={() => setPage("aboutus")}
              className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition ${
                page === "aboutus"
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              About us
            </li>
          </ul>

          {/* Current page ki value display hogi */}
          <h2 className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full w-fit">
            Current Page: <span className="font-semibold text-blue-600">{page}</span>
          </h2>
        </div>
      </nav>

      {/* Child Route ka component yahan render hoga */}
      <Outlet />
    </>
  );
};

export default NavBarComponent;


// ==================================================
// NAVBAR COMPONENT - STEP BY STEP
// ==================================================

// Step 1:
// useState ko import kiya.
// Iska use component ke andar state manage karne ke liye hota hai.

// Step 2:
// Outlet ko react-router-dom se import kiya.
// Outlet nested child route ko render karne ke liye use hota hai.

// Step 3:
// NavBarComponent naam ka functional component create kiya.

// Step 4:
// useState("home") se page naam ka state variable banaya.
// Initially page ki value "home" hai.

// Step 5:
// Navigation menu create kiya using <ul> and <li>.

// Step 6:
// Har li element par onClick event lagaya.
// Click karne par setPage() execute hota hai.

// Step 7:
// Current page ki value display karne ke liye
// JSX mein {page} use kiya.

// Step 8:
// Outlet add kiya.
// Iski help se matching Child Route ka component
// Navbar ke neeche render hoga.


// ==================================================
// IMPORTANT NOTE
// ==================================================

// Abhi useState aur Outlet dono ko saath mein rakha gaya hai.
//
// useState = Local component state manage karta hai.
//
// Outlet = Nested child route render karta hai.
//
// Abhi hum useState ki logical limitation ko fix nahi karenge.
// Isko next implementation mein separately solve karenge.
