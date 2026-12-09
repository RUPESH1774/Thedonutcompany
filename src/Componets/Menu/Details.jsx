import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";

const Details = () => {
  const location = useLocation();

  const image = location.state?.image;
  const name = location.state?.name || "Cheesecake";

  // 1. Base price per item (you can change this or pass it via location.state?.price)
  const basePrice = 299; // Example price (e.g., ₹299 or $15)

  // 2. State for quantity (starts at 1)
  const [quantity, setQuantity] = useState(1);

  // 3. Handlers to increase and decrease (min 1)
  const handleIncrease = () => setQuantity((prev) => prev + 1);
  const handleDecrease = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  // 4. Calculate total price
  const totalPrice = basePrice * quantity;

  return (
    <div className="min-h-screen py-16 px-6 max-w-5xl mx-auto">
      <Link
        to="/menu"
        className="text-button-color font-bold mb-6 inline-block"
      >
        ← Back to Menu
      </Link>

      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Product Image */}
        <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-lg">
          <img
            src={image}
            alt={name}
            className="w-full h-auto object-cover rounded-2xl"
          />
        </div>

        {/* Product Info & Cart Controls */}
        <div className="w-full md:w-1/2">
          <h1 className="text-4xl font-black text-heading-color mb-2">
            {name}
          </h1>
          
            <span className="font-HankRnd text-base text-heading-color/50 font-bold ">500g</span>
          <p className="text-heading-color font-subheading capitalize text-lg mb-6">
            Handcrafted fresh cheesecake made with the finest ingredients.
          </p>

        
          <div className="mb-6">
            <span className="text-gray-400 text-sm font-medium block mb-1">
              Unit Price: ₹{basePrice}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-heading-color">
                ₹{totalPrice}
              </span>
              <span className="text-gray-500 text-sm">
                ({quantity} {quantity === 1 ? "item" : "items"})
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-6">
            {/* Fixed-width Quantity Box with evenly spaced buttons */}
            <div className="flex items-center justify-between w-36 h-12 px-2 border-2 border-button-color rounded-xl select-none">
              <button
                type="button"
                onClick={handleDecrease}
                className="w-9 h-9 flex items-center justify-center text-xl font-bold text-heading-color hover:bg-gray-100 active:bg-gray-200 rounded-lg transition-colors cursor-pointer"
              >
                −
              </button>
              <span className="font-bold text-lg text-heading-color">
                {quantity}
              </span>
              <button
                type="button"
                onClick={handleIncrease}
                className="w-9 h-9 flex items-center justify-center text-xl font-bold text-heading-color hover:bg-gray-100 active:bg-gray-200 rounded-lg transition-colors cursor-pointer"
              >
                +
              </button>
            </div>

            {/* Add to Cart Button */}
            <Link
              to={"/checkout"}
              state={{
                totalPrice: totalPrice,
                name: name,
                quantity: quantity,
                image: image,
              }}
            >
              <button
                type="button"
               
                className="w-fit h-12 bg-button-color text-white px-8 rounded-xl font-bold text-base hover:brightness-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Add to Cart</span>
                <span>•</span>
                <span>₹{totalPrice}</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
