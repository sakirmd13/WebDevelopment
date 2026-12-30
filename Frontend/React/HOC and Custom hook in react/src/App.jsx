import React from "react";
import HigherOrderComponent from "./Components/HOC/HigherOrderComponent";
import { AuthDashboard } from "./Components/HOC/Dashboard";
import Navbar from "./Components/HOC/Navbar";
import { Route, Routes } from "react-router";
import { AuthProfile } from "./Components/HOC/Profile";
import { AuthDashboard1 } from "./Components/HOCWithPeops/Dashboard1";
import { AuthProfile1 } from "./Components/HOCWithPeops/Profile1";
import Navbar1 from "./Components/HOCWithPeops/Navbar1";
import { AuthCustomhook } from "./Components/CustomHooks/Customhook";

const App = () => {
  return (
    <div>
      {/* <HigherOrderComponent />
      <AuthDashboard /> */}
      <Navbar />
      <Navbar1 />
      <Routes>
        <Route path="/" element={<p>Home</p>} />
        <Route path="/dashboard" element={<AuthDashboard />} />
        <Route path="/profile" element={<AuthProfile />} />
        <Route path="/dashboard1" element={<AuthDashboard1 />} />
        <Route path="/custom-hook" element={<AuthCustomhook />} />
        <Route
          path="/profile1"
          element={<AuthProfile1 name={"sakir"} role={"Developer"} />}
        />
      </Routes>
    </div>
  );
};

export default App;
