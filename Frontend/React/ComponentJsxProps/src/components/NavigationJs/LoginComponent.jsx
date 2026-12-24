import React from "react";
import { Navigate, useNavigate } from "react-router-dom";

const LoginComponent = () => {
  // Step 1: useNavigate hook ko call kar rahe hain.
  // Isse hum JavaScript function ke through route change kar sakte hain.
  const navigate = useNavigate();

  // Step 2: Login form submit hone par ye function chalega.
  function handleLogin(e) {
    // Step 3: Form submit hone par browser ki default reload activity rokna.
    e.preventDefault();

    // Step 4: Console mein Login print hoga.
    console.log("Login");

    // Step 5: User ko Dashboard route par navigate kar denge.
    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-md border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">
          Welcome Back
        </h2>

        {/* Step 6: Form submit hone par handleLogin execute hoga. */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Step 7: Username input field */}
          <input
            type="text"
            name="username"
            placeholder="Enter username"
            className="w-full px-4 py-2.5 text-slate-700 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />

          {/* Step 8: Button click karne par form submit hoga. */}
          <button
            type="submit"
            className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-lg shadow-sm transition cursor-pointer"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginComponent;
