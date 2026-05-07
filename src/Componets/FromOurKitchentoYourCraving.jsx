import React from "react";
import coco from "../assets/coco.mp4";
const FromOurKitchentoYourCraving = () => {
  return (
    <div>
      <div className="w-1/2">
        <video src={coco} controls />
      </div>
      <div>
        <div className="flex justify-center ">
          <button className=" flex items-center gap-2 border border-button-colors px-2  rounded-full">
            <span className="font-subheading text-heading-color text-bold text-lg">
              Sweet Feed{" "}
            </span>
            <img className="h-8" src={Heart} alt="Heart" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FromOurKitchentoYourCraving;
