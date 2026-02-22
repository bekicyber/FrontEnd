import React, { useState } from "react";
import Logo from "./assets/Logo.png";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const handleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="cursor-pointer">
          <img src={Logo} alt="Logo" className="h-10 w-auto" />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-600 font-medium">
          <a href="#courses" className="hover:text-orange-500 transition">
            Courses
          </a>
          <a href="#about" className="hover:text-orange-500 transition">
            About
          </a>
          <a href="#contact" className="hover:text-orange-500 transition">
            Contact
          </a>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-orange-500 font-medium hover:underline">
            Sign in
          </button>
          <button className="bg-orange-600 hover:bg-orange-500 text-white px-5 py-2 rounded-lg transition">
            Enroll Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={handleMenu} className="cursor-pointer">
            {showMenu ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {showMenu && (
        <div className="md:hidden bg-white shadow-lg px-6 py-6 space-y-6">
          <div className="flex flex-col gap-4 text-gray-700 text-lg font-medium">
            <a
              href="#courses"
              onClick={handleMenu}
              className="hover:text-orange-500"
            >
              Courses
            </a>
            <a
              href="#about"
              onClick={handleMenu}
              className="hover:text-orange-500"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={handleMenu}
              className="hover:text-orange-500"
            >
              Contact
            </a>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t">
            <button className="bg-orange-600 hover:bg-orange-700 text-white py-2 rounded-lg">
              Sign in
            </button>
            <button className="bg-orange-600 hover:bg-orange-600 text-white py-2 rounded-lg">
              Enroll Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
