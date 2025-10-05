import React from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { RiAdminLine } from "react-icons/ri"; // New logo icon

const Header = ({ darkMode, toggleDarkMode, toggleSidebar }) => {
  return (
    <nav className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm dark:bg-gray-900/80 dark:border-gray-700 transition-colors duration-300">
      <div className="px-4 py-3 lg:px-6">
        <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center">
            {/* Mobile Menu */}
            <button
              onClick={toggleSidebar}
              className="inline-flex items-center p-2 text-gray-600 rounded-lg sm:hidden 
              hover:bg-violet-100 focus:outline-none focus:ring-2 focus:ring-violet-300 
              dark:text-gray-300 dark:hover:bg-gray-700 dark:focus:ring-violet-600 transition-colors"
            >
              <HiOutlineMenuAlt2 className="text-2xl" />
            </button>

            {/* Logo */}
            <a href="#" className="flex items-center gap-2 ms-2 md:me-24">
              <RiAdminLine className="h-7 w-7 text-green-500" />
              <span className="self-center text-xl font-bold tracking-wide sm:text-2xl whitespace-nowrap dark:text-white">
                AdminDash
              </span>
            </a>
          </div>

          {/* Right Section */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-violet-100 hover:text-violet-600 
            dark:bg-gray-700 dark:text-yellow-300 dark:hover:bg-gray-600 transition-colors duration-300"
          >
            {darkMode ? <FaSun className="text-lg" /> : <FaMoon className="text-lg" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
