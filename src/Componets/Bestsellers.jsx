"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { FaHeart } from "react-icons/fa";
import "swiper/css";

import bike from "../assets/bike.webp";
import bestseller from "../assets/bestseller.mp4";
import swiggy from "../assets/swiggy.webp";
import zomato from "../assets/zomato.webp";

/* DONUT IMAGES */
import d1 from "../assets/1.webp";
import d2 from "../assets/2.webp";
import d3 from "../assets/3.webp";
import d4 from "../assets/4.webp";

const donuts = [
  {
    image: d1,
    title: "Crunch Munch",
    desc: "Milk Chocolate Topping With KitKat Bits",
  },
  {
    image: d2,
    title: "Overload",
    desc: "Filled With Dark Chocolate Ganache",
  },
  {
    image: d3,
    title: "Rainbow",
    desc: "Loaded With Rainbow Sprinkles",
  },
  {
    image: d4,
    title: "Choco Blast",
    desc: "Rich Chocolate Donut With Cream",
  },
];

const Bestsellers = () => {
  return (
    <section className="w-full bg-[#f4ede5] overflow-hidden py-10 lg:py-0" id="bestseller">
      <div className="mx-auto grid grid-cols-1 lg:grid-cols-2 overflow-hidden bg-[#efe7dc] shadow-lg relative">
        
        {/* LEFT SIDE VIDEO */}
        <div className="relative w-full h-[500px] lg:h-auto">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={bestseller} type="video/mp4" />
          </video>
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="relative px-6  py-10 lg:py-20 text-center">

          {/* TOP TAG */}
          <div className="inline-flex items-center gap-2 border border-[#FF6565] rounded-full px-5 py-2 backdrop-blur-sm mb-6">
            <span className="text-sm font-bold text-heading-color font-subheading">
            Everyone’s Current Obsession  
            </span>

            <span className="text-red-500"><FaHeart/></span>
          </div>

          {/* HEADING */}
          <h1 className="text-[#3d2a1f] text-4xl sm:text-5xl lg:text-[64px] leading-tight font-heading font-black mb-6">
           Bestsellers  
          </h1>

          {/* DESCRIPTION */}
          <p className="text-heading-color text-lg font-medium md:text-lg font-subheading leading-8 mb-10">
          Our most-loved treats, chosen again and again rich in flavour and unforgettable in every bite.
          </p>

          {/* DONUT SLIDER */}
          <div className="mb-10">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={3}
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
                  slidesPerView: 3,
                },
              }}
            >
              {donuts.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="  overflow-hidden  ">
                    
                    {/* IMAGE */}
                    <div className="  overflow-hidden rounded-xl">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover hover:scale-110 transition duration-500"
                      />
                    </div>

                    {/* CONTENT */}
                    <div className="p-4 text-left">
                      <h3 className="text-heading-color font-heading text-2xl font-black">
                        {item.title}
                      </h3>

                      <p className="text-heading-color text-sm font-medium  font-subheading   ">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

           

          <div className="flex gap-4">
            {/* BUTTON */}
          <div className="flex justify-center">

  <div className="flex items-center border border-[#00B2DA] p-1 rounded-xl">

    <a
      href="https://zomato.onelink.me/xqzv/fyquq7vm"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 rounded-xl border border-cyan-300 bg-cyan-500 px-5 md:px-6 py-3 text-sm font-medium text-white shadow-md transition hover:opacity-90 cursor-pointer"
    >
      Order from Swiggy
      <span className="text-lg">→</span>
    </a>

  </div>
</div>
        <div className="flex justify-center">
  
  <div className="flex items-center border border-[#FF6567] p-1 rounded-xl">

    <a
      href="https://www.swiggy.com/menu/880660?source=sharing"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 rounded-xl border border-[#FF6567] bg-[#FF6567] px-5 md:px-6 py-3 text-sm font-medium text-white shadow-md transition hover:opacity-90 cursor-pointer"
    >
      Order from Zomato
      <span className="text-lg">→</span>
    </a>

  </div>
</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Bestsellers;