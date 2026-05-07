import React from "react";
import Whatareyouordering from "../Componets/Whatareyouordering";
import Whatmakesyouspecial from "../Componets/Whatmakesyouspecial";
import Yourcravingsarecalling from "../Componets/Yourcravingsarecalling";
import Bestsellers from "../Componets/Bestsellers";
import Scrollatyourownrisk from "../Componets/Scrollatyourownrisk";
import FromOurKitchentoYourCraving from "../Componets/FromOurKitchentoYourCraving";

const Home = () => {
  return (
    <div className="flex flex-col items-center w-full max-w-360 mx-auto ">
      <Whatareyouordering />
      <Whatmakesyouspecial />
      <Yourcravingsarecalling />
      <Bestsellers />
      <Scrollatyourownrisk />
      <FromOurKitchentoYourCraving />
      
    </div>
  );
};

export default Home;
