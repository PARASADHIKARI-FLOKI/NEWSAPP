import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-bold text-blue-400 cursor-pointer">
          FlokiNews
        </h1>

        {/* Links */}
        <div className="space-x-8 flex items-center">
          <Link
            to="/"
            className="relative group font-medium hover:text-blue-400 transition duration-300"
          >
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full"></span>
          </Link>
          <Link
            to="/about"
            className="relative group font-medium hover:text-blue-400 transition duration-300"
          >
            About
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full"></span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;