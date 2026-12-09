import React, { useEffect, useRef } from "react";
import heart from "../../assets/Heart.gif";
import bowl from "../../assets/About/first.webp";
import factory from "../../assets/About/second.webp";
import house from "../../assets/About/third.webp";
import location from "../../assets/About/last.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const Heyso = () => {
  const about = useRef(null);
  gsap.registerPlugin(ScrollTrigger);
  const uppername = useRef();
  const undername = useRef();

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
          start: "top 70%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);

  useEffect(() => {
    const cards = gsap.utils.toArray(".timeline-card");

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          y: 200,
          opacity: 0,
          delay: 1,
          duration: 2,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        },
      );
    });
  }, []);

  return (
    <div
      className="bg-body-color w-full 2xl:max-w-6xl mx-auto pb-20"
      id="about"
      ref={about}
    >
      <aside className="py-2   px-4 md:px-10   2xl:max-w-6xl mx-auto ">
        <section ref={uppername} className=" mt-18">
          <aside className="flex justify-center">
              <div className="inline-flex items-center gap-2 border border-button-colors rounded-full px-3 md:px-6 py-3 mb-6">
            <span className=" text-sm md:text-lg font-bold text-heading-color font-subheading capitalize">
             Our Sweet Journey
            </span>

            <span className="">
              <img src={heart} alt="Heart" className="w-6 h-6" />
            </span>
          </div>
          </aside>

          <h2 className="font-semibold font-heading text-4xl md:text-6xl text-heading-color text-center capitalize">
            Hey, So Here’s Our Story...
          </h2>
          <p className="font-subheading text-base md:text-lg text-center text-heading-color py-5">
            A quick look back at our wildest cravings, late night kitchen
            messes, and the massive milestones that got us here.
          </p>
        </section>

        <section ref={undername} className="relative py-8">
          {/* Timeline Line */}
          <div className="absolute left-6 xl:left-1/2 top-32 2xl:top-4 h-[63%] 2xl:h-[67%] w-0.5 bg-heading-color md:-translate-x-1/2"></div>

          <div className=" timeline-card relative flex mb-16 xl:mb-0 pl-16 xl:pl-0">
            <div className="absolute left-6 xl:left-1/2 top-[67px] 2xl:-top-[16px] h-4 w-4 md:w-6 md:h-6 bg-heading-color rounded-full -translate-x-1/2 z-20"></div>
            <div className="absolute left-6 xl:left-1/2 top-14 2xl:-top-[27px] w-10 h-10 md:w-12 md:h-12 bg-rounde-color rounded-full -translate-x-1/2 z-10"></div>

            <div className="absolute left-16 -top-5  xl:top-12 2xl:-top-9 xl:left-[44%] xl:-translate-x-1/2 2xl:left-[460px]">
              <h2 className="font-heading text-2xl md:text-5xl font-bold text-heading-color">
                2020
              </h2>
            </div>

            <div className="w-full md:max-w-lg bg-white py-10 px-8 rounded-3xl  ">
              <div className="flex justify-items-start">
                <img
                  className="  h-10 w-10    md:h-16 md:w-16"
                  src={bowl}
                  alt=""
                />
              </div>

              <aside className="text-left">
                <h4 className="py-3 font-semibold text-heading-color font-heading text-xl md:text-3xl">
                  The Beginning
                </h4>

                <p className="font-subheading text-sm md:text-lg font-medium text-heading-color text-start">
                  The Donut Company was born in August 2020, shortly after the
                  first lockdown. What started in a small home kitchen had one
                  simple goal — creating bakery products that could rival the
                  world's best.
                </p>
              </aside>
            </div>
          </div>

          <div className=" timeline-card relative flex xl:justify-end mb-16 xl:mb-0 pl-16 xl:pl-0">
            <div className="absolute left-6 xl:left-1/2 top-[67px] 2xl:-top-[16px]  h-4 w-4 md:w-6 md:h-6 bg-heading-color rounded-full -translate-x-1/2 z-20"></div>
            <div className="absolute left-6 xl:left-1/2 top-14 w-10 h-10 md:w-12 md:h-12 2xl:-top-7 bg-rounde-color rounded-full -translate-x-1/2 z-10"></div>

            <div className="absolute left-16 -top-5  xl:top-12 2xl:-top-7 2xl:left-[57%] xl:left-[57%] xl:-translate-x-1/2">
              <h2 className="font-heading text-2xl md:text-5xl font-bold text-heading-color">
                2021
              </h2>
            </div>

            <div className="w-full md:max-w-lg bg-white py-10 px-8 rounded-3xl ">
              <div className="flex justify-start">
                <img
                  className="  h-10 w-10    md:h-16 md:w-16"
                  src={factory}
                  alt=""
                />
              </div>

              <aside className="text-start">
                <h4 className="py-3 font-semibold text-heading-color font-heading text-xl md:text-3xl">
                  Growing Beyond Home
                </h4>

                <p className="font-subheading text-sm lg:text-lg font-medium text-heading-color text-start">
                  As demand increased, we moved into a larger kitchen. This
                  allowed us to improve production, expand our menu, and serve
                  more dessert lovers across Pune.{" "}
                </p>
              </aside>
            </div>
          </div>

          <div className=" timeline-card relative flex mb-16 xl:mb-0 pl-16 xl:pl-0">
            <div className="absolute left-6 xl:left-1/2 top-[67px] 2xl:-top-[16px]  h-4 w-4 md:w-6 md:h-6 bg-heading-color rounded-full -translate-x-1/2 z-20"></div>
            <div className="absolute left-6 xl:left-1/2 top-14 2xl:-top-[27px] w-10 h-10 md:w-12 md:h-12 bg-rounde-color rounded-full -translate-x-1/2 z-10"></div>

            <div className="absolute left-16 -top-5  xl:top-12 2xl:-top-9 xl:left-[44%] xl:-translate-x-1/2 2xl:left-[460px]">
              <h2 className="font-heading text-2xl md:text-5xl font-bold text-heading-color">
                2024
              </h2>
            </div>

            <div className="w-full md:max-w-lg bg-white py-10 px-8 rounded-3xl  ">
              <div className="flex justify-start">
                <img
                  className="  h-10 w-10    md:h-16 md:w-16"
                  src={house}
                  alt=""
                />
              </div>

              <aside className="text-start">
                <h4 className="py-3 font-semibold text-heading-color font-heading text-xl md:text-3xl">
                  First Retail Store
                </h4>

                <p className="font-subheading text-sm md:text-lg font-medium text-heading-color text-start">
                  A major milestone arrived in April 2024 with the opening of
                  our first retail store in Baner. For the first time, customers
                  could experience our fresh creations in person.
                </p>
              </aside>
            </div>
          </div>

          {/* Today */}

          <div className="timeline-card relative flex xl:justify-end mb-16 xl:mb-0 pl-16 xl:pl-0">
            <div className="absolute left-6 xl:left-1/2 top-[67px]  2xl:-top-[16px] h-4 w-4 md:w-6 md:h-6 bg-heading-color rounded-full -translate-x-1/2 z-20"></div>
            <div className="absolute left-6 xl:left-1/2 top-14 w-10 h-10  2xl:-top-[28px] md:w-12 md:h-12 bg-rounde-color rounded-full -translate-x-1/2 z-10"></div>

            <div className="absolute left-16 -top-5 xl:top-12 xl:left-[57%] 2xl:-top-7 2xl:left-[59%] xl:-translate-x-1/2 ">
              <h2 className="font-heading text-2xl md:text-[44px] font-bold text-heading-color me-4">
                Today
              </h2>
            </div>

            <div className="w-full md:max-w-lg bg-white py-10 px-8 rounded-3xl  ">
              <div className="flex justify-start">
                <img
                  className="  h-10 w-10    md:h-16 md:w-16"
                  src={location}
                  alt=""
                />
              </div>

              <aside className="text-start">
                <h4 className="py-3 font-semibold text-heading-color font-heading text-xl md:text-3xl">
                  More Than Just Donuts
                </h4>

                <p className="font-subheading text-sm md:text-lg font-medium text-heading-color text-start">
                  Today, we operate from a professional central kitchen
                  crafting:
                  <p className="font-heading text-heading-color font-semibold text-lg">
                    • Signature Donuts & Bomboloni{" "}
                  </p>
                  <p className="font-heading text-heading-color font-semibold text-lg">
                    • Artisanal Breads{" "}
                  </p>
                  <p className="font-heading text-heading-color font-semibold text-lg">
                    • Zero-Maida Cookies{" "}
                  </p>
                  <p className="font-heading text-heading-color font-semibold text-lg">
                    • Cheesecakes & Specialty Desserts
                  </p>
                  Every product is 100% eggless, made fresh, and crafted with
                  carefully selected ingredients.
                </p>
              </aside>
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
};

export default Heyso;
