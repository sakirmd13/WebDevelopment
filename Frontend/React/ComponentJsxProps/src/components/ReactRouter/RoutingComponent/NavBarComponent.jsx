
import { useState } from "react";

const NavBarComponent = () => {
  const [page, setPage] = useState("home");

  return (
    <>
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

      {/* Current page ki value display hogi */}
      <h2>Current Page: {page}</h2>
    </>
  );
};

export default NavBarComponent;
