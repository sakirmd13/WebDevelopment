import React from "react";
import {Link } from "react-router-dom"
const Navbar = () => {
  return (
    <header className="sticky top-0 z-10 bg-card/95 backdrop-blur-sm border-b border-border shadow-xs">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          to="/"
          className="font-serif text-2xl font-bold tracking-tight text-accent hover:text-accent-hover transition-colors"
        >
          RecipeFinder
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="font-sans text-sm font-medium text-text hover:text-accent transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-accent after:rounded-full"
          >
            Home
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
