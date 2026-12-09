import React, { use, useEffect, useRef } from "react";
import Heart from "../../assets/heart.gif";
import Icons from "../../assets/Common/icons";
import scrollt from "../../assets/Scroll/scrolltop.png";
import scrollt1 from "../../assets/Scroll/scrolltop1.png";
import scrollt2 from "../../assets/Scroll/scrolltop2.png";
import scrollt3 from "../../assets/Scroll/scrolltop3.png";
import scrollB from "../../assets/Scroll/scrollB1.png";
import scrollB1 from "../../assets/Scroll/scrollB2.png";
import scrollB2 from "../../assets/Scroll/scrollB3.jpeg";
import scrollB3 from "../../assets/Scroll/scrollB4.png";
import scrollB4 from "../../assets/Scroll/scrollB5.png";
import scrollB5 from "../../assets/Scroll/scrollB6.png";
import "../../index.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const Scrollatyourownrisk = () => {
  gsap.registerPlugin(ScrollTrigger);

  const social = useRef(null);

  gsap.registerPlugin(ScrollTrigger);
  const boxref2 = useRef();
  const boxref21 = useRef();
  const boxref22 = useRef();
  const boxref23 = useRef();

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
          start: "top 70%",
          toggleActions: "play none none none",
        },
      },
    );
    gsap.fromTo(
      boxref21.current,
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
          start: "top 70%",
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
    gsap.fromTo(
      boxref23.current,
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

  const topImages = [
    scrollt,
    scrollt1,
    scrollt2,
    scrollt3,
    scrollt,
    scrollt1,
    scrollt2,
    scrollt3,
  ];
  const bottomImages = [
    scrollB,
    scrollB1,
    scrollB2,
    scrollB3,
    scrollB4,
    scrollB5,
  ];
  return (
    <div
      className="w-full mt-28 px-4 md:px-12   2xl:max-w-6xl mx-auto pb-20"
      id="social"
      ref={social}
    >
      {/* // <div className="w-full mt-28 px-4 md:px-10"> */}
      <section className="text-center w-full space-y-5">
        <div className="flex justify-center ">
          <button
            ref={boxref22}
            className="flex items-center gap-2 border border-button-colors px-4 sm:px-5 py-2 sm:py-3 rounded-full"
          >
            <span className="font-subheading text-heading-color font-bold text-base sm:text-lg">
              Sweet Feed
            </span>
            <img className="h-6 sm:h-8" src={Heart} alt="Heart" />
          </button>
        </div>
        <div className="w-full space-y-5 sm:space-y-4">
          <h2
            ref={boxref23}
            className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center text-heading-color py-3 capitalize leading-tight"
          >
            Scroll at your own risk
          </h2>

          <div ref={boxref2} className="w-full ">
            <Swiper spaceBetween={20} slidesPerView={"auto"} grabCursor={true}>
              {topImages.map((item, index) => (
                <SwiperSlide
                  key={index}
                  className="!w-[300px] sm:!w-[250px] lg:!w-[350px]"
                >
                  <div className="relative h-[260px] sm:h-[250px] lg:h-[270px] rounded-2xl overflow-hidden group cursor-pointer">
                    <img
                      src={item}
                      alt="Instagram"
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                      <button className="text-white px-4 sm:px-5 py-2 rounded-full font-semibold text-sm sm:text-base flex items-center gap-3">
                        <Icons.instagram className="text-white text-xl sm:text-2xl font-normal" />
                        <span className="font-HankRnd text-white font-normal text-lg cursor-pointer">
                          View Post
                        </span>
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Bottom Row */}
          <div ref={boxref21} className="w-full ">
            <Swiper spaceBetween={20} slidesPerView={"auto"} grabCursor={true}>
              {bottomImages.map((item, index) => (
                <SwiperSlide
                  key={index}
                  className="!w-[200px] sm:!w-[230px] lg:!w-[250px]"
                >
                  <div className="relative  h-[220px] sm:h-[250px] lg:h-[270px]  rounded-2xl overflow-hidden group cursor-pointer">
                    <img
                      src={item}
                      alt="Instagram"
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                      <button className="text-white px-4 sm:px-5 py-2 rounded-full font-semibold text-sm sm:text-base flex items-center gap-5">
                        <Icons.instagram className="text-white text-xl sm:text-2xl font-normal" />
                        <span className=" text-white font-normal text-lg font-HankRnd cursor-pointer">
                          View Post
                        </span>
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
        <a
          href="https://www.instagram.com/tdcdonuts/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="flex justify-center py-3 px-2 cursor-pointer">
            <div className="border-2 border-button-colors rounded-xl p-1">
              <button className="bg-button-colors flex items-center justify-center gap-3 sm:gap-4 rounded-xl px-4 sm:px-6 py-3 sm:py-4 w-full sm:w-auto cursor-pointer ">
                <div className="hover:scale-105 flex gap-3 items-center">
                  <span className="font-subheading font-bold text-sm sm:text-lg text-white ">
                    Follow Us On Instagram
                  </span>
                  <Icons.instagram className="text-white text-xl sm:text-2xl font-normal" />
                </div>
              </button>
            </div>
          </div>
        </a>
      </section>
    </div>
  );
};

export default Scrollatyourownrisk;
