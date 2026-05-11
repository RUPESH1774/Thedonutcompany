import React from "react";
import banner from "../assets/banner.jpeg";
import eggless from "../assets/eggless.png";
import zero from "../assets/zero.png";
import freshmade from "../assets/freshmade.png";
const Whatareyouordering = () => {
  return (
    <>
      <section
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: "cover",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
        className="h-screen w-full flex items-center px-6 md:px-32"
        id="home"
      >
        <div className="max-w-xl text-center mt-24">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 border border-[#FF6565] rounded-full px-5 py-2  backdrop-blur-sm mb-6">
            <span className="text-sm font-bold text-heading-color font-subheading">
              Sweet Treats, Delivered Fresh
            </span>
            <span className="text-red-500">❤</span>
          </div>

          {/* Heading */}
          <h1 className="text-heading-color text-4xl sm:text-5xl lg:text-[64px] text-center md:text-[64px] leading-tight font-black mb-6 font-heading">
            So... What Are You <br />
            Ordering Today?
          </h1>

          {/* Description */}
          <p className="text-heading-color text-lg font-medium md:text-lg font-subheading leading-8 mb-8  text-center">
            Craving something sweet? From melt-in-your-mouh donuts and rich
            cream-filled desserts to freshly baked cookies — we deliver
            happiness right to your door.
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-4 bg-[#FAEBDF] backdrop-blur-md rounded-xl p-6 w-fit">
            <div className="flex items-center gap-2">
              <img src={freshmade} alt="" className="w-8 h-8 object-contain" />
              <span className="text-lg font-bold font-subheading text-heading-color">
                Freshly Made
              </span>
            </div>

            <div className="flex items-center gap-2">
              <img src={eggless} alt="" className="w-8 h-8 object-contain" />
              <span className="text-lg font-bold font-subheading text-heading-color">
                100% Eggless
              </span>
            </div>

            <div className="flex items-center gap-2">
              <img src={zero} alt="" className="w-8 h-8 object-contain" />
              <span className="text-lg font-bold font-subheading text-heading-color">
                Premium Quality
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Whatareyouordering;
