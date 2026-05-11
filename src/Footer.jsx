import React from "react";
import logos from "../src/assets/FLogo.webp ";
import Icons from "../src/assets/Common/Icons";
const Footer = () => {
  return (
    <div className="w-full bg-heading-color">
    <div className=" text-white space-y-10 py-7 px-4 sm:px-6 lg:px-10 2xl:max-w-6xl mx-auto">
      <div className="w-full text-center">
        <aside className="flex flex-col lg:flex-row justify-between  items-center gap-8 lg:gap-10 py-5">
          <div>
            <img  src={logos} alt="Logo" />
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-10 font-bold text-lg sm:text-xl lg:text-2xl font-heading text-center">
          <a href="#home">
            <h4>Home</h4>
          </a>
          <a href="#menu">
            <h4>Menu</h4>
          </a>
          <a href="#bestseller">
            <h4>Bestseller</h4>
          </a>
          <a href="#about">
            <h4>About TDC</h4>
          </a>
          <a href="#social">
            <h4>Social Media</h4>
          </a>
        </div>
        </aside>
      </div>
      <aside className="flex flex-col lg:flex-row justify-evenly   items-center lg:items-start gap-10 lg:gap-20 text-center">
        <div className="text-center space-y-2 w-full lg:w-auto">
          <h3 className="font-subheading font-bold text-lg">Opening Hours</h3>

          <p className="font-subheading text-sm font-normal">
            12PM – 10PM &nbsp; &nbsp; Tue to Sun
          </p>
        </div>

        <div className="text-center space-y-4 w-full lg:w-auto">
          <h3 className="font-subheading font-bold text-lg">Address</h3>

          <p className="max-w-xs mx-auto font-subheading text-sm font-normal leading-6">
            Shop #2, Amrapali building, Baner Rd, Baner Bio-Diversity Park,
            Baner, Pune, Maharashtra, Pune, Maharashtra 411045
          </p>

          <div className="flex justify-center flex-wrap gap-4">
            <div className="border border-button-colors rounded-full p-2 cursor-pointer hover:scale-110 transition-all duration-300">
              <Icons.Facebook className="text-2xl" />
            </div>

            <div className="border border-button-colors rounded-full p-2 cursor-pointer hover:scale-110 transition-all duration-300">
              <Icons.Twitter className="text-2xl" />
            </div>

            <div className="border border-button-colors rounded-full p-2 cursor-pointer hover:scale-110 transition-all duration-300">
              <Icons.instagram className="text-2xl" />
            </div>

            <div className="border border-button-colors rounded-full p-2 cursor-pointer hover:scale-110 transition-all duration-300">
              <Icons.Youtube className="text-2xl" />
            </div>
          </div>
        </div>

    <div className="text-center space-y-2 w-full lg:w-auto">
          <h3 className="font-subheading font-bold text-lg">Contact</h3>

          <p className="font-subheading text-sm font-normal">+91 83838 54043</p>
        </div>
      </aside>
     <div className="flex justify-center px-2">
    <div className="bg-body-color px-4 sm:px-6 py-2 text-heading-color rounded-full text-center">
         <p className="text-xs sm:text-sm md:text-base">
            <span className="text-lg">&copy;</span> 2026 The Donut Company
            (TDC). All rights reserved.
          </p>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Footer;
