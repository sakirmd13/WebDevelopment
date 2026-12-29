import React from "react";
import HigherOrderComponent from "./Components/HOC/HigherOrderComponent";
import { AuthDashboard } from "./Components/HOC/Dashboard";
import Navbar from "./Components/HOC/Navbar";
import { Route, Routes } from "react-router";
import { AuthProfile } from "./Components/HOC/Profile";

const App = () => {
  return (
    <div>
      {/* <HigherOrderComponent />
      <AuthDashboard /> */}
      <Navbar />
      <Routes>
        <Route path="/" element={<p>Home</p>} />
        <Route path="/dashboard" element={<AuthDashboard />} />
        <Route path="/profile" element={<AuthProfile />} />
      </Routes>
    </div>
  );
};

export default App;
