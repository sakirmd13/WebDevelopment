import React from "react";

const DasbordComponent = () => {
  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-md border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
          <h1 className="text-2xl font-bold text-slate-800">DashBord</h1>
          <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            Active Session
          </span>
        </div>

        <p className="text-slate-600">
          Welcome to your dashboard! You have successfully logged in.
        </p>
      </div>
    </div>
  );
};

export default DasbordComponent;
