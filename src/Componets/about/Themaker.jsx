import React, { useEffect, useRef } from "react";
import heart from "../../assets/Heart.gif";
import employes from "../../assets/About/employeesss.webp";
import employees from "../../assets/About/employee.webp";
import employeees from "../../assets/About/employees.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Themaker = () => {
  gsap.registerPlugin(ScrollTrigger);
  const uppername = useRef();
  const employeeRef = useRef(null);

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
    gsap.fromTo(
      ".employee-card",
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: employeeRef.current,
          start: "top 65%",
          toggleActions: "play none none none",
        },
      },
    );
  }, []);

  return (
    <div className="w-full 2xl:max-w-6xl mx-auto pb-10">
      <div ref={uppername} className="w-full max-w-7xl mx-auto px-4 pb-10">
        <div className="space-y-3">
          <button className="mt-24 flex gap-3 border border-button-colors rounded-full px-4 py-3 ">
            <p className="font-subheading font-bold text-lg text-heading-color ">Say Hello!</p>
            <img className="w-6 h-6" src={heart} alt="" />
          </button>

          <h2 className="font-semibold font-heading text-4xl md:text-6xl text-heading-color ">
            The makers behind the magic
          </h2>

          <p className="font-subheading text-base md:text-lg font-medium text-heading-color max-w-3xl ">
            The passionate chefs and bakers who get to the kitchen before dawn
            just to craft your daily cravings fresh from scratch.
          </p>
        </div>
      </div>
      <aside
        ref={employeeRef}
        className="md:flex justify-evenly py-7 gap-5  text-center"
      >
        <div className="space-y-3 employee-card">
          <img src={employees} alt="" className="mx-auto" />
          <div className="space-y-1">
            <h3 className="font-heading font-semibold text-2xl md:text-3xl text-heading-color ">
              Rohan Kulkarni
            </h3>
            <p className="font-subheading text-base md:text-lg text-heading-color font-medium">
              Pastry Chef & Flavor Genius
            </p>
          </div>
        </div>
        <div className="space-y-3 mt-5 md:mt-0 employee-card">
          <img src={employes} alt="" className="mx-auto" />
          <div className="space-y-1">
            <h3 className="font-heading font-semibold text-2xl md:text-3xl text-heading-color ">
              Aisha Sharma
            </h3>
            <p className="font-subheading text-base md:text-lg text-heading-color font-medium">
              Head Chef & Founder
            </p>
          </div>
        </div>
        <div className="space-y-3 mt-5 md:mt-0  employee-card" >
          <img src={employeees} alt="" className="mx-auto" />
          <div className="space-y-1">
            <h3 className="font-heading font-semibold text-2xl md:text-3xl text-heading-color ">
              Sanket Joshi
            </h3>
            <p className="font-subheading text-base md:text-lg text-heading-color font-medium">
              Artisan Baker
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Themaker;
