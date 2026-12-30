import { Link } from "react-router";
const Navbar = () => {
  return (
    <div>
      <Link to={"/"}>Home</Link>
      <br />
      <Link to={"/dashboard"}>Dashboard</Link>
      <br />
      <Link to={"/profile"}>Profile</Link>
      <br />
      <Link to={"/custom-hook"}>Custom Hook</Link>
    </div>
  );
};

export default Navbar;
