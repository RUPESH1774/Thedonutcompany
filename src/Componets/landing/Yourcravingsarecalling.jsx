import React, { useEffect, useRef, useState } from "react";
import donut1 from "../../assets/Menu/d3.webp";
import donut2 from "../../assets/Menu/d6.webp";
import donut3 from "../../assets/Menu/d9.webp";
// import donut4 from "../../assets/4.webp";
// import donut5 from "../../assets/5.webp";
// import donut6 from "../../assets/6.webp";
// import cookies from "../../assets/Cookies.webp";
import donut7 from "../../assets/Menu/bamboloni2.webp";
import donut8 from "../../assets/Menu/bamboloni.webp";
import donut9 from "../../assets/Menu/bamboloni1.webp";

import donut from "../../assets/Donuts.webp";
import bombolini from "../../assets/Bombolini.webp";
import creamcake from "../../assets/creamcake.webp";

import heart from "../../assets/heart.gif";

import chesse from "../../assets/chessecake.webp";
import chesse2 from "../../assets/chessecake2.webp";
import chesse3 from "../../assets/chessecake4.webp";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icons from "../../assets/Common/Icons";
import { Link } from "react-router-dom";


const tabs = [
  {
    id: "donuts",
    label: "Donuts",
    icon: donut,
    items: [
      {
        name: "Cinnamon Drizzle",
        desc: "Coated With Cinnamon Sugar",
        price: "₹80",
        image: donut1,
      },
      {
        name: "Rainbow",
        desc: "Topped With White Chocolate And Rainbow Sprinkles",
        price: "₹90",
        image: donut2,
      },
      {
        name: "ChocoFee",
        desc: "Topped With Coffee Chocolate",
        price: "₹90",
        image: donut3,
      },
    ],
  },

  // {
  //   id: "cookies",
  //   label: "Cookies",
  //   icon: cookies,
  //   items: [
  //     {
  //       name: "Chocolate Chip",
  //       desc: "Loaded With Chocolate Chips",
  //       price: "₹60",
  //       image: donut4,
  //     },
  //     {
  //       name: "Dark Cookie",
  //       desc: "Rich Dark Chocolate Cookie",
  //       price: "₹75",
  //       image: donut5,
  //     },
  //     {
  //       name: "Butter Cookie",
  //       desc: "Soft Buttery Handmade Cookie",
  //       price: "₹65",
  //       image: donut6,
  //     },
  //   ],
  // },

  {
    id: "bombolini",
    label: "Bombolini",
    icon: bombolini,
    items: [
      {
        name: "bamboloni",
        desc: "Italian Filled Donut",
        price: "₹110",
        image: donut8,
      },
      {
        name: "Blueberry Bliss",
        desc: "Filled With Nutella",
        price: "₹120",
        image: donut7,
      },
      {
        name: "Biscoff Bliss",
        desc: "Filled With Strawberry Cream",
        price: "₹150",
        image: donut9,
      },
    ],
  },

  {
    id: "Cheesecake",
    label: "Cheesecake",
    icon: creamcake,
    items: [
      {
        name: "Blueberry Cheesecake",
        desc: "Italian Filled Donut",
        price: "₹110",
        image: chesse,
      },
      {
        name: "Cherry Cheesecake",
        desc: "Filled With Nutella",
        price: "₹120",
        image: chesse3,
      },
      {
        name: "Biscoff Cheesecake",
        desc: "Filled With Strawberry Cream",
        price: "₹150",
        image: chesse2,
      },
    ],
  },
];

const YourCravingsAreCalling = () => {
  const [activeTab, setActiveTab] = useState("donuts");

  const menu = useRef(null);

  const activeItems = tabs.find((tab) => tab.id === activeTab)?.items;

  gsap.registerPlugin(ScrollTrigger);
  const boxref2 = useRef();
  const boxref22 = useRef();

  useEffect(() => {
    gsap.fromTo(
      boxref2.current,
      {
        y: 200,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,

        ease: "power4.out",
        scrollTrigger: {
          trigger: boxref2.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      },
    );

    gsap.fromTo(
      boxref22.current,
      {
        y: -200,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,

        ease: "power4.out",
        scrollTrigger: {
          trigger: boxref2.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);
  return (
    <section className="w-full bg-white sm:py-20  py-10 px-4 md:px-10 ">
      <div className="max-w-6xl mx-auto">
        <div ref={boxref22}>
          <div className="inline-flex items-center gap-2 border border-button-colors rounded-full px-3 md:px-6 py-3 mb-6">
            <span className=" text-sm md:text-lg font-bold text-heading-color font-subheading capitalize">
              Our Menu
            </span>

            <span className="">
              <img src={heart} alt="Heart" className="w-6 h-6" />
            </span>
          </div>

          {/* HEADING */}
          <h2 className="text-heading-color text-4xl md:text-5xl lg:text-[64px] leading-tight font-black mb-6 font-heading capitalize">
            Your Cravings Are Calling
          </h2>

          {/* SUBTEXT */}
          <p className="text-heading-color text-base font-medium md:text-lg font-HankRnd leading-8 ">
            Explore our range of handcrafted treats made with better ingredients
            and lots of love.
          </p>
        </div>

        <div ref={boxref2}>
          <div className="mt-4 border border-heading-color rounded-2xl overflow-hidden flex flex-wrap ">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 min-w-[180px] py-4 px-5 font-heading flex items-center justify-center gap-3 text-lg md:text-2xl font-semibold transition-all duration-300 capitalize ${
                  activeTab === tab.id
                    ? "bg-select text-heading-color rounded-xl"
                    : "bg-transparent text-heading-color hover:bg-hover rounded-xl"
                }`}
              >
                <img
                  src={tab.icon}
                  alt={tab.label}
                  className="w-8 h-8 object-contain"
                />

                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {activeItems?.map((item, index) => (
              <div key={index} className="group">
                {/* IMAGE */}
                <div className="overflow-hidden rounded-xl bg-bg-color relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full   object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* CONTENT */}
                <div className="mt-5">
                  <h3 className="text-2xl font-black text-heading-color font-heading text-center ">
                    {item.name}
                  </h3>

                  {/* <p className="  mt-2 text-sm leading-6 text-heading-color font-HankRnd font-medium ">
                    {item.desc}
                  </p> */}

                  {/* PRICE */}
                  {/* <button className="mt-2 bg-price-bg  text-heading-color font-bold text-lg px-6 py-2 rounded-xl">
                    {item.price}
                  </button> */}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center mt-5">
          <div className="border-2 border-button-colors rounded-xl p-1  md:mt-0 mt-5">
            <Link to={'/menu'}>
              <button className="bg-button-colors flex items-center justify-center gap-4 rounded-xl px-5 sm:px-8 py-3 sm:py-4 w-full sm:w-auto cursor-pointer">
                <div className="hover:scale-105 flex gap-5 items-center">
                  <span className="font-subheading font-bold text-base md:text-lg text-white hover:scale-105">
                    View All Menu
                  </span>
                  <Icons.Right className="text-white text-sm font-normal hover:scale-105" />
                </div>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YourCravingsAreCalling;
