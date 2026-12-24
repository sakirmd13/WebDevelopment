import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border border-slate-200 text-center">
        <img
          src="https://www.gstatic.com/youtube/src/web/htdocs/img/monkey.png"
          alt="Page not found"
          className="w-40 h-auto mx-auto mb-6 object-contain"
        />

        <span className="inline-block text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-2">
          404 Error
        </span>

        <h1 className="text-2xl font-bold text-slate-800 mb-2">
          Page Not Found
        </h1>

        <p className="text-slate-600 text-sm mb-6">
          Sorry, the page you are looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-block w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-lg shadow-sm transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
