"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingCart, Menu } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <Image
            src="/Images/logo/loggo.jpeg"
            alt="Logo"
            width={50}
            height={50}
            className="rounded-full object-cover"
          />

          <h1 className="text-white font-extrabold text-2xl">
            Juice<span className="text-orange-400">Bar</span>
          </h1>

        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-white font-medium">

          <a href="#" className="hover:text-orange-400 transition">
            Home
          </a>

          <a href="#products" className="hover:text-orange-400 transition">
            Products
          </a>

          <a href="#about" className="hover:text-orange-400 transition">
            About
          </a>

          <a href="#faq" className="hover:text-orange-400 transition">
            FAQ
          </a>

        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Cart */}
          <button className="relative bg-orange-500 hover:bg-orange-600 transition p-3 rounded-full text-white">

            <ShoppingCart size={22} />

            <span className="absolute -top-2 -right-2 bg-white text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              0
            </span>

          </button>

          {/* Mobile Menu */}
         <button
  onClick={() => setMenuOpen(!menuOpen)}
  className="md:hidden text-white"
>

  <Menu size={30} />

</button>

        </div>

      </div>
{/* Mobile Menu */}
{menuOpen && (

  <div className="md:hidden bg-[#081229] border-t border-white/10 px-6 py-6">

    <div className="flex flex-col gap-6 text-white text-lg font-medium">

      <a
        href="#home"
        onClick={() => setMenuOpen(false)}
        className="hover:text-green-400 transition"
      >
        Home
      </a>

      <a
        href="#products"
        onClick={() => setMenuOpen(false)}
        className="hover:text-green-400 transition"
      >
        Products
      </a>

      <a
        href="#about"
        onClick={() => setMenuOpen(false)}
        className="hover:text-green-400 transition"
      >
        About
      </a>

      <a
        href="#faq"
        onClick={() => setMenuOpen(false)}
        className="hover:text-green-400 transition"
      >
        FAQ
      </a>

    </div>

  </div>

)}
    </header>
  );
}