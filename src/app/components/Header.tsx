"use client"
import Link from "next/link";
import React, { useState } from 'react';

// You can use a dedicated logo image or just text for the logo
const AppLogo = () => (
  <div className="flex items-center space-x-2">
    {/* Simple Globe Icon for the logo */}
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-blue-400">
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
      <path d="M2 12h20"></path>
    </svg>
    <span className="text-xl font-bold text-white">AQITracker</span>
  </div>
);

function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // State to control mobile menu visibility

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-gray-900 p-4 shadow-md font-inter">
      <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap">
        {/* Left Section: Logo */}
        <div className="flex-shrink-0">
          <Link href="/"> <AppLogo /> </Link>
        </div>

        {/* Middle Section: Navigation Links (hidden on small screens, shown as menu later if needed) */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-300 hover:text-white transition duration-300 px-3 py-2 rounded-md font-medium">Dashboard</a>
          <a href="#" className="text-gray-300 hover:text-white transition duration-300 px-3 py-2 rounded-md font-medium">Locations</a>
          <a href="#" className="text-gray-300 hover:text-white transition duration-300 px-3 py-2 rounded-md font-medium">About Us</a>
        </div>

        {/* Right Section: Login/Signup Buttons for desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <Link href="/Login" className="text-gray-300 hover:text-white transition duration-300 px-3 py-2 rounded-md font-medium">
            Login
          </Link>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md shadow-md transition duration-300 ease-in-out transform hover:scale-105">
            Sign Up
          </button>
        </div>

        {/* Mobile menu button (Hamburger icon) */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            type="button"
            className="text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            aria-controls="mobile-menu"
            aria-expanded={isOpen ? "true" : "false"}
          >
            <span className="sr-only">Open main menu</span>
            {/* Hamburger icon when menu is closed */}
            {!isOpen ? (
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            ) : (
              // X icon when menu is open
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden mt-2" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Dashboard</a>
            <a href="#" className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Locations</a>
            <a href="#" className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">About Us</a>
            <div className="border-t border-gray-700 my-2"></div> {/* Separator */}
            <button className="text-gray-300 hover:bg-gray-700 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium">
              Login
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md shadow-md transition duration-300 ease-in-out transform hover:scale-105 w-full text-left">
              Sign Up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
