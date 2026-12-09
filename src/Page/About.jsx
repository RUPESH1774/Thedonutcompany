import React from "react";
import Heyso from "../Componets/about/Heyso";
// import Themaker from "../Componets/about/Themaker";
import Baking from "../Componets/about/Baking";
import TobeHappy from "../Componets/about/TobeHappy";
import Header from "../Header";
import Footer from "../Footer";
import Scrollatyourownrisk from "../Componets/landing/Scrollatyourownrisk";

const About = () => {

  return (
    <div >
      <Header />
      <Heyso />
      {/* <Themaker /> */}
      <TobeHappy />
      <Baking />
      <Scrollatyourownrisk/>
      <Footer />
    </div>
  );
};

export default About;
