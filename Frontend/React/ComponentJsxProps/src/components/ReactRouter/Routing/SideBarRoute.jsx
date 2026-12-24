import React from "react";
import { Route, Routes } from "react-router-dom";

import HomeComponent from "../RoutingComponent/HomeComponent";
import ProductComponent from "../RoutingComponent/ProductComponent";
import AboutUsComponent from "../RoutingComponent/AboutUsComponent";

const ReactRoutingDOM = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeComponent />} />
      <Route path="/product-page" element={<ProductComponent />} />
      <Route path="/about-us" element={<AboutUsComponent />} />
    </Routes>
  );
};

export default ReactRoutingDOM;


