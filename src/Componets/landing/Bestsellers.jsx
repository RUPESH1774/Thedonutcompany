"use client";
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import heart from "../../assets/heart.gif";
import "swiper/css";

import bike from "../../assets/bike.webp";
import bestsellers from "../../assets/Bestsellers.mp4";
import swiggy from "../../assets/swiggy.webp";
import zomato from "../../assets/zomato.webp";

/* DONUT IMAGES */
import d1 from "../../assets/Menu/d8.webp";
import d2 from "../../assets/Menu/d3.webp";
import d3 from "../../assets/Menu/d2.webp";
import d4 from "../../assets/Menu/d5.webp";
import Icons from "../../assets/Common/icons";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const donuts = [
  {
    image: d1,
    title: "Crunch Munch",
    desc: "Milk Chocolate Topping With KitKat Bits",
  },
  {
    image: d2,
    title: "Overload",
    desc: "Filled with dark chocolate ganache and totally coated with darck chocolate",
  },
  {
    image: d3,
    title: "Blast",
    desc: "Dark Chocolate Topping With Chocochips",
  },
  {
    image: d4,
    title: "nutty",
    desc: "Dark Chocolate Topping with Roasted Almonds",
  },
];

const Bestsellers = () => {
  gsap.registerPlugin(ScrollTrigger);
  const boxref2 = useRef();
  const boxref22 = useRef();

  const bestseller = useRef(null);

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
          start: "top 30%",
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
        delay: 1,
        duration: 2,
      },
      {
        x: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: boxref22.current,
          start: "top 30%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);
  return (
    <div>
      <section
        className="w-full bg-body-color overflow-hidden "
        id="bestseller"
        ref={bestseller}
      >
        <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-body-color  relative w-full 2xl:max-w-7xl ">
          {/* LEFT SIDE VIDEO */}
          <div ref={boxref2} className="relative w-full h-[500px] lg:h-auto">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src={bestsellers} type="video/mp4" />
            </video>
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div
            ref={boxref22}
            className="relative px-6  py-10 lg:py-20 text-center"
          >
            {/* TOP TAG */}
            <div className="inline-flex items-start gap-2 border border-button-colors rounded-full px-3 md:px-6 py-3  backdrop-blur-sm mb-6">
              <span className=" text-sm md:text-lg font-bold text-heading-color font-subheading capitalize">
                Everyone’s Current Obsession
              </span>

              <img src={heart} alt="Heart" className="w-6 h-6" />
            </div>

            {/* HEADING */}
            <h1 className="text-heading-color text-4xl md:text-5xl lg:text-[64px] leading-tight font-black mb-6 font-heading capitalize">
              Bestsellers
            </h1>

            {/* DESCRIPTION */}
            <p className="sm:ms-12 text-heading-color text-base font-medium md:text-lg font-subheading leading-8 mb-10 max-w-xl">
              Our most-loved treats, chosen again and again rich in flavour and
              unforgettable in every bite.
            </p>

            {/* DONUT SLIDER */}
            <div className="mb-10">
              <Swiper
                modules={[Autoplay]}
                spaceBetween={20}
                slidesPerView={2.5}
                loop={true}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                }}
                breakpoints={{
                  320: {
                    slidesPerView: 1,
                  },
                  640: {
                    slidesPerView: 2.5,
                  },
                }}
              >
                {donuts.map((item, index) => (
                  <SwiperSlide key={index}>
                    <div className="  overflow-hidden  ">
                      {/* IMAGE */}
                      <div className="  overflow-hidden rounded-xl ">
                        <img
                          src={item.image}
                          alt={item.title}
                          className=" md:w-full md:h-64 object-cover hover:scale-110 transition duration-500 rounded-xl"
                        />
                      </div>

                      {/* CONTENT */}
                      <div className=" text-left">
                        <h3 className="capitalize text-heading-color font-semibold font-heading text-2xl py-2 text-center">
                          {item.title}
                        </h3>

                        {/* <p className="text-heading-color text-sm font-normal font-HankRnd capitalize  leading-7 ">
                          {item.desc}
                        </p> */}
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <aside className="md:flex w-full gap-5 justify-start ">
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
                <div className="border-2 border-button-colors rounded-xl p-1  md:mt-0 mt-5">
                  <a
                    href="https://zomato.onelink.me/xqzv/fyquq7vm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="bg-button-colors flex items-center justify-center gap-4 rounded-xl px-5 sm:px-7 py-3 sm:py-4 w-full sm:w-auto cursor-pointer">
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
      </section>
    </div>
  );
};

export default Bestsellers;
