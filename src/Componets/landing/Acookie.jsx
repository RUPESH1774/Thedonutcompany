import React, { useEffect, useRef } from "react";
import heart from "../../assets/heart.gif";

import dount from "../../assets/section4.webp";
import dount1 from "../../assets/section2.webp";
import dount2 from "../../assets/section3.webp";
import dount3 from "../../assets/sections.webp";

import img from "../../assets/imges.webp";
import img1 from "../../assets/images1.webp";
import img2 from "../../assets/images2.webp";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Acookie = () => {
  const boxref2 = useRef();
  const boxref22 = useRef();
  gsap.registerPlugin(ScrollTrigger);
  useEffect(() => {
    gsap.fromTo(
      boxref2.current,
      {
        x: -50,
        opacity: 0,
        delay: 1,
        duration: 1.5,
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
        x: 30,
        opacity: 0,
        delay: 0,
        duration: 2,
      },
      {
        x: 0,
        opacity: 1,
        duration: 1.5,
        scrollTrigger: {
          trigger: boxref22.current,
          start: "top 40%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);
  const donut = [
    {
      img: dount,
      head: "Oats & Chocochip",
      price: 200,
    },
    {
      img: dount3,
      head: "Whole Wheat Butter",
      price: 200,
    },
    {
      img: dount1,
      head: "Double Chocolate",
      price: 200,
    },
    {
      img: dount2,
      head: "Almond Butter",
      price: 200,
    },
  ];
  return (
    <div>
      <div className="w-full bg-white sm:py-20  py-10 px-4 md:px-10">
        <div className="mx-auto lg:flex justify-center  gap-10  px-5">
          <section ref={boxref2} className="space-y-5">
            <div className="inline-flex items-start gap-2 border border-button-colors rounded-full px-3 md:px-6 py-2  backdrop-blur-sm mb-6 mt-5 sm:mt-0">
              <span className=" text-sm md:text-lg font-bold text-heading-color font-subheading capitalize">
                Honest Cookies
              </span>
              <img src={heart} alt="Heart" className="w-6 h-6" />
            </div>

            <h2 className="text-heading-color text-4xl md:text-5xl lg:text-[64px] leading-tight font-black mb-6 font-heading capitalize">
              A cookie doesn't need <br className="hidden lg:block " /> maida to
              be delicious.
            </h2>

            <div className="lg:max-w-xl ">
              <p className="text-heading-color text-sm md:text-lg font-medium lg:text-xl font-subheading leading-8 mb-8">
                Our Honest Cookies are crafted using whole wheat flour and
                thoughtfully selected ingredients to create the perfect balance
                of flavour, texture, and quality
              </p>
              <p className="text-heading-color text-sm md:text-lg font-medium lg:text-xl font-subheading leading-8 mb-8 -mt-7">
                We believe customers deserve complete transparency about what
                goes into their food. That's why our cookies are made without
                maida and without unnecessary compromises.
              </p>
            </div>

            <aside className="space-y-6">
              <div className="flex gap-7 bg-body-color py-5 2xl:py-7 px-6 rounded-2xl items-center">
                <img src={img} alt="" />
                <h4 className="font-bold font-HankRnd text-lg text-heading-color">
                  No palm oil or margarine
                </h4>
              </div>
              <div className="flex gap-7 bg-body-color py-5 2xl:py-7 px-6 rounded-2xl items-center">
                <img src={img1} alt="" />
                <h4 className="font-bold font-HankRnd text-lg text-heading-color">
                  No preservatives
                </h4>
              </div>
              <div className="flex gap-7 bg-body-color py-5 2xl:py-7 px-6 rounded-2xl items-center">
                <img src={img2} alt="" />
                <h4 className="font-bold font-HankRnd text-lg text-heading-color">
                  No artificial flavours & colors
                </h4>
              </div>
            </aside>
          </section>

          <section
            ref={boxref22}
            className="grid sm:grid-cols-2  gap-8 mt-10 xl:mt-0 justify-center"
          >
            {donut.map((item, index) => (
              <div key={index}>
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={item.img}
                    alt={item.head}
                    className="h-64  rounded-xl object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                <h3 className="mt-3 text-center truncate text-heading-color font-heading text-2xl font-bold">
                  {item.head}
                </h3>

                {/* <button className="mt-2 px-6 py-2.5 bg-price-bg rounded-xl font-bold text-2xl text-heading-color">
                  ₹{item.price}
                </button> */}
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Acookie;
