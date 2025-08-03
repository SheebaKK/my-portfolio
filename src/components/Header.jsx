import React from "react";

function Header() {
  return (
    <header className="bg-gray-800 text-white flex justify-between items-center px-6 py-4 sticky top-0 z-50 shadow-md">
      {/* Logo + Title */}
      <a href="#home" className="flex items-center gap-3 group">
        {/* Light and Dark Logos */}
        <img
          src="/x_profile.jpg"             // Light mode logo
          alt="Logo"
          className="h-10 w-10 object-contain group-hover:scale-110 transition duration-300"
        />
        <span className="text-xl font-bold group-hover:text-blue-400 transition">Sheeba's Portfolio</span>
      </a>

      {/* Navigation Menu */}
      <nav>
        <ul className="flex gap-6 text-lg">
          <li><a href="#home" className="hover:text-blue-400">Home</a></li>
          <li><a href="#about" className="hover:text-blue-400">About</a></li>
          <li><a href="#projects" className="hover:text-blue-400">Projects</a></li>
          <li><a href="#services" className="hover:text-blue-400">Services</a></li>
          <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
