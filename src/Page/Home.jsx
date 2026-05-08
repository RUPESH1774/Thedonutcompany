import React from "react";
import Whatareyouordering from "../Componets/Whatareyouordering";
import Whatmakesyouspecial from "../Componets/Whatmakesyouspecial";
import Yourcravingsarecalling from "../Componets/Yourcravingsarecalling";
import Bestsellers from "../Componets/Bestsellers";
import Scrollatyourownrisk from "../Componets/Scrollatyourownrisk";
import FromOurKitchentoYourCraving from "../Componets/FromOurKitchentoYourCraving";
import Footer from "../Footer";
import Header from "../Header";

const Home = () => {
  return (
    <div className="flex flex-col items-center w-full    ">
        <Header/>
      <Whatareyouordering />
      <Whatmakesyouspecial />
      <Yourcravingsarecalling />
      <Bestsellers />
      <Scrollatyourownrisk />
      <FromOurKitchentoYourCraving />
      <Footer/>
    </div>
  );
};

export default Home;
