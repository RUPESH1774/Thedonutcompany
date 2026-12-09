import React from "react";
import Home from "./Page/Home";
import About from "./Page/About";
import Contact from "./Page/Contact";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Menu from "./Page/Menu";

import Scrolltop from "./assets/Common/Scrolltop";
import Details from "./Componets/Menu/Details";
import Payment from "./Componets/Menu/Payment";
import Checkout from "./Componets/Menu/Checkout";
import OrderSuccess from "./Componets/Menu/Ordersucess";

const App = () => {
  return (
    <BrowserRouter>
      <Scrolltop />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/menu" element={<Menu />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/details" element={<Details />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/order-success" element={<OrderSuccess />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
