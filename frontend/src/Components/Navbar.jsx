import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ token, setToken }) => {
  const navigate = useNavigate();

  const handleCreateRecipe = () => {
    if (token) {
      navigate("/createrecipe"); // use your actual route
    } else {
      navigate("/login", { state: { from: "/createrecipe" } });
    }
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-black flex items-center gap-2"
        >
          Recipe Hub
        </Link>

        {/* Links */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="text-black hover:text-orange-500">
            Home
          </Link>
          <Link to="/category/indian" className="text-black hover:text-orange-500">
            Categories
          </Link>
          <Link to="/protected" className="text-black hover:text-orange-500">
            
          </Link>
        </div>

        {/* Buttons Section */}
        <div className="flex items-center gap-3">
          {/* Create Recipe Button */}
          <button
            onClick={handleCreateRecipe}
            className="px-4 py-2 rounded-full border border-green-500 text-green-600 font-semibold bg-white hover:bg-green-500 hover:text-white transition"
          >
             Create Recipe
          </button>

          {/* Login / Logout */}
          {token ? (
            <button
              onClick={() => setToken(null)}
              className="px-4 py-2 rounded-full border border-red-500 text-red-500 font-semibold bg-white hover:bg-red-500 hover:text-white transition"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 rounded-full border border-black text-black font-semibold bg-white hover:bg-black hover:text-white transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
