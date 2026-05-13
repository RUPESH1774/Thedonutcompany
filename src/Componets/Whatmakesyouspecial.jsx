import React from "react";
import f1 from "../assets/f1.webp";
import bike from "../assets/bike.webp";
import whatspecial from "../assets/whatspecial.mp4";
import swiggy from "../assets/swiggy.webp";
import zomato from "../assets/zomato.webp";
import heart from "../assets/heart.gif";
import Icons from "../assets/Common/icons";
const Whatmakesyouspecial = () => {
  return (
    <section className="w-full bg-body-color overflow-hidden  " id="about">
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg- shadow-lg relative 2xl:max-w-6xl">
        {/* LEFT SIDE VIDEO */}

        <div className="relative w-full  lg:h-auto">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={whatspecial} type="video/mp4" />
          </video>

          {/* ROUND BADGE */}
          <div className="absolute top-8 right-[-72px] z-20 hidden lg:flex items-center justify-center w-32 h-32 xl:w-36 xl:h-36 rounded-full bg-center-color">
            <div className="relative flex items-center justify-center w-36 h-36">
              {/* ROTATING TEXT */}
              <svg
                viewBox="0 0 200 200"
                className="absolute w-full h-full animate-spin-slow bg-butt rounded-full"
              >
                <defs>
                  <path
                    id="circlePath"
                    d="
          M 100,100
          m -72,0
          a 72,72 0 1,1 144,0
          a 72,72 0 1,1 -144,0
        "
                  />
                </defs>

                <text
                  fill="white"
                  fontSize="20"
                  fontWeight="600"
                  letterSpacing="2"
                >
                  <textPath href="#circlePath" startOffset="0%">
                    • Fresh batches made daily • Fresh batches made daily •
                  </textPath>
                </text>
              </svg>

              {/* CENTER ICON */}
              <div className="w-16 h-16 rounded-full bg-[#F6E4B8] flex items-center justify-center border-2 border-black z-10 text-3xl">
                <img src={f1} alt="" srcSet="" />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="relative py-10 lg:py-24 text-center pl-6 pr-10 lg:pr-34">
          {/* TOP TAG */}
          <div className="inline-flex items-center gap-2 border border-button-colors rounded-full px-5 py-2 backdrop-blur-sm mb-6">
            <span className="text-sm font-bold text-heading-color font-subheading capitalize">
              Made with love just for you
            </span>

            <span >
              <img src={heart} alt="Heart" className="w-6 h-6" />
            </span>
          </div>

          {/* HEADING */}
          <h1 className="text-heading-color text-4xl sm:text-5xl lg:text-[64px] leading-tight font-heading font-black mb-6 ">
            What makes us <br />
            special
          </h1>

          {/* DESCRIPTION */}
          <p className="text-heading-color text-lg font-medium md:text-lg font-subheading leading-8 mb-8  ">
            We don’t just make donuts, we make the kind you think about later.
            Soft, fresh, and made daily without eggs or maida. Basically, all
            the good stuff… minus the guilt.
          </p>

          {/* DELIVERY BOX */}
          <div className="mx-auto max-w-96 bg-bg-color rounded-2xl px-5 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-center gap-5 ">
            {/* ICON */}
            <div className="w-14 h-14 rounded-2xl   flex items-center justify-center shrink-0">
              <img src={bike} alt="bike" className="w-12 h-12 object-contain" />
            </div>

            {/* TEXT + LOGOS */}
            <div className="text-center sm:text-left">
              <h4 className="font-bold text-heading-color text-lg  font-HankRnd">
                Delivered fresh and fast on
              </h4>

              <div className="flex items-center justify-center sm:justify-start gap-4 mt-3">
                <a
                  href="https://www.swiggy.com/menu/880660?source=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={swiggy}
                    alt="Swiggy"
                    className="h-8 w-auto object-contain"
                  />
                </a>
                <div className="w-[1px] h-6 bg-gray-300"></div>
                <a
                  href="https://zomato.onelink.me/xqzv/fyquq7vm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={zomato}
                    alt="Zomato"
                    className="h-8 w-auto object-contain"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* BUTTON */}
          <div className="mt-10 flex justify-center cursor-pointer">
            <div className="flex items-center border border-button-color p-1 rounded-xl ">
              <button className="flex items-center gap-2 rounded-xl border border-button-color bg-button-color px-5 md:px-6 py-3 text-sm font-medium text-white shadow-md transition   ">
               <div className="hover:scale-105 flex gap-2 items-center">
                <span>Explore Menu </span>
                <Icons.Right className="text-white text-sm font-normal" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Whatmakesyouspecial;
