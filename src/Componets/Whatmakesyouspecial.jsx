import React from "react";
import f1 from "../assets/f1.png";
import bike from "../assets/bike.png";
import whatspecial from "../assets/whatspecial.mp4";
import swiggy from "../assets/swiggy.png";
import zomato from "../assets/zomato.png";

const Whatmakesyouspecial = () => {
  return (
    <section className="w-full bg-[#f4ede5] overflow-hidden py-10 lg:py-0">
      
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-[#efe7dc] shadow-lg relative">

        {/* LEFT SIDE VIDEO */}
      {/* LEFT SIDE VIDEO */}
<div className="relative w-full h-[500px] lg:h-auto">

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
  <div className="absolute top-8 right-[-72px] z-20 hidden lg:flex items-center justify-center w-32 h-32 xl:w-36 xl:h-36 rounded-full">
    <img
      src={f1}
      alt="badge"
      className="w-24 xl:w-28 object-contain"
    />
  </div>
</div>

        {/* RIGHT SIDE CONTENT */}
        <div className="relative px-6 sm:px-10 lg:px-16 xl:px-24 py-14 lg:py-24 text-center">

          {/* TOP TAG */}
          <div className="inline-flex items-center gap-2 border border-[#FF6565] rounded-full px-5 py-2 backdrop-blur-sm mb-6">
            <span className="text-sm font-bold text-heading-color font-subheading">
              Made with love just for you
            </span>

            <span className="text-red-500">❤</span>
          </div>

          {/* HEADING */}
          <h1 className="text-[#3d2a1f] text-4xl sm:text-5xl lg:text-[64px] leading-tight font-heading font-black mb-6">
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
          <div className="mx-auto max-w-96 bg-[#f5e6d9] rounded-2xl px-5 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-center gap-5 shadow-sm">

            {/* ICON */}
            <div className="w-14 h-14 rounded-2xl bg-[#ffe2cc] flex items-center justify-center shrink-0">
              <img
                src={bike}
                alt="bike"
                className="w-8 h-8 object-contain"
              />
            </div>

            {/* TEXT + LOGOS */}
            <div className="text-center sm:text-left">
              
              <h4 className="font-bold text-[#3d2a1f] text-lg">
                Delivered fresh and fast on
              </h4>

              <div className="flex items-center justify-center sm:justify-start gap-4 mt-3">

                <img
                  src={swiggy}
                  alt="Swiggy"
                  className="h-8 w-auto object-contain"
                />

                <div className="w-[1px] h-6 bg-gray-300"></div>

                <img
                  src={zomato}
                  alt="Zomato"
                  className="h-8 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* BUTTON */}
          <div className="mt-10 flex justify-center">
            
            <div className="flex items-center border border-[#00B2DA] p-1 rounded-xl">
              
              <button className="flex items-center gap-2 rounded-xl border border-cyan-300 bg-cyan-500 px-5 md:px-6 py-3 text-sm font-medium text-white shadow-md transition hover:bg-cyan-600">
                Explore Menu
                <span className="text-lg">→</span>
              </button>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Whatmakesyouspecial;