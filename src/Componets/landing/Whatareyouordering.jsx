import React, { useEffect, useRef } from "react";
import banner from "../../assets/background.webp";
import eggless from "../../assets/Aclean.webp";
import zero from "../../assets/landing2.svg";
import freshmade from "../../assets/landing.svg";
import heart from "../../assets/heart.gif";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const Whatareyouordering = () => {
  gsap.registerPlugin(ScrollTrigger);
  const boxref = useRef();
  const home = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      boxref.current,
      {
        x: -200,
        opacity: 0,
        delay: 1,
        duration: 2,
      },
      {
        x: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: boxref.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);
  return (
    <>
      <section
        className="
    h-[100vh]
    w-full
    flex
    py-28
    px-6
    md:px-32
    bg-cover
    bg-no-repeat
    lg:bg-[position:center_-100px]
    bg-[position:70%_center]

  "
        style={{
          backgroundImage: `url(${banner})`,
        }}
        id="home"
        ref={home}
      >
        <div
          ref={boxref}
          className="w-full  mx-auto flex justify-start  items-center max-w-6xl"
        >
          <div className="max-w-xl xl:max-w-2xl ">
            {/* Tag */}
            <div className="inline-flex items-start gap-2 border border-button-colors rounded-full px-3 md:px-6 py-2  backdrop-blur-sm mb-6 mt-5 sm:mt-0">
              <span className=" text-sm md:text-lg font-bold text-heading-color font-subheading capitalize">
                Sweet Treats, Delivered Fresh
              </span>
              <span className="">
                <img src={heart} alt="Heart" className="w-6 h-6" />
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-heading-color text-4xl md:text-5xl lg:text-[64px] leading-tight font-black mb-6 font-heading capitalize">
              So... What Are You <br />
              Ordering Today?
            </h1>

            {/* Description */}
            <p className="text-heading-color text-sm md:text-lg font-medium lg:text-xl font-subheading leading-8 mb-8">
              Craving something sweet? Indulge in melt-in-your-mouth donuts,
              rich cream-filled bomboloni, and warm, freshly baked cookies from
              Honest Breads, delivered right to your door.
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-7  bg-bg-color backdrop-blur-md rounded-xl p-5 w-fit">
              <div className="flex items-center gap-2">
                <img
                  src={freshmade}
                  alt=""
                  className="w-8 h-8 object-contain"
                />
                <span className=" text-sm md:text-base font-semibold font-subheading text-heading-color capitalize">
                  Freshly Made, Daily!
                </span>
              </div>

              <div className="flex items-center gap-2">
                <img src={eggless} alt="" className="w-8 h-8 object-contain" />
                <span className="text-sm md:text-base font-semibold font-subheading text-heading-color capitalize">
                  Honest Ingredients
                </span>
              </div>

              <div className="flex items-center gap-2">
                <img src={zero} alt="" className="w-8 h-8 object-contain" />
                <span className="text-sm md:text-base font-semibold font-subheading text-heading-color capitalize">
                  Authentic Taste
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Whatareyouordering;
