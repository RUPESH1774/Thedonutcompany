import React, { useEffect, useRef, useState } from "react";
import heart from "../../assets/Heart.gif";
import Icons from "../../assets/Common/icons";
import email from "../../assets/Common/email.webp";
import message from "../../assets/Contact/message.svg";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const LetKeep = () => {
  const [form, setForm] = useState({
    name: "",
    number: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handlechange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handlesumbit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.number || !form.message) {
      alert("Please fill all the fields.");
      return;
    }
    setLoading(true);
    try {
      const formData = new URLSearchParams();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("number", form.number);
      formData.append("message", form.message);

      const SCRIPT_URL =
        "https://script.google.com/macros/s/AKfycbwLn4ovpdv2VQhoXG3SFWZUtW2qvSquOwfEWIzazJBykWVqCCH3UwmVAUQGpjimyg18/exec";
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: formData,
      });
      alert("Message Sent Successfully!");
      setForm({
        name: "",
        email: "",
        number: "",
        message: "",
      });
    } catch (error) {
      console.error("Form submission error:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  ////////////////////////////////////////////////////////////////////
  const contact = useRef(null);
  gsap.registerPlugin(ScrollTrigger);

  const formRef = useRef(null);
  const upperpart = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      upperpart.current,
      {
        y: -100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        // stagger: 0.2,
        scrollTrigger: {
          trigger: upperpart.current,
          start: "top 70%",
        },
      },
    );
  }, []);

  useEffect(() => {
    gsap.fromTo(
      formRef.current.querySelectorAll(".filed"),
      {
        y: -100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        // stagger: 0.2,
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 70%",
        },
      },
    );
  }, []);
  return (
    <div
      id="contact"
      ref={contact}
      className="w-full 2xl:max-w-6xl mx-auto pb-10"
    >
      <aside className="bg-body-color py-7 space-y-7 ">
        <div ref={upperpart} className="space-y-5">
          <aside className="flex justify-center ">
            <div className=" flex gap-3 border border-button-colors rounded-full px-4 py-3 ">
              <p className="font-subheading font-bold text-lg ">Say Hello!</p>
              <img className="w-6 h-6" src={heart} alt="" />
            </div>
          </aside>
          <section className="text-center space-y-3">
            <h2 className="font-bold font-heading text-heading-color text-4xl md:text-6xl ">
              Let's Keep in Touch
            </h2>
            <p className="font-HankRnd text-lg font-normal text-heading-color max-w-xl mx-auto">
              Have a question? Drop us a line, and we'll get back to you sooner
              than you can eat a cookie!
            </p>
          </section>
        </div>
        <div ref={formRef} className="flex justify-center flex-1  ">
          <form
            onSubmit={handlesumbit}
            id="form"
            className="flex flex-col gap-4 w-full max-w-lg"
          >
            <div className=" filed flex items-center rounded-xl px-6 py-4 w-full bg-white">
              <Icons.Profile className="text-button-colors w-7 h-7 mr-4" />

              <input
                type="text"
                name="name"
                id="name"
                value={form.name}
                onChange={handlechange}
                placeholder="Your Full Name"
                className="bg-white w-full outline-none placeholder:text-placeholder font-subheading text-lg"
              />
            </div>

            <div className=" filed flex items-center rounded-xl px-6 py-4 w-full bg-white">
              <Icons.Phone className="text-button-colors w-7 h-7 mr-4" />

              <input
                type="number"
                name="number"
                id="number"
                placeholder="Your 10-Digit Contact No."
                value={form.number}
                onChange={handlechange}
                className="bg-white w-full outline-none text-lg text-gray-700 placeholder:text-placeholder"
              />
            </div>
            <div className=" filed flex items-center rounded-xl px-6 py-4 w-full bg-white">
              <img
                className="text-button-colors w-6 h-6 mr-4"
                src={email}
                alt=""
              />
              <input
                type="email"
                name="email"
                id="email"
                value={form.email}
                onChange={handlechange}
                placeholder="Your Email Address"
                className="bg-white w-full outline-none text-lg text-gray-700 placeholder:text-placeholder"
              />
            </div>
            <div className=" filed flex items- rounded-xl px-6 py-4 w-full bg-white">
              <img
                className="text-button-colors w-6 h-6 mr-4"
                src={message}
                alt="message"
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handlechange}
                placeholder="Your Message"
                className="w-full h-40 p-4 bg-white outline-none text-lg text-gray-700 placeholder:text-placeholder resize-none overflow-hidden"
              />
            </div>
            <div className="flex justify-center mt-4">
              <div className="border border-button-color p-1 rounded-xl">
                <button
                  type="submit"
                  isabled={loading}
                  className=" rounded-xl border border-cyan-300 bg-cyan-500 px-6 py-3 text-white "
                >
                  <div className=" flex items-center gap-2 transition hover:scale-105 cursor-pointer">
                    <span className="text-lg font-subheading font-bold capitalize">
                      {loading ? "Sending..." : "    send your message"}
                    </span>
                    <Icons.Right />
                  </div>
                </button>
              </div>
            </div>
          </form>
        </div>
      </aside>
    </div>
  );
};

export default LetKeep;
