import React, { useEffect, useRef } from "react";
import heart from "../../assets/Heart.gif";
// import customer from "../../assets/About/happycustomer.mp4";
import icon from "../../assets/About/icons.webp";
import icon1 from "../../assets/About/icons2.webp";
import icon2 from "../../assets/About/icons3.webp";


import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const TobeHappy = () => {
  gsap.registerPlugin(ScrollTrigger);
  const sideleft = useRef();
  const sideright = useRef();
 
  useEffect(() => {
    gsap.fromTo(
      sideleft.current,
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
          trigger: sideleft.current,
          start: "top 70%",
          toggleActions: "play none none none",
          // markers:true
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
          start: "top 30%",
          toggleActions: "play none none none",
          // markers:true
        },
      },
    );
  }, []);

  const brandBenefits = [
    {
      id: 1,
      icon: icon1,
      title: "Create Signature Experiences",
      description: "Products customers instantly recognize & remember.",
    },
    {
      id: 2,
      icon: icon,
      title: "Build Lasting Relationships",
      description: "Earning trust through consistency & care.",
    },
    {
      id: 3,
      icon: icon2,
      title: "Become a Trusted Brand",
      description: "Building a bakery customers know, trust, & recommend.",
    },
  ];
  return (
    <div className="w-full 2xl:max-w-6xl mx-auto py-28">
      <aside className="lg:flex items-center justify-center gap-5">
        <section ref={sideleft} className="space-y-5 md:px-0 px-5">
          <div className="inline-flex items-center gap-2 border border-button-colors rounded-full px-3 md:px-6 py-3 mb-6">
            <span className=" text-sm md:text-lg font-bold text-heading-color font-subheading capitalize">
              Vision
            </span>

            <span className="">
              <img src={heart} alt="Heart" className="w-6 h-6" />
            </span>
          </div>
          


          <aside className="space-y-4 ">
            <h2 className="font-heading font-semibold  text-4xl md:text-6xl   text-heading-color max-w-xl capitalize"
            >
              Because good bakery products are everywhere. Memorable ones are
              not.
            </h2>
            <p className="max-w-xl font-subheading font-medium text-lg">
              Our vision is to build a premium artisan bakery known for products
              that stand apart from the ordinary. Whether it is a classic
              favourite or a new creation, our goal remains the same: to create
              products that customers remember, recommend, and return for.
            </p>
          </aside>
        </section>
        <div ref={sideright} className=" flex justify-center mt-5">
          {/* <video
            className="w-[570px] h-[670px] rounded-2xl object-cover"
            autoPlay
            muted
            loop
            playsInline
            src={customer}
          /> */}
          <div className="space-y-10">
            {brandBenefits.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-6 rounded-3xl bg-body-color px-8 py-8 transition-all duration-300 mt-5 sm:mt-0"
              >
                {/* Icon */}
                <div className="flex h-20 w-20 shrink-0 items-center justify-center">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="h-14 w-14 object-contain"
                  />
                </div>

                {/* Content */}
                <div>
                  <h2 className="font-heading text-2xl font-semibold text-heading-color">
                    {item.title}
                  </h2>

                  <p className="mt-1 font-subheading text-base text-heading-color">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
};

export default TobeHappy;
