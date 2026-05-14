import React, { useState } from "react";
import logo from "../src/assets/mainLogo.webp";
import { Menu, X } from "lucide-react";
import Icons from "./assets/Common/Icons";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full">
      <div className="relative  **:  bg-[#FFFFFF3D]  px-6 md:px-32 py-3 overflow-hidden">
        <div className="w-full max-w-7xl    relative mx-auto flex items-center justify-between ">
          {/* LEFT - LOGO */}
          <div className="relative z-10 flex items-center">
            <img
              src={logo}
              alt="Logo"
              className="h-14 sm:h-16 lg:h-20 object-contain"
            />
          </div>

          {/* DESKTOP MENU */}
          <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-black">
            <a href="#home" className="hover:text-cyan-600 transition">
              Home
            </a>

            <a href="#about" className="hover:text-cyan-600 transition">
              About TDC
            </a>

            <a href="#menu" className="hover:text-cyan-600 transition">
              Menu
            </a>

            <a href="#bestseller" className="hover:text-cyan-600 transition">
              Bestsellers
            </a>

            <a href="#social" className="hover:text-cyan-600 transition">
              Social Media
            </a>
          </nav>

          {/* RIGHT SECTION */}
          <div className="relative z-10 flex items-center gap-3">
            {/* DESKTOP BUTTON */}
            <div className="hidden sm:flex items-center border border-button-color p-1 rounded-xl">
              <button className="flex items-center gap-2 rounded-xl border border-cyan-300 bg-cyan-500 px-4 lg:px-6 py-2 lg:py-3 text-xs sm:text-sm font-medium text-white shadow-md transition ">
                <span className="text-lg font-subheading font-bold">Explore Menu</span>
                <Icons.Right className="" />
              </button>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-gray-300 bg-white/70"
            >
              {mobileMenu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {mobileMenu && (
        <div className="lg:hidden mt-3 rounded-2xl bg-white/90 backdrop-blur-md shadow-xl p-6 flex flex-col gap-5 text-black font-medium">
          <a href="#" onClick={() => setMobileMenu(false)}>
            Home
          </a>

          <a href="#" onClick={() => setMobileMenu(false)}>
            About TDC
          </a>

          <a href="#" onClick={() => setMobileMenu(false)}>
            Menu
          </a>

          <a href="#" onClick={() => setMobileMenu(false)}>
            Bestsellers
          </a>

          <a href="#" onClick={() => setMobileMenu(false)}>
            Social Media
          </a>

          <button className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-medium text-white">
            Explore Menu →
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
