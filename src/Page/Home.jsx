import React from "react";
import Header from "../Header";
import Whatareyouordering from "../Componets/landing/Whatareyouordering";
import Whatmakesyouspecial from "../Componets/landing/Whatmakesyouspecial";
import YourCravingsAreCalling from "../Componets/landing/Yourcravingsarecalling";
import Bestsellers from "../Componets/landing/Bestsellers";
import Scrollatyourownrisk from "../Componets/landing/Scrollatyourownrisk";
import FromOurKitchentoYourCraving from "../Componets/landing/FromOurKitchentoYourCraving";
import Footer from "../Footer";
import Acookie from "../Componets/landing/Acookie";
import Notallbrown from "../Componets/landing/Notallbrown";

const Home = () => {
  return (
    <div>
    <Header />
    <div className="space-y-5">
      <Whatareyouordering />
      <Whatmakesyouspecial />
      <YourCravingsAreCalling />
      <Acookie/>
      <Notallbrown/>
      <Bestsellers />
      <Scrollatyourownrisk />
      <FromOurKitchentoYourCraving />
      </div>
      <Footer />
    </div>
  );
};

export default Home;
