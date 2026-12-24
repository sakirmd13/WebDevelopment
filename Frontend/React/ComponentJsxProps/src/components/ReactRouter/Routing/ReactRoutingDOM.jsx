import React from "react";
import { Route } from "react-router-dom";
import React, { useState } from "react";
import HomeComponent from "../RoutingComponent/HomeComponent";
import ProductComponent from "../RoutingComponent/ProductComponent";
import AboutUsComponent from "../RoutingComponent/AboutUsComponent";

const ReactRoutingDOM = () => {
  const [page, setPage] = useState("home");
  return (
    <div>
      <h1>React routing</h1>
      <h2>Brouser Router</h2>
      <p>yaha per iske bare me batao</p>
      <h2>Routes</h2>
      <p>yaha per iske bare me batao</p>
      <p></p>
      <ul>
        <li onClick={() => setPage("home")}>Home</li>
        <li onClick={() => setPage("productPage")}>Product Page</li>
        <li onClick={() => setPage("aboutus")}>About us</li>
      </ul>
      {page == "home" && <HomeComponent />}
      {page == "productPage" && <ProductComponent />}
      {page == "aboutus" && <AboutUsComponent />}
    </div>
  );
};

export default ReactRoutingDOM;
