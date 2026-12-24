import React from "react";
import { Route, Routes } from "react-router-dom";

import HomeComponent from "../RoutingComponent/HomeComponent";
import ProductComponent from "../RoutingComponent/ProductComponent";
import AboutUsComponent from "../RoutingComponent/AboutUsComponent";
import NotFound from "../RoutingComponent/NotFound";
import NavBarComponentWithNavLink from "../RoutingComponent/NavBarComponentWithNavLink";
import DasbordComponent from "../../NavigationJs/DasbordComponent";
import LoginComponent from "../../NavigationJs/LoginComponent";

const SidebarRoutWithNavLink = () => {
  return (
    <Routes>
      {/* Parent Route: Navbar har child route par visible rahega */}
      <Route path="/" element={<NavBarComponentWithNavLink />}>
        {/* Default Child Route: URL "/" hone par HomeComponent render hoga */}
        <Route index element={<HomeComponent />} />

        {/* Child Route: URL "/product-page" hone par ProductComponent render hoga */}
        <Route path="product-page" element={<ProductComponent />} />

        {/* Child Route: URL "/about-us" hone par AboutUsComponent render hoga */}
        <Route path="about-us" element={<AboutUsComponent />} />
        <Route path="dashboard" element={<DasbordComponent />} />
      </Route>
      <Route path="login" element={<LoginComponent />} />
      {/* Page not found ke liye bas path me * star likho  */}
      {/* fall back route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default SidebarRoutWithNavLink;

// ==================================================
// NESTED ROUTING IMPLEMENTATION - STEP BY STEP
// ==================================================

// Step 1:
// Sabse pahle react-router-dom install karenge.

// npm install react-router-dom

// Step 2:
// App.jsx mein BrowserRouter import karenge.

// import { BrowserRouter } from "react-router-dom";

// Step 3:
// App.jsx mein SideBarRoute component ko
// BrowserRouter ke andar wrap karenge.

// <BrowserRouter>
//   <SideBarRoute />
// </BrowserRouter>

// Step 4:
// SideBarRoute.jsx mein Routes aur Route import karenge.

// Routes: Saare routes ko manage karta hai.
// Route: URL path ko particular component ke saath connect karta hai.

// Step 5:
// Sabse pahle Parent Route create karenge.

// <Route path="/" element={<NavBarComponent />}>

// NavBarComponent hamara Parent Component hoga.
// Iska Navbar har child route par visible rahega.

// Step 6:
// Ab Parent Route ke andar Child Routes define karenge.

// Step 7:
// Home page ke liye Index Route create karenge.

// <Route index element={<HomeComponent />} />

// Jab URL "/" hoga, tab HomeComponent render hoga.

// Step 8:
// Product Page ke liye Child Route create karenge.

// <Route path="product-page" element={<ProductComponent />} />

// Jab URL "/product-page" hoga,
// tab ProductComponent render hoga.

// Step 9:
// About Us ke liye Child Route create karenge.

// <Route path="about-us" element={<AboutUsComponent />} />

// Jab URL "/about-us" hoga,
// tab AboutUsComponent render hoga.

// Step 10:
// Ab NavBarComponent.jsx mein Outlet import karenge.

// import { Outlet } from "react-router-dom";

// Outlet ek placeholder ki tarah kaam karta hai.
// Matching Child Component isi jagah render hota hai.

// Step 11:
// Navbar mein navigation ke liye Link ya NavLink use karenge.

// <NavLink to="/">Home</NavLink>
// <NavLink to="/product-page">Product Page</NavLink>
// <NavLink to="/about-us">About Us</NavLink>

// ==================================================
// FINAL OUTPUT
// ==================================================

// URL "/"             -> NavBarComponent + HomeComponent
// URL "/product-page" -> NavBarComponent + ProductComponent
// URL "/about-us"     -> NavBarComponent + AboutUsComponent

// Important:
// Parent Route = Common Layout
// Child Route = Individual Page
// Outlet = Child Component ki rendering position
// Index Route = Parent Route ka default Child Route
