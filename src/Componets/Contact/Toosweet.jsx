import React, { useEffect, useRef } from "react";

import Icons from "../../assets/Common/icons";
import heart from "../../assets/Heart.gif";
import delivery from "../../assets/Contact/delivery.mp4";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Toosweet = () => {
  gsap.registerPlugin(ScrollTrigger);
  const sideleft = useRef();
  const sideright = useRef();


  useEffect(() => {
    gsap.fromTo(
      sideleft.current,
      {
        x: -100,
        opacity: 0,
        delay: 1,
        duration: 2,
      },
      {
        x: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: sideleft.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);




useEffect(() => {
    gsap.fromTo(
      sideright.current,
      {
        x: 100,
        opacity: 0,
        delay: 1,
        duration: 2,
      },
      {
        x: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: sideright.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);
  return (
    <div
      className="w-full 2xl:max-w-6xl mx-auto pb-10
    "
    >
      <section className="md:flex items-center justify-center gap-5 ">
        <div ref={sideleft} className="rounded-2xl overflow-hidden p-5 md:p-0 ">
          {/* <video
            autoPlay
            loop
            muted
            className="w-[570px] h-[770px] object-cover mx-auto rounded-2xl"
            src={delivery}
          /> */}
        </div>

        <div ref={sideright} >
          <aside >
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 border border-button-colors rounded-full px-5 py-4 backdrop-blur-sm mb-6">
              <span className="text-lg font-bold text-heading-color font-subheading capitalize">
                Hungry right now?
              </span>
              <img src={heart} alt="Heart" className="w-6 h-6" />
            </div>
          </div>
          <h1 className="capitalize text-heading-color text-4xl sm:text-5xl lg:text-[64px] leading-tight font-heading font-black mb-6 max-w-xl mx-auto text-center">
            Too Sweet to Wait? Order Now!
          </h1>
          </aside>
          <aside >
          <p className="text-heading-color text-lg font-medium md:text-lg font-subheading leading-8 mb-10 max-w-xl mx-auto text-center">
            Skip the form and jump straight to dessert. Grab your favorites on
            your favorite delivery app in just a few taps.
          </p>
          <aside className="md:flex gap-5 justify-center mx-auto ">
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
                      <span className="font-subheading font-bold text-base md:text-lg text-white hover:scale-105 capitalize">
                        Order from Zomato
                      </span>

                      <Icons.Right className="text-white text-sm font-normal hover:scale-105" />
                    </div>
                  </button>
                </a>
              </div>
            </div>
          </aside>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Toosweet;
