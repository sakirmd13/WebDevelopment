
import { useState } from "react";
import { Outlet } from "react-router-dom";

const NavBarComponent = () => {
  const [page, setPage] = useState("home");

  return (
    <>
      <div>
        {/* Navigation menu */}
        <ul>
          {/* Click karne par page ki value "home" ho jayegi */}
          <li onClick={() => setPage("home")}>Home</li>

          {/* Click karne par page ki value "productPage" ho jayegi */}
          <li onClick={() => setPage("productPage")}>Product Page</li>

          {/* Click karne par page ki value "aboutus" ho jayegi */}
          <li onClick={() => setPage("aboutus")}>About us</li>
        </ul>

        {/* Current page ki value display hogi */}
        <h2>Current Page: {page}</h2>
      </div>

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
