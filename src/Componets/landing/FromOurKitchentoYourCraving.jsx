import React, { useEffect, useRef } from "react";
import coco from "../../assets/coco.mp4";
import Heart from "../../assets/heart.gif";
import icons from "../../assets/icons1.webp";
import icons1 from "../../assets/icon2.webp";
import icons2 from "../../assets/icons3.webp";
import icons3 from "../../assets/icons4.webp";
import Icons from "../../assets/Common/icons";
import center from "../../assets/center.webp";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const FromOurKitchentoYourCraving = () => {
  gsap.registerPlugin(ScrollTrigger);
  const boxref2 = useRef();
  const boxref22 = useRef();
  const rounded = useRef();

  useEffect(() => {
    gsap.fromTo(
      rounded.current,
      {
        y: 200,
        opacity: 0,
        delay: 0,
        duration: 2,
      },
      {
        y: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: rounded.current,
          start: "top 40%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);

  useEffect(() => {
    gsap.fromTo(
      boxref2.current,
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
          trigger: boxref2.current,
          start: "top 40%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);

  useEffect(() => {
    gsap.fromTo(
      boxref22.current,
      {
        x: 200,
        opacity: 0,
        delay: 0,
        duration: 2,
      },
      {
        x: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: boxref22.current,
          start: "top 40%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);
const features = [
  { icon: icons3, text: "Freshly baked every day" },
  { icon: icons, text: "Better Quality Ingredients" },
  { icon: icons1, text: "Soft, rich, and indulgent" },
  { icon: icons2, text: "Impossible to stop at one" },
];
  return (
    <div className="w-full  bg-body-color ">
      <div
        className=" lg:flex justify-start items-center relative mt-12  gap-5 2xl:gap-4 overflow-hidden pb-5 lg:pb-0  2xl:max-w-7xl mx-auto"
        id="fresh"
      >
        {/* <div className="w-full flex justify-between 2xl:justify-center  items-center bg-body-color relative mt-12  gap-10 2xl:gap-20 overflow-hidden pb-5 lg:pb-0 " id="fresh"> */}
        <div ref={boxref2} className="w-full lg:w-1/2   ">
          <video className="w-full" src={coco} autoPlay loop muted />
        </div>

        {/* Center Badge */}
        {/* <div className="absolute left-1/2 top-[35%] lg:top-12 lg:right-2/3  -translate-x-1/2 z-20 xl:block hidden">a */}
        {/* <div className="absolute left-1/2 top-[35%] lg:top-12  -translate-x-1/2 z-20 xl:block hidden">
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-full bg-heading-color font-subheading text-[10px] sm:text-xs text-white flex items-center justify-center overflow-hidden">
            <div
              className="absolute inset-0 animate-spin"
              style={{ animationDuration: "10s" }}
            >
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 200 200"
              >
                <defs>
                  <path id="topCircle" d="M 30,100 a 70,70 0 1,1 140,0" />
                  <path id="bottomCircle" d="M 170,100 a 70,70 0 1,1 -140,0" />
                </defs>

                <text fill="white" letterSpacing="1">
                  <textPath
                    href="#topCircle"
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    Fresh batches made daily
                  </textPath>
                </text>

                <text fill="white" letterSpacing="1">
                  <textPath
                    href="#bottomCircle"
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    Fresh batches made daily
                  </textPath>
                </text>
              </svg>

             
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full"></div>

              <div className="absolute right-4 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full"></div>
            </div>

         
            <div className="relative flex items-center justify-center">
              <img
                className="h-8 sm:h-10 lg:h-12"
                src={center}
                alt="Center Icon"
              />
            </div>
          </div>
        </div> */}
        <div
          ref={rounded}
          className="absolute left-2/4 top-[35%]  lg:left-[50%] lg:top-12  -translate-x-1/2 z-20  hidden  lg:flex items-center justify-center w-32 h-32 xl:w-36 xl:h-36 rounded-full"
        >
          <div className="relative flex items-center justify-center w-36 h-36">
            {/* ROTATING TEXT */}
            <svg
              viewBox="0 0 200 200"
              className="absolute w-full h-full animate-spin-slow bg-heading-color rounded-full"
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
            <div className="w-16 h-16 rounded-full flex items-center justify-center z-10 text-3xl">
              <img src={center} alt="" srcSet="" />
            </div>
          </div>
        </div>

        <div
          ref={boxref22}
          className=" me-0 w-full lg:w-1/2 mt-16 lg:mt-0 pe-5 2xl:p-0 "
        >
          <div className="flex justify-center">
            <button className="flex items-center gap-2 border border-button-colors px-4 py-2 rounded-full">
              <span className="font-subheading text-heading-color font-bold text-lg">
                One Bite, You’re Hooked
              </span>

              <img className="h-8" src={Heart} alt="Heart" />
            </button>
          </div>
          <div className="">
            <h2 className=" text-center pe-7 text-4xl md:text-5xl lg:text-[64px] font-bold text-heading-color font-heading capitalize py-5 leading-tight">
              From Our Kitchen to <br /> Your Hands
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2  items-center justify-center gap-7 2xl:gap-4 py-5 ">
            
            <div className="flex items-center justify-center md:justify-start gap-3 sm:gap-5 md:ms-5">
              <img src={icons3} alt="Icon 1" />
              <p className="font-medium text-base sm:text-lg font-subheading">
                Freshly baked every day
              </p> 
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-3 sm:gap-5 md:me-5">
              <img src={icons} alt="Icon 2 " />
              <p className="font-medium text-base sm:text-lg font-subheading">
                Better Quality Ingredients
              </p>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3 sm:gap-5 xl:gap-2 md:ms-5">
              <img src={icons1} alt="Icon 3" />
              <p className="font-medium text-base sm:text-lg font-subheading">
                Soft, rich, and indulgent
              </p>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3 sm:gap-5 md:me-5">
              <img src={icons2} alt="Icon 4" />
              <p className="font-medium text-base sm:text-lg font-subheading">
                Impossible to stop at one
              </p>
            </div>
          </div>

          <aside className="grid grid-cols-1 sm:grid-cols-2 items-center  sm:gap-10 py-3 sm:me-10">


            <div className="flex justify-center">
              <div className="border-2 border-button-color rounded-xl p-1">
                <a
                  href="https://www.swiggy.com/menu/880660?source=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="bg-button-color flex items-center justify-center gap-4 rounded-xl px-5 sm:px-7 py-3 sm:py-4 w-full sm:w-auto transition-all duration-300 cursor-pointer">
                    <div className="hover:scale-105 flex gap-5 items-center">
                      <span className="font-subheading font-bold text-base md:text-lg text-white capitalize">
                        Order from swiggy
                      </span>

                      <Icons.Right className="text-white text-sm md:text-lg font-normal hover:scale-105" />
                    </div>
                  </button>
                </a>
              </div>
            </div>


            <div className="flex justify-center">
              <div className="border-2 border-button-colors rounded-xl p-1 md:mt-0 mt-5">
                <a
                  href="https://zomato.onelink.me/xqzv/fyquq7vm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="bg-button-colors flex items-center justify-center gap-4 rounded-xl px-5 sm:px-5 py-3 sm:py-4 w-full sm:w-auto cursor-pointer">
                    <div className="hover:scale-105 flex gap-5 items-center">
                      <span className="font-subheading font-bold text-base md:text-lg text-white hover:scale-105">
                        Order from Zomato
                      </span>

                      <Icons.Right className="text-white text-sm md:text-lg font-normal hover:scale-105" />
                    </div>
                  </button>
                </a>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default FromOurKitchentoYourCraving;
