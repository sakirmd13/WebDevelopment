
import React from "react";
import { Route, Routes } from "react-router-dom";

import HomeComponent from "../RoutingComponent/HomeComponent";
import ProductComponent from "../RoutingComponent/ProductComponent";
import AboutUsComponent from "../RoutingComponent/AboutUsComponent";
import NotFound from "../RoutingComponent/NotFound";
import NavBarComponentWithNavLink from "../RoutingComponent/NavBarComponentWithNavLink";
import DasbordComponent from "../../NavigationJs/DasbordComponent";
import LoginComponent from "../../NavigationJs/LoginComponent";
import ProductDetailsComponent from "../RoutingComponent/ProductDetailsComponent";

const SidebarRoutWithNavLink = () => {
  return (
    <Routes>
      {/* Parent Route: Navbar har child route par visible rahega */}
      <Route path="/" element={<NavBarComponentWithNavLink />}>

        {/* Default Child Route */}
        <Route index element={<HomeComponent />} />

        {/* Product Listing / Base Route */}
        <Route path="product-page" element={<ProductComponent />} />

        {/* Dynamic Product Route: URL se ID milegi */}
        <Route path="product-page/:id" element={<ProductDetailsComponent/>} />

        {/* About Us Route */}
        <Route path="about-us" element={<AboutUsComponent />} />

        {/* Dashboard Route */}
        <Route path="dashboard" element={<DasbordComponent />} />

      </Route>

      {/* Independent Login Route */}
      <Route path="login" element={<LoginComponent />} />

      {/* Fallback Route */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
};

export default SidebarRoutWithNavLink;
