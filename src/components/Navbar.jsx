import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import itsLogo from "../assets/logoo.jpeg"; // Make sure your logo is here

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isMobileLoginOpen, setIsMobileLoginOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50 border-b border-gray-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img
                src={itsLogo}
                alt="ITS Lanka Logo"
                className="h-10 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-10 items-center text-sm font-medium text-gray-800">
            <NavItem to="/" label="Home" />
            <NavItem to="/about" label="About Us" />
            <NavItem to="/services" label="Services" />
            <NavItem to="/contact" label="Contact" />

            {/* Login Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsLoginOpen(!isLoginOpen)}
                className="text-gray-700 hover:text-[#991B1B] flex items-center gap-1 transition-colors duration-200"
              >
                Login <ChevronDown size={18} />
              </button>

              {isLoginOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-md shadow-md border z-50">
                  <DropdownItem to="/login-client" label="Client Login" />
                  <DropdownItem to="/login-staff" label="Staff Login" />
                </div>
              )}
            </div>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-[#991B1B]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4 pt-2 shadow-md border-t border-gray-200 space-y-3">
          <NavItem to="/" label="Home" />
          <NavItem to="/about" label="About Us" />
          <NavItem to="/services" label="Services" />
          <NavItem to="/contact" label="Contact" />

          {/* Mobile Login Accordion */}
          <button
            onClick={() => setIsMobileLoginOpen(!isMobileLoginOpen)}
            className="flex items-center justify-between w-full text-gray-700 hover:text-[#991B1B] font-medium transition-colors"
          >
            <span>Login</span>
            <ChevronRight
              size={18}
              className={`transition-transform ${isMobileLoginOpen ? "rotate-90" : ""}`}
            />
          </button>

          {isMobileLoginOpen && (
            <div className="ml-4 space-y-2 text-sm">
              <NavItem to="/login-client" label="Client Login" />
              <NavItem to="/login-staff" label="Staff Login" />
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

const NavItem = ({ to, label }) => (
  <Link
    to={to}
    className="block hover:text-[#991B1B] text-gray-700 transition duration-200"
  >
    {label}
  </Link>
);

const DropdownItem = ({ to, label }) => (
  <Link
    to={to}
    className="block px-4 py-2 hover:bg-gray-100 text-gray-700 transition duration-200"
  >
    {label}
  </Link>
);

export default Navbar;
