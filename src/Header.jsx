import React, { useEffect, useRef, useState } from "react";
import logo from "../src/assets/mainLogo.webp";
import { Menu, X } from "lucide-react";
import Icons from "./assets/Common/Icons";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activenav, setActivenav] = useState("home");
  // const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      // NAV ACTIVE SECTION
      const sections = ["home", "about", "menu", "contact"];

      sections.forEach((id) => {
        const element = document.getElementById(id);

        if (element) {
          const rect = element.getBoundingClientRect();

          if (rect.top <= 200 && rect.bottom >= 200) {
            setActivenav(id);
          }
        }
      });

      // NAVBAR BACKGROUND CHANGE
      // if (window.scrollY > 50) {
      //   setIsScrolled(true);
      // } else {
      //   setIsScrolled(false);
      // }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header
      className={` top-0 left-0 z-50 w-full transition-all duration-300 `}
    >
      {" "}
      <div className="relative  **:   px-6 lg:px-16 py-3 overflow-hidden">
        <div className="w-full max-w-6xl  bg-white/20  relative mx-auto flex items-center justify-between ">
          {/* LEFT - LOGO */}
          <Link to={"/"}>
            <div className="relative z-10 flex items-center">
              <img
                src={logo}
                alt="Logo"
                className="h-14 sm:h-16 lg:h-20 object-contain"
              />
            </div>
          </Link>
          {/* DESKTOP MENU */}
          <nav className="hidden lg:flex items-center gap-8 text-[15px]  font-subheading text-lg font-bold">
            <Link
              to="/"
              className={` text-lg  font-bold font-subheading
                ${location.pathname === "/"
                  ? "text-button-colors font-bold"
                  : "text-text-color"} `
              }
              onClick={()=>{
                  window.scrollTo(0, 0);
              }}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={` text-lg  font-bold font-subheading
                ${location.pathname === "/about"
                  ? "text-button-colors font-bold"
                  : "text-text-color" }`
                  }
               onClick={()=>{
                  window.scrollTo(0, 0);
              }}
            >
              About TDC
            </Link>
            <Link
              to="/menu"
              className={` text-lg  font-bold font-subheading
                ${location.pathname === "/menu"
                  ? "text-button-colors font-bold"
                  : "text-text-color"
              }`}
               onClick={()=>{
                  window.scrollTo(0, 0);
              }}
            >
              Menu
            </Link>

            <Link
              to="/contact"
              className={` text-lg  font-bold font-subheading
                ${location.pathname === "/contact"
                  ? "text-button-colors font-bold"
                  : "text-text-color"
              }`}
               onClick={()=>{
                  window.scrollTo(0, 0);
              }}
            >
              Contact
            </Link>
          </nav>

          {/* RIGHT SECTION */}
          <div className="relative z-10 flex items-center gap-3">
            {/* DESKTOP BUTTON */}
            <div className="hidden lg:flex items-center border border-button-color p-1 rounded-xl">
              <Link to={'/menu'}>
              <button className=" cursor-pointer flex items-center gap-2 rounded-xl bg-cyan-500 px-4 lg:px-6 py-2 lg:py-3 text-xs sm:text-sm font-medium text-white transition ">
                <div className="flex items-center gap-2 hover:scale-105">
                  <span className="text-lg font-subheading font-bold ">
                    Explore Menu
                  </span>
                  <Icons.Right className="" />
                </div>
              </button>
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="lg:hidden flex items-center justify-center w-16 h-10 rounded-lg border border-gray-300 bg-white/70 cursor-pointer"
            >
              {mobileMenu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
      {/* MOBILE MENU */}
      {mobileMenu && (
        <div className="lg:hidden mt-3 rounded-2xl bg-white/20 backdrop-blur-md shadow-xl p-6 flex flex-col gap-5 text-black font-medium">
          <Link to={"/"} onClick={() =>{ setMobileMenu(false),window.scroll(0,0)}}>
            Home
          </Link>

          <Link to={"/about"} onClick={() =>{ setMobileMenu(false),window.scrollTo(0, 0);}}>
            About TDC
          </Link>

          <Link to={"/menu"} onClick={() => {setMobileMenu(false), window.scrollTo(0, 0);}}>
            Menu
          </Link>

          <Link to={"/contact"} onClick={() => {setMobileMenu(false),window.scrollTo(0, 0);}}>
            Contact
          </Link>
          <Link to={'/menu'}>
          <button className="  mt-2 flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-medium text-white cursor-pointer w-full">
            <div className="flex items-center gap-2 hover:scale-105">
              <span className="text-lg font-subheading font-bold ">
                Explore Menu
              </span>
              <Icons.Right className="" />
            </div>
          </button>
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
