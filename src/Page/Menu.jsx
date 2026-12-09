import React, { useEffect, useRef, useState } from "react";
import Header from "../Header";
import Footer from "../Footer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "swiper/css";
import Icons from "../assets/Common/icons";
import heart from "../assets/heart.gif";

import s1 from "../assets/Menu/s1.webp";
import s2 from "../assets/Menu/s2.webp";
import d1 from "../assets/Menu/d1.webp";
import d2 from "../assets/Menu/d2.webp";
import d3 from "../assets/Menu/d3.webp";

import d5 from "../assets/Menu/d5.webp";
import d6 from "../assets/Menu/d6.webp";
import d7 from "../assets/Menu/d7.webp";
import d8 from "../assets/Menu/d8.webp";
import d9 from "../assets/Menu/d9.webp";
import d10 from "../assets/Menu/reactanglessss.webp";
import d11 from "../assets/Menu/reactangle.webp";
import d12 from "../assets/Menu/reactangless.webp";
import d13 from "../assets/Menu/reactanglesss.webp";
import bombolini from "../assets/Bombolini.webp";
import bam from "../assets/Menu/bamboloni.webp";
import bam1 from "../assets/Menu/bamboloni1.webp";
import bam2 from "../assets/Menu/bamboloni2.webp";
import bam3 from "../assets/Menu/bambolini5.webp";
import bam4 from "../assets/Menu/bamboiline.webp";
import bam5 from "../assets/Menu/reactangles.webp";
import cake from "../assets/creamcake.webp";
import donut from "../assets/Donuts.webp";
import Acookie from "../Componets/landing/Acookie";
import Notallbrown from "../Componets/landing/Notallbrown";

import cakes from "../assets/chessecake.webp";
import cakes1 from "../assets/chessecake1.webp";
import cakes2 from "../assets/chessecake2.webp";
import cakes3 from "../assets/chessecake4.webp";
import { Link } from "react-router-dom";

const donuts = [
  {
    image: d8,
    title: "Crunch Munch",
    desc: "Milk Chocolate Topping With KitKat Bits",
  },
  {
    image: d3,
    title: "Overload",
    desc: "Filled With Dark Chocolate Ganache",
  },
  {
    image: d2,
    title: "Blast",
    desc: "Dark Chocolate Topping  with Chocohips",
  },
  {
    image: d5,
    title: "Nutty",
    desc: "Dark Chocolate Topping  with Roasted Almonds",
  },
];

const products = [
  {
    id: 1,
    name: "Dark Magic",
    category: "donuts",

    image: d3,
  },
  {
    id: 2,
    name: "Rainbow",
    category: "donuts",

    image: d6,
  },
  {
    id: 3,
    name: "overload",
    category: "donuts",

    image: d9,
  },
  {
    id: 4,
    name: "Caramel Crush",
    category: "donuts",

    image: d10,
  },
  {
    id: 5,
    name: "Nutty Dounts",
    category: "donuts",

    image: d5,
  },
  {
    id: 6,
    name: "Web",
    category: "donuts",

    image: d1,
  },

  {
    id: 7,
    name: "Feast",
    category: "donuts",

    image: d7,
  },
  {
    id: 8,
    name: "Crunch Munch",
    category: "donuts",

    image: d8,
  },
  {
    id: 22,
    name: "Blast",
    category: "donuts",
    image: d2,
  },
  {
    id: 252,
    name: "Double Decker",
    category: "donuts",
    image: d11,
  },
  {
    id: 228,
    name: "Chocofee",
    category: "donuts",
    image: d12,
  },
  {
    id: 58,
    name: "Brownie Blast",
    category: "donuts",
    image: d13,
  },

  {
    id: 9,
    image: bam,
    name: "Choco Cream",
    category: "bombolinis",
  },
  {
    id: 10,
    image: bam2,
    name: "Blueberry Bliss",
    category: "bombolinis",
  },
  {
    id: 11,
    image: bam1,
    name: "Biscoff Bliss",
    category: "bombolinis",
  },
  {
    id: 12,
    image: bam3,
    name: "Hazelnut Heaven",
    category: "bombolinis",
  },
  {
    id: 198,
    image: bam4,
    name: "Boston Cream",
    category: "bombolinis",
  },
  {
    id: 188,
    image: bam5,
    name: "Creme Dolce",
    category: "bombolinis",
  },
  {
    id: 13,
    image: cakes,
    name: "Blueberry",
    category: "cake",
  },
  {
    id: 16,
    image: cakes3,
    name: "Cherry  ",
    category: "cake",
  },
  {
    id: 15,
    image: cakes2,
    name: "Biscoff ",
    category: "cake",
  },
  {
    id: 14,
    image: cakes1,
    name: "Lotus Biscoff",
    category: "cake",
  },
];

