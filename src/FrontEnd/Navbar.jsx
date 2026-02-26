import React, { useState } from "react";
import Logo from "../FrontEnd/assets/Logo.png";
import { Menu, X } from "lucide-react";
import About from "./About";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  const handleMenu = () => {
    setShowMenu(!showMenu);
  };
  return (
    <nav className="fixed w-full py-3 px-8 bg-white shadow-md z-50">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div>
          <img src={Logo} alt="Logo" className="cursor-pointer" />
        </div>

        {/* Desktop Links  */}

        {/* middle */}
        <div className="hidden sm:flex items-center gap-5">
          <Link to="/course" href="#course" className="hover:text-orange-500">
            Course
          </Link>
          <Link to="/about" href="#About" className="hover:text-orange-500">
            About
          </Link>
          <Link to="/contact" href="#contact" className="hover:text-orange-500">
            Contact
          </Link>
        </div>

        {/* buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => navigate("/signin")}
            className="text-orange-600 font-medium cursor-pointer"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate("/Register")}
            className="bg-orange-600 text-white font-medium px-2 py-2 rounded-md cursor-pointer"
          >
            Enroll Now
          </button>
        </div>

        {/* menu icons  */}

        <div className="sm:hidden flex items-center">
          <button onClick={handleMenu}>
            {showMenu ? (
              <X className="cursor-pointer" />
            ) : (
              <Menu className="cursor-pointer" />
            )}
          </button>
        </div>
      </div>

      {showMenu && (
        <div className="sm:hidden flex flex-col items-left z-50 py-10 bg-white gap-5">
          <Link
            to="course"
            href="#course"
            className="hover:text-orange-500 font-medium text-xl"
          >
            Course
          </Link>
          <Link
            to="/about"
            href="#about"
            className="hover:text-orange-500 font-medium text-xl"
          >
            About
          </Link>
          <Link
            to="contact"
            href="#contact"
            className="hover:text-orange-500 font-medium text-xl"
          >
            Contact
          </Link>

          {/* line */}
          <div className="w-full border-t border-black mt-5"></div>

          {/* buttons */}
          <div className="flex flex-col text-left items-center gap-3">
            <button
              onClick={() => navigate("/signin")}
              className="w-[370px] bg-orange-600 hover:bg-orange-500 text-white font-medium font-medium px-2 py-2 rounded-md cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/Register")}
              className="w-[370px] bg-orange-600 hover:bg-orange-500 text-white font-medium px-2 py-2 rounded-md cursor-pointer"
            >
              Enroll Now
            </button>
          </div>

          {/* buttons */}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
