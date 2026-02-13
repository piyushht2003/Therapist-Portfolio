"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-secondary relative">
      <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">

        {/* Logo */}
        <div className="md:text-3xl lg:text-3xl text-2xl font-heading text-primary">
          Dr. Maya Reynolds
        </div>

        {/* Desktop Nav */}
        <nav className="space-x-6 md:text-xl hidden md:block text-primary">
          <a href="#" className="hover:underline">Blog</a>
          <a href="#" className="hover:underline">Connect</a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-secondary transition-all duration-300 overflow-hidden ${
          isOpen ? "max-h-40 py-4" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-end mr-7 space-y-4 text-primary text-lg">
          <a href="#" className="underline">Blog</a>
          <a href="#" className="underline">Connect</a>
        </div>
      </div>
    </header>
  );
}
