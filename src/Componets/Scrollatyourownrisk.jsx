import React from "react";
import Heart from "../assets/heart.gif";
import Icons from "../assets/Common/icons";
const Scrollatyourownrisk = () => {
  return (
    <div>
      <section className="text-center">
        <div className="flex justify-center ">
          <button className=" flex items-center gap-2 border border-button-colors px-2  rounded-full">
            <span className="font-subheading text-heading-color text-bold text-lg">
              Sweet Feed{" "}
            </span>
            <img className="h-8" src={Heart} alt="Heart" />
          </button>
        </div>
        <div>
          <h2 className="font-heading font-bold text-6xl text-center text-heading-color py-2">
            Scroll at your own risk
          </h2>
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
          <img src="" alt="" />
        </div>
        <div className="flex justify-center">
          <div className="border-2 border-button-colors rounded-xl p-1">
            <button className="bg-button-colors flex items-center gap-4 rounded-xl px-8 py-4">
              <span className="font-subheading font-bold text-lg text-white">
                Follow Us On Instagram
              </span>

              <Icons.instagram className="text-white text-2xl font-normal" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Scrollatyourownrisk;
