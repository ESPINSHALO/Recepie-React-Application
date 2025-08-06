import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-500 p-4 text-white text-center">
      <Link to="/" className="text-xl font-bold">Recipe Platform</Link>
    </nav>
  );
};

export default Navbar;