const Menu = () => {
  gsap.registerPlugin(ScrollTrigger);
  const uppername = useRef();
  const lowername = useRef();
  const lastupper = useRef();
  const allslide = useRef();
  useEffect(() => {
    gsap.fromTo(
      uppername.current,
      {
        y: -200,
        opacity: 0,
        delay: 1,
        duration: 2,
      },
      {
        y: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: uppername.current,
          start: "top 50%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);

  useEffect(() => {
    gsap.fromTo(
      lastupper.current,
      {
        y: -200,
        opacity: 0,
        delay: 1,
        duration: 2,
      },
      {
        y: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: lastupper.current,
          start: "top 50%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);
  useEffect(() => {
    gsap.fromTo(
      lowername.current,
      {
        y: 200,
        opacity: 0,
        delay: 1,
        duration: 2,
      },
      {
        y: 0,
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: uppername.current,
          start: "top 50%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);

  useEffect(() => {
    const slides = allslide.current.querySelectorAll(".swiper-slide");

    gsap.fromTo(
      slides,
      {
        y: 80,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: allslide.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);

  const [activeTab, setActiveTab] = useState("donuts");

  const filteredProducts = products.filter(
    (item) => item.category === activeTab,
  );
  // console.log(activeTab);
  // console.log(filteredProducts);
  return (
    <>
      <Header />

      <section className="min-h-screen pt-3 lg:pt-10">
        <div className="max-w-7xl mx-auto px-">
          {/* Heading */}
          <div ref={uppername}>
            <div className="inline-flex items-center gap-2 border border-button-colors rounded-full px-5 py-3 mb-6">
              <span className="text-lg font-bold text-heading-color font-subheading">
                Our Menu
              </span>

              <span className="">
                <img src={heart} alt="Heart" className="w-6 h-6" />
              </span>
            </div>

            {/* HEADING */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-heading-color font-heading leading-tight">
              Your Cravings Are Calling
            </h2>

            {/* SUBTEXT */}
            <p className="text-heading-color text-lg font-medium md:text-lg font-HankRnd leading-8 ">
              Explore our range of handcrafted treats made with better
              ingredients and lots of love.
            </p>
          </div>

          {/* Tabs */}
          <div ref={lowername}>
            <div className="mt-4 border border-heading-color rounded-2xl overflow-hidden flex flex-wrap ">
              <button
                onClick={() => setActiveTab("donuts")}
                className={`flex-1 min-w-[180px] py-4 px-5 font-heading flex items-center justify-center gap-3 text-2xl font-semibold transition-all duration-300 bg-select text-heading-color  ${
                  activeTab === "donuts"
                    ? "bg-select text-heading-color rounded-xl"
                    : "bg-transparent text-heading-color hover:bg-hover rounded-xl"
                }`}
              >
                <img
                  className="w-8 h-8 object-contain"
                  src={donut}
                  alt={donut}
                />
                Donuts
              </button>

              <button
                onClick={() => setActiveTab("bombolinis")}
                className={`flex-1 min-w-[180px] py-4 px-5 font-heading flex items-center justify-center gap-3 text-2xl font-semibold transition-all duration-300 bg-select text-heading-color  ${
                  activeTab === "bombolinis"
                    ? "bg-select text-heading-color rounded-xl"
                    : "bg-transparent text-heading-color hover:bg-hover rounded-xl"
                }`}
              >
                <img
                  className="w-8 h-8 object-contain"
                  src={bombolini}
                  alt={bombolini}
                />
                Bomboloni
              </button>
              <button
                onClick={() => setActiveTab("cake")}
                className={`flex-1 min-w-[180px] py-4 px-5 font-heading flex items-center justify-center gap-3 text-2xl font-semibold transition-all duration-300 bg-select text-heading-color ${
                  activeTab === "cake"
                    ? "bg-select text-heading-color rounded-xl"
                    : "bg-transparent text-heading-color hover:bg-hover rounded-xl"
                }`}
              >
                <img className="w-8 h-8 object-contain" src={cake} alt={cake} />
                Cheesecake
              </button>
            </div>

            {/* Products Grid */}
            <div
              ref={lowername}
              className="h-[990px] overflow-auto hide-scrollbar mt-7"
            >
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 mt-7">
                {filteredProducts.map((item) => {
                  // Card UI
                  const cardContent = (
                    <div className="group bg-white overflow-hidden transition duration-300">
                      <div className="overflow-hidden rounded-2xl">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="flex justify-center items-center">
                        <h3 className="text-2xl font-black text-heading-color font-heading mt-5">
                          {item.name}
                        </h3>
                      </div>
                    </div>
                  );
                  // ONLY Cheesecake opens the details page with its image
                  // if (item.category === "cake") {
                  //   return (
                  //     <Link
                  //       key={item.id}
                  //       to="/details"
                  //       state={{ image: item.image, name: item.name }}
                  //       className="cursor-pointer block"
                  //     >
                  //       {cardContent}
                  //     </Link>
                  //   );
                  // }
                  // Donuts and Bombolonis remain normal (non-clickable)
                  return <div key={item.id}>{cardContent}</div>;
                })}
              </div>
            </div>
     
          </div>
          <Acookie />
          <Notallbrown />
          <div className="pb-16 sm:pb-16 p-5 sm:p-0">
            {/* Banner Section */}
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                },
                768: {
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 4,
                },
              }}
              className="mt-16"
            >
              <SwiperSlide>
                <img
                  src={s1}
                  alt="Banner 1"
                  className="rounded-xl w-full h-72 object-cover"
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src={s2}
                  alt="Banner 2"
                  className="rounded-xl w-full h-72 object-cover"
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src={s1}
                  alt="Banner 3"
                  className="rounded-xl w-full h-72 object-cover"
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src={s2}
                  alt="Banner 4"
                  className="rounded-xl w-full h-72 object-cover"
                />
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src={s1}
                  alt="Banner 4"
                  className="rounded-xl w-full h-72 object-cover"
                />
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>

      <div className="relative px-6  py-10 lg:py-20 bg-body-color ">
        <div className="max-w-7xl mx-auto px-5">
          <aside ref={lastupper}>
            {/* TOP TAG */}
            <div className="inline-flex items-center gap-2 border border-button-colors rounded-full px-5 py-3 backdrop-blur-sm mb-4">
              <span className="text-lg font-bold text-heading-color font-subheading capitalize">
                Everyone’s Current Obsession
              </span>

              <img src={heart} alt="Heart" className="w-6 h-6" />
            </div>

            {/* HEADING */}
            <h1 className="text-heading-color text-4xl sm:text-5xl lg:text-[64px] leading-tight font-heading font-black mb-4">
              Bestsellers
            </h1>

            {/* DESCRIPTION */}
            <p className="text-heading-color text-lg font-medium md:text-lg font-subheading leading-8 mb-10">
              Our most-loved treats, chosen again and again rich in flavour and
              unforgettable in every bite.
            </p>
          </aside>
          {/* DONUT SLIDER */}
          <div ref={allslide} className="mb-10 donut-slide">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={4}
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
                  slidesPerView: 4,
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
                      <h3 className="text-heading-color font-heading text-2xl font-black text-center">
                        {item.title}
                      </h3>

                      {/* <p className="text-heading-color text-sm font-medium  font-HankRnd   ">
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
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Menu;
