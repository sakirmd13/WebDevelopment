import React, { useState } from "react";
import HomeComponent from "../RoutingComponent/HomeComponent";
import ProductComponent from "../RoutingComponent/ProductComponent";
import AboutUsComponent from "../RoutingComponent/AboutUsComponent";

const Routing = () => {
  const [page, setPage] = useState("home");
  return (
    <div>
      <h1>Jugar routing</h1>
      <ul>
        <li onClick={() => setPage("home")}>Home</li>
        <li onClick={() => setPage("productPage")}>Product Page</li>
        <li onClick={() => setPage("aboutus")}>About us</li>
      </ul>
      {page == "home" && <HomeComponent />}
      {page == "productPage" && <ProductComponent />}
      {page == "aboutus" && <AboutUsComponent />}
      {/* hfygfieweygifweyf */}
    </div>
  );
};

export default Routing;
//isme ek diikkat hai ki reload per dubara se pure page ko reload kar ke first route component  per le jayega 
//yaha per dusra dikkat hai ki url change nahi ho raha hai 