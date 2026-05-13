import React, { useState } from "react";
import donut1 from "../assets/1.webp";
import donut2 from "../assets/2.webp";
import donut3 from "../assets/3.webp";
import donut4 from "../assets/4.webp";
import donut5 from "../assets/5.webp";
import donut6 from "../assets/6.webp";
import donut7 from "../assets/7.webp";
import donut8 from "../assets/8.webp";
import donut9 from "../assets/9.webp";
import donut from "../assets/Donuts.webp";
import cookies from "../assets/Cookies.webp";
import bombolini from "../assets/Bombolini.webp";
import heart from "../assets/heart.gif";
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

  {
    id: "cookies",
    label: "Cookies",
    icon: cookies,
    items: [
      {
        name: "Chocolate Chip",
        desc: "Loaded With Chocolate Chips",
        price: "₹60",
        image: donut4,
      },
      {
        name: "Dark Cookie",
        desc: "Rich Dark Chocolate Cookie",
        price: "₹75",
        image: donut5,
      },
      {
        name: "Butter Cookie",
        desc: "Soft Buttery Handmade Cookie",
        price: "₹65",
        image: donut6,
      },
    ],
  },

  {
    id: "bombolini",
    label: "Bombolini",
    icon: bombolini,
    items: [
      {
        name: "Classic Bombolini",
        desc: "Italian Filled Donut",
        price: "₹120",
        image: donut7,
      },
      {
        name: "Nutella Bomb",
        desc: "Filled With Nutella",
        price: "₹140",
        image: donut8,
      },
      {
        name: "Berry Bombolini",
        desc: "Filled With Strawberry Cream",
        price: "₹130",
        image: donut9,
      },
    ],
  },
];

const YourCravingsAreCalling = () => {
  const [activeTab, setActiveTab] = useState("donuts");

  const activeItems = tabs.find((tab) => tab.id === activeTab)?.items;

  return (
    <section
      className="w-full bg-[#f5f2ef] sm:py-20  py-10 px-4 md:px-10 capitalize"
      id="menu"
    >
      <div className="max-w-6xl mx-auto">
        {/* TOP TAG */}
        <div className="inline-flex items-center gap-2 border border-button-colors rounded-full px-5 py-2 mb-6">
          <span className="text-sm font-bold text-heading-color font-subheading">
            Our Menu
          </span>

          <span className="">
            <img src={heart} alt="Heart" className="w-6 h-6" />
          </span>
        </div>

        {/* HEADING */}
        <h2 className="text-4xl sm:text-5xl lg:text-[64px] font-black text-[#3b2a1f] font-heading leading-tight">
          Your Cravings Are Calling
        </h2>

        {/* SUBTEXT */}
        <p className="text-heading-color text-lg font-medium md:text-lg font-HankRnd leading-8 ">
          Explore our range of handcrafted treats made with better ingredients
          and lots of love.
        </p>

        {/* TABS */}
        <div className="mt-4 border border-[#35261B] rounded-2xl overflow-hidden flex flex-wrap ">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[180px] py-4 px-5 font-heading flex items-center justify-center gap-3 text-2xl font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-[#FAABAF7A] text-[#2b1d16]"
                  : "bg-transparent text-[#2b1d16] hover:bg-[#f3e2e3]"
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
        {/* CARDS */}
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
                <h3 className="text-2xl font-black text-heading-color font-heading ">
                  {item.name}
                </h3>

                <p className="  mt-2 text-sm leading-6 text-heading-color font-HankRnd font-medium ">
                  {item.desc}
                </p>

                {/* PRICE */}
                <button className="mt-5 bg-[#efc27f]  text-heading-color font-bold text-lg px-6 py-2 rounded-xl">
                  {item.price}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YourCravingsAreCalling;
