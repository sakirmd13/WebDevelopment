import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>Home</h1>}/> 
        <Route path="*" element={<h1>Not Found</h1>}/> 
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
