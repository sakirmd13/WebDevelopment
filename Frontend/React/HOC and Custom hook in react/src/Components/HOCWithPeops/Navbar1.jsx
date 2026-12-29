import React from "react";
import { Link } from "react-router";
const Navbar1 = () => {
  return (
    <div>
      <Link to={"/"}>Home</Link>
      <br />
      <Link to={"/dashboard1"}>Dashboard1</Link>
      <br />
      <Link to={"/profile1"}>Profile1</Link>
    </div>
  );
};

export default Navbar1;
