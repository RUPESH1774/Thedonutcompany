import React from "react";
import logos from "../src/assets/FLogo.webp";
import Icons from "../src/assets/Common/Icons";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="w-full bg-heading-color">
      <div className=" text-white space-y-5 py-7 px-4 sm:px-6 lg:px-5 2xl:max-w-6xl mx-auto">
        <div className="w-full text-center">
          <aside className="flex flex-col lg:flex-row justify-center  items-center gap-8 lg:gap-x-64 py-5">
            <div className="space-y-2">
              <img src={logos} alt="Logo" />
              <p className="font-subheading text-sm font-normal text-white">
                Fresh donuts, bomboloni, and cookies, just a tap away.
              </p>
            </div>
            <div className="flex flex-col lg:flex-row justify-center gap-4 sm:gap-6 lg:gap-16 font-bold text-lg sm:text-xl lg:text-2xl font-heading text-center">
              <Link to={"/"}>
                <h4>Home</h4>
              </Link>
              <Link to={"/about"}>
                <h4>About TDC</h4>
              </Link>
              <Link to={"/menu"}>
                <h4>Menu</h4>
              </Link>
              <Link to={"/contact"}>
                <h4>Contact</h4>
              </Link>
            </div>
          </aside>
        </div>
        <aside className="flex flex-col lg:flex-row justify-evenly  items-center lg:items-start gap-14 lg:gap-1 text-center">
          <div className="text-center space-y-2 w-full lg:w-auto">
            <h3 className="font-subheading font-bold text-lg">Address</h3>

            <p className="max-w-xs mx-auto font-subheading text-sm font-normal leading-6">
              Shop #2, Amrapali building, Baner Rd, Baner Bio-Diversity Park,
              Baner, Pune, Maharashtra, Pune, Maharashtra 411045
            </p>
          </div>

          <div className="text-center space-y-4 w-full lg:w-auto">
            <h3 className="font-subheading font-bold text-lg">Opening Hours</h3>

            <p className="font-subheading text-sm font-normal">
              12PM – 10PM &nbsp; &nbsp; Tue to Sun
            </p>
          </div>

          <div className="text-center space-y-2 w-full lg:w-auto">
            <h3 className="font-subheading font-bold text-lg">
              Factory Address
            </h3>

            <p className="max-w-xs  mx-auto font-subheading text-sm font-normal leading-6">
              The Donut Company, 135/1, Dalvi Industrial Estate, Dalviwadi, Near
              Nanded phata, Sinhgad road, Dhayari, Pune 411041
            </p>
          </div>
        </aside>
        <aside>
          <div className="text-center space-y-2 w-full lg:w-auto">
            <h3 className="font-subheading font-bold text-lg">Contact</h3>

            <p className="max-w-sm mx-auto font-subheading text-sm font-normal leading-6">
              +91 83838 54043
            </p>
          </div>
        </aside>
        {/* <div className="border border-button-colors rounded-full p-2 cursor-pointer hover:scale-110 transition-all duration-300">
                <a
                  href="https://www.youtube.com/@tdcdonuts"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icons.Youtube className="text-2xl" />
                </a>
              </div> */}
        <div className="flex justify-center flex-wrap gap-6 mt-10">
          <div className="border border-button-colors rounded-full p-2 cursor-pointer hover:scale-110 transition-all duration-300">
            <a
              href="https://www.facebook.com/tdcdonuts/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icons.Facebook className="text-2xl" />
            </a>
          </div>

          <div className="border border-button-colors rounded-full p-2 cursor-pointer hover:scale-110 transition-all duration-300">
            <a
              href="https://twitter.com/tdcdonuts"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icons.Twitter className="text-2xl" />
            </a>
          </div>

          <div className="border border-button-colors rounded-full p-2 cursor-pointer hover:scale-110 transition-all duration-300">
            <a
              href="https://www.instagram.com/tdcdonuts/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icons.instagram className="text-2xl" />
            </a>
          </div>
        </div>
        <div className="flex items-center justify-center px-2 mt-10">
          <div className="bg-body-color px-4 sm:px-6 py-2 text-heading-color rounded-full text-center">
            <p className="text-xs sm:text-sm md:text-base">
              <span className="text-lg font-subheading font-normal text-heading-color">
                &copy;
              </span>{" "}
              2026 The Donut Company (TDC). All rights reserved.
            </p>
          </div>
        </div>
        <p className="font-subheading text-center text-lg capitalize font-bold mt-6">
           Thoughtfully Curated & Marketed By {" "}
          <a
            href="https://www.osumare.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold font-subheading underline"
          >
            Osumare
          </a>
        </p>
      </div>
    </div>
  );
};

export default Footer;
