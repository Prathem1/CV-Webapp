import React, { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div className="fixed top-0 left-0 w-full z-50 shadow-lg bg-gradient-to-b from-[#6c54fc] to-[#d051fa] font-jost">
      <nav className="flex justify-between items-center px-5 h-[2.3cm]">
        {/* Logo */}
        <div
          onClick={() => window.location.reload()}
          className="cursor-pointer"
        >
          <img
            src="/images/screenshort2.png"
            alt="logo"
            className="h-12"
          />
        </div>

        {/* Hamburger Icon */}
        <div
          className="text-white text-3xl md:hidden cursor-pointer"
          onClick={toggleMenu}
        >
          {menuOpen ? "✖" : "☰"}
        </div>

        {/* Menu */}
        <ul
          className={`md:flex md:justify-end md:static absolute top-[2.3cm] left-0 w-full bg-black transition-all duration-500 ease-in-out overflow-hidden ${
            menuOpen ? "max-h-[400px]" : "max-h-0"
          } md:max-h-none md:bg-transparent`}
        >
          {/* CV Button */}
          <li className="md:ml-10 ml-5 mb-4 md:mb-0">
            {/* Mobile Button */}
            <button className="block md:hidden bg-gradient-to-r from-[#6c54fc] to-[#d051fa] text-white font-bold px-4 py-2 rounded-full shadow hover:opacity-90 transition">
              <a href="/custom-pages/Page1R index.html">Generate CV</a>
            </button>

            {/* Desktop Button */}
            <button className="hidden md:block bg-black text-white font-bold px-6 py-2.5 rounded-full shadow hover:opacity-90 transition">
              <a href="/custom-pages/Page1R index.html">Generate CV</a>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;