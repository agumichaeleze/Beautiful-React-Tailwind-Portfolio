import React, { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import pic from "./assets/mike-pic.jpg";

function Navbar() {
  const navItems = [
    { name: "Hero", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
    { name: "Skills", href: "#skills" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // load stored theme
  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      localStorage.setItem("theme", "light");
      document.documentElement.classList.remove("dark");
      setIsDarkMode(false);
    } else {
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    }
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsOpen(false);
  };

  return (
    <nav className="  p-5 flex justify-between  items-center mx-auto px-20 py-8
      bg-white dark:bg-gray-900 sticky top-0 z-20 shadow text-gray-900 dark:text-gray-100 transition-colors duration-500">
      
      {/* logo */}
      <div className="flex items-center space-x-2">
        <img
          src={pic}
          alt="icon"
          className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700"
        />
        <h2 className="font-bold text-lg">My Site</h2>
      </div>

      {/* desktop menu */}
      <ul className="hidden md:flex space-x-6 items-center justify-between ">
        {navItems.map((navItem, index) => (
          <li key={index}>
            <a
              href={navItem.href}
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
              onClick={(e) => handleNavClick(e, navItem.href)}
            >
              {navItem.name}
            </a>
          </li>
        ))}

        {/* theme toggle button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          {isDarkMode ? (
            <Sun className="h-6 w-6 text-yellow-400" />
          ) : (
            <Moon className="h-6 w-6 text-blue-500" />
          )}
        </button>
      </ul>

      {/* mobile toggle button */}
      <button
        className="md:hidden text-2xl focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "✖" : "☰"}
      </button>

      {/* mobile menu */}
      {isOpen && (
        <ul className="absolute top-16 left-0 w-full bg-white dark:bg-gray-900 flex flex-col items-center space-y-4 py-6 shadow-md md:hidden transition-colors duration-500">
          {navItems.map((navItem, index) => (
            <li key={index}>
              <a
                href={navItem.href}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {navItem.name}
              </a>
            </li>
          ))}

          {/* theme toggle inside mobile menu */}
          <li>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              {isDarkMode ? (
                <Sun className="h-6 w-6 text-yellow-400" />
              ) : (
                <Moon className="h-6 w-6 text-blue-500" />
              )}
            </button>
          </li>
        </ul>
      )}
    </nav>
  );
}

export default Navbar;
