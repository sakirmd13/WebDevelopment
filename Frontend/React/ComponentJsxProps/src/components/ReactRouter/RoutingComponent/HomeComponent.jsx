import React from "react";

const HomeComponent = () => {
  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-md border border-slate-200">
        <div className="border-b border-slate-200 pb-4 mb-6">
          <h1 className="text-2xl font-bold text-slate-800">Home</h1>
        </div>

        <p className="text-slate-600 leading-relaxed">
          Welcome to the home page. Use the navigation bar above to explore products, learn more about us, or log in to your dashboard.
        </p>
      </div>
    </div>
  );
};

export default HomeComponent;
