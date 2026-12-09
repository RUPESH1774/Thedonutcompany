import React, { useEffect, useRef } from "react";
import heart from "../../assets/heart.gif";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import icon1 from "../../assets/licons.webp";
import icon2 from "../../assets/licons1.webp";
import icon3 from "../../assets/licons2.webp";

import bread from "../../assets/bread1.webp";
import breads from "../../assets/breads.webp";
import bun from "../../assets/bun.webp";
import bun1 from "../../assets/bun1.webp";

const Notallbrown = () => {
  const products = [
    {
      id: 1,
      image: breads,
      title: "100% whole wheat bread",
    },
    {
      id: 2,
      image: bun,
      title: "100% whole wheat bread",
    },
    {
      id: 3,
      image: bun1,
      title: "100% whole wheat Korean Buns",
    },
    {
      id: 4,
      image: bread,
      title: "100% Real multigrain bread",
    },
  ];
  gsap.registerPlugin(ScrollTrigger);

  const boxref2 = useRef();
  const boxref22 = useRef();

  useEffect(() => {
    gsap.fromTo(
      boxref2.current,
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
          trigger: boxref2.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);

  useEffect(() => {
    gsap.fromTo(
      boxref22.current,
      {
        y: 200,
        opacity: 0,
        delay: 0,
        duration: 1,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: boxref22.current,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);
  return (
    <div>
      <aside className="w-full bg-white sm:py-20  py-10 px-4 md:px-1">
        <section className="mx-auto w-full 2xl:max-w-6xl px-3 space-y-4">
          <div ref={boxref2}>
            <aside className="text-center ">
              <div className="inline-flex items-start gap-2 border border-button-colors rounded-full px-3 md:px-6 py-2  backdrop-blur-sm mb-6 mt-5 sm:mt-0">
                <span className=" text-sm md:text-lg font-bold text-heading-color font-subheading capitalize">
                  Honest Bread
                </span>

                <img src={heart} alt="Heart" className="w-6 h-6" />
              </div>
            </aside>

            <aside className="text-center">
              <h2 className="text-heading-color text-4xl md:text-5xl lg:text-[64px] leading-tight font-black mb-6 font-heading capitalize">
                Not all brown bread is truly whole wheat.
              </h2>
              <p className="text-heading-color text-sm md:text-lg font-medium lg:text-xl font-subheading leading-8 mb-8">
                Our Honest Bread is made with 100% whole wheat flour and
                contains no maida. Every ingredient serves a purpose and every
                claim is
                <br />
                backed by what goes into the dough.
              </p>
            </aside>
          </div>

          <div className="flex flex-col lg:flex-row justify-center gap-10 mt-10 ">
            <aside className="bg-icons-bg rounded-xl px-6 py-5 flex items-center gap-6 flex-1 max-w-sm">
              <img
                src={icon1}
                alt="Whole Wheat Goodness"
                className=" w-9 h-9  md:w-12 md:h-12 "
              />
              <p className="font-semibold lg:font-bold text-base lg:text-lg font-HankRnd text-heading-color">
                Whole Wheat Goodness
              </p>
            </aside>

            <aside className="bg-icons-bg rounded-xl px-6 py-5 flex items-center gap-6 flex-1 max-w-sm">
              <img
                src={icon2}
                alt="Soft & Freshly Baked"
                className=" w-9 h-9  md:w-12 md:h-12 "
              />
              <p className="font-semibold lg:font-bold text-base lg:text-lg font-HankRnd text-heading-color">
                Soft & Freshly Baked
              </p>
            </aside>

            <aside className="bg-icons-bg rounded-xl px-6 py-5 flex items-center gap-6 flex-1 max-w-sm">
              <img
                src={icon3}
                alt="Soft & Freshly Baked"
                className=" w-9 h-9  md:w-12 md:h-12 "
              />
              <p className="font-semibold lg:font-bold text-base lg:text-lg font-HankRnd text-heading-color">
                Honest Ingredients
              </p>
            </aside>
          </div>

          <aside
            ref={boxref22}
            className="flex flex-col lg:flex-row justify-center gap-7 mt-10 "
          >
            {products.map((item) => (
              <div key={item.id} className="group">
                <div className="overflow-hidden rounded-3xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-72 w-full rounded-3xl object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-5 font-heading text-2xl sm:text-lg font-bold text-heading-color md:text-xl text-center">
                  {item.title}
                </h3>
              </div>
            ))}
          </aside>
        </section>
      </aside>
    </div>
  );
};

export default Notallbrown;
