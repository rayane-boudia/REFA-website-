import React from "react";
import { Link } from "react-scroll";
import { COLORS, LINKS } from "../config/constants";

// logos
import logoLight from "../assets/images/LOGO-REFA-WHITE-BG.png";
import logoDark from "../assets/images/LOGO-REFA-BG.png";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav
      className="fixed w-full z-50 shadow-md transition-colors duration-500"
      style={{ backgroundColor: darkMode ? COLORS.primaryDark : "#ffffff" }}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo avec scale dynamique */}
        <div className="overflow-hidden rounded-full">
          <img
            src={darkMode ? logoLight : logoDark}
            alt="REFA Logo"
            className="
              h-16 md:h-20 lg:h-24
              transform scale-110
              transition-transform duration-700 ease-in-out
              hover:scale-125
            "
          />
        </div>

        {/* Liens */}
        <div className="flex items-center gap-6">
          <ul className="flex gap-6">
            {LINKS.map((link) => (
              <li
                key={link.id}
                className="cursor-pointer transition-all duration-300 font-medium"
                style={{ color: darkMode ? COLORS.textLight : COLORS.primary }}
              >
                <Link to={link.id} smooth={true} duration={700}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Toggle dark mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="ml-4 p-2 rounded border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
