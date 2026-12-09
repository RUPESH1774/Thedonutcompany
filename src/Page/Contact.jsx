import React from "react";
import Header from "../Header";
import Footer from "../Footer";
import LetKeep from "../Componets/Contact/LetKeep";
import Toosweet from "../Componets/Contact/Toosweet";

const Contact = () => {

  return (
    <div  className="space-y-10">
      <Header />
      <LetKeep />
      <Toosweet />
      <Footer />
    </div>
  );
};

export default Contact;
