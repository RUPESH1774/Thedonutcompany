import React from "react";
import coco from "../assets/coco.mp4";
import Heart from "../assets/heart.gif";
import icons from "../assets/icons1.png";
import icons1 from "../assets/icon2.png";
import icons2 from "../assets/icons3.png";
import icons3 from "../assets/icons4.png";
import Icons from "../assets/Common/icons";
import center from "../assets/center.png";
const FromOurKitchentoYourCraving = () => {
  return (
    <div className="w-full flex justify-between items-center bg-body-color relative">
      {/* Left Video */}
      <div className="w-full max-w-3xl">
        <video className="w-full" src={coco} autoPlay loop muted />
      </div>

      {/* Center Badge */}
      <div className="absolute left-1/2 top-10 -translate-x-1/2 z-20">
        <div className="relative w-40 h-40 rounded-full bg-[#2b1b12] flex items-center justify-center overflow-hidden">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
            <defs>
              <path id="topCircle" d="M 30,100 a 70,70 0 1,1 140,0" />
              <path id="bottomCircle" d="M 170,100 a 70,70 0 1,1 -140,0" />
            </defs>

            <text fill="white" fontSize="11" fontWeight="500" letterSpacing="1">
              <textPath href="#topCircle" startOffset="50%" textAnchor="middle">
               Fresh batches made daily 
              </textPath>
            </text>

            <text className="text-white ">
              <textPath
          
              >
                 Fresh batches made daily 
              </textPath>
            </text>
          </svg>

          {/* Dots */}
          <div className="absolute left-4 w-3 h-3 bg-white rounded-full"></div>
          <div className="absolute right-4 w-3 h-3 bg-white rounded-full"></div>

          {/* Center Icon */}
          <div className="relative flex items-center justify-center">
            <img className="h-12" src={center} alt="Center Icon" />
          </div>
        </div>
      </div>

      <div className="me-10 ">
        <div className="flex justify-center">
          <button className="flex items-center gap-2 border border-button-colors px-4 py-2 rounded-full">
            <span className="font-subheading text-heading-color font-bold text-lg">
              One Bite, You’re Hooked
            </span>

            <img className="h-8" src={Heart} alt="Heart" />
          </button>
        </div>
        <h2 className=" text-center text-6xl font-bold text-heading-color font-heading capitalize py-5">
          From Our Kitchen to <br /> Your Craving
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 py-10">
          <div className="flex items-center gap-5">
            <img src={icons3} alt="Icon 1" />
            <p className="font-medium text-lg font-subheading ">
              Freshly baked every day
            </p>
          </div>
          <div className="flex items-center gap-5">
            <img src={icons} alt="Icon 2 " />
            <p className="font-medium text-lg font-subheading ">
              Better Quality Ingredients
            </p>
          </div>
          <div className="flex items-center gap-5">
            <img src={icons1} alt="Icon 3" />
            <p className="font-medium text-lg font-subheading ">
              Soft, rich, and indulgent
            </p>
          </div>
          <div className="flex items-center gap-5">
            <img src={icons2} alt="Icon 4" />
            <p className="font-medium text-lg font-subheading ">
              Impossible to stop at one
            </p>
          </div>
        </div>
        <aside className="flex w-full gap-10">
          <div className="flex justify-center">
            <div className="border-2 border-button-color rounded-xl p-1">
              <button className="bg-button-color flex items-center gap-4 rounded-xl px-8 py-4">
                <span className="font-subheading font-bold text-lg text-white">
                  Follow Us On Instagram
                </span>

                <Icons.Right className="text-white text-2xl font-normal" />
              </button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="border-2 border-button-colors rounded-xl p-1">
              <button className="bg-button-colors flex items-center gap-4 rounded-xl px-8 py-4">
                <span className="font-subheading font-bold text-lg text-white">
                  Follow Us On Instagram
                </span>

                <Icons.Right className="text-white text-2xl font-normal" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default FromOurKitchentoYourCraving;
