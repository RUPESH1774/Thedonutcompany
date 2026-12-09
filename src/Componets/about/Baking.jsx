import React, { useEffect, useRef } from "react";
import heart from "../../assets/Heart.gif";
import dount from "../../assets/About/donut.mp4";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import Icons from "../../assets/Common/Icons";
import icons from "../../assets/Aclean.webp";
import icons1 from "../../assets/icons1.webp";
import icons2 from "../../assets/About/iconses.webp";

import f1 from "../../assets/f1.webp";
import { Link } from "react-router-dom";
const Baking = () => {
  gsap.registerPlugin(ScrollTrigger);
  const uppername = useRef();
  const video = useRef();
  const rounded = useRef();
  const roundeded = useRef();

  useEffect(() => {
    gsap.fromTo(
      rounded.current,
      {
        y: 200,
        opacity: 0,
        delay: 1,
        duration: 2,
      },
      {
        y: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: rounded.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);
  useEffect(() => {
    gsap.fromTo(
      uppername.current,
      {
        y: -200,
        opacity: 0,
        delay: 1,
        duration: 2,
      },
      {
        y: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: uppername.current,
          start: "top 50%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);


  useEffect(() => {
    gsap.fromTo(
      video.current,
      {
        y:200,
        opacity: 0,
   
        scale: 0.9,
      },
      {
        y:0,
        opacity: 1,
        scale: 1,
        duration: 1.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: video.current,
          start: "top 90%",
        },
      },
    );
  }, []);
  return (
    <div className="w-full 2xl:max-w-6xl mx-auto py-20 ">
      <section className="bg-body-color w-full 2xl:max-w-6xl mx-auto ">
        <div className="pt-28  relative">
          <div
            ref={rounded}
            className="absolute top-8 left-20 z-20 hidden lg:flex items-center justify-center w-32 h-32 xl:w-36 xl:h-36 rounded-full bg-center-color"
          >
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
              <div className="w-16 h-16 rounded-full  flex items-center justify-center  z-10 text-3xl">
                <img src={f1} alt="" srcSet="" />
              </div>
            </div>
          </div>
          <div ref={uppername} className="text-center">
            <div className="inline-flex items-center gap-2 border border-button-colors rounded-full px-3 md:px-6 py-3 mb-6">
              <span className=" text-sm md:text-lg font-bold text-heading-color font-subheading capitalize">
                Mission
              </span>

              <span className="">
                <img src={heart} alt="Heart" className="w-6 h-6" />
              </span>
            </div>

            <div className="space-y-5">
              <h2 className="font-semibold font-heading text-4xl md:text-6xl text-heading-color text-center">
                Our Honest philosophy
              </h2>
              <div className="max-w-8xl mx-auto">
                <p className="text-center text-heading-color font-medium text-sm md:text-lg ">
                  <span> What makes a product honest?</span>
                  <br />
                  <span>
                    {" "}
                    It's simple.If an ingredient is listed, it's there for a
                    reason. If a claim is made, it can be verified. If <br />
                    we call it whole wheat, it is whole wheat.
                  </span>
                  <p className="font-semibold text-2xl font-heading text-heading-color">
                    No shortcuts. No confusion. No compromises.
                  </p>
                  <span>Just honest baking.</span>
                </p>
              </div>
              <Link to={'/menu'}>
              <p className="text-button-colors font-bold text-lg  flex justify-center items-center gap-2 hover:scale-105">
                <span className="capitalize text-center ">View Menu</span>
                <Icons.Right className="text-lg" />
              </p>
              </Link>
            </div>
          </div>
          <div ref={video}>
          <aside  className="mx-5 md:mx-20 bg-white rounded-xl shadow-sm overflow-hidden mt-8">
            <div className="grid grid-cols-1 md:grid-cols-3">
              {/* Item 1 */}
              <div className="relative flex items-center justify-center gap-4 py-6 px-6 border-b md:border-b-0">
                <img src={icons} alt="Real Ingredients" className="w-10 h-10" />
                <p className="font-HankRnd font-bold text-base lg:text-lg text-black">
                  Real Ingredients
                </p>

                {/* Divider */}
                <span className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-px bg-gray-300"></span>
              </div>

              {/* Item 2 */}
              <div className="relative flex items-center justify-center gap-4 py-6 px-6 border-b md:border-b-0">
                <img src={icons1} alt="Verified Claims" className="w-10 h-10" />
                <p className="font-HankRnd font-bold text-base lg:text-lg text-black">
                  Verified Claims
                </p>

                {/* Divider */}
                <span className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-12 w-px bg-gray-300"></span>
              </div>

              {/* Item 3 */}
              <div className="flex items-center justify-center gap-4 py-6 px-6">
                <img src={icons2} alt="Trusted Quality" className="w-10 h-10" />
                <p className="font-HankRnd font-bold text-base lg:text-lg text-black">
                  Trusted Quality
                </p>
              </div>
            </div>
          </aside>

          <aside className="md:flex w-full gap-5  py-10 justify-center ">
            <div className="flex justify-center">
              <div className="border-2 border-button-color rounded-xl p-1">
                <a
                  href="https://www.swiggy.com/menu/880660?source=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="bg-button-color flex items-center justify-center gap-4 rounded-xl px-5 sm:px-8 py-3 sm:py-4 w-full sm:w-auto transition-all duration-300 cursor-pointer">
                    <div className="hover:scale-105 flex gap-5 items-center">
                      <span className="font-subheading font-bold text-base md:text-lg text-white capitalize">
                        Order from swiggy
                      </span>

                      <Icons.Right className="text-white text-sm font-normal" />
                    </div>
                  </button>
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="border-2 border-button-colors rounded-xl p-1  md:mt-0 mt-5">
                <a
                  href="https://zomato.onelink.me/xqzv/fyquq7vm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="bg-button-colors flex items-center justify-center gap-4 rounded-xl px-5 sm:px-8 py-3 sm:py-4 w-full sm:w-auto cursor-pointer">
                    <div className="hover:scale-105 flex gap-5 items-center">
                      <span className="font-subheading font-bold text-base md:text-lg text-white hover:scale-105">
                        Order from Zomato
                      </span>

                      <Icons.Right className="text-white text-sm font-normal hover:scale-105" />
                    </div>
                  </button>
                </a>
              </div>
            </div>
          </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Baking;
