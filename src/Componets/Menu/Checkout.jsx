import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Data passed from Details.jsx
  const { name, image, quantity, totalPrice } = location.state || {};

  // Customer Form State
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to Payment and pass BOTH product details AND customer info
    navigate("/payment", {
      state: {
        product: { name, image, quantity, totalPrice },
        customer: formData,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/details"
          className="text-button-color font-bold text-sm mb-6 inline-block"
        >
          ← Back to Details
        </Link>
        <h1 className="text-3xl font-black text-heading-color mb-8">
          Delivery Details
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Customer Input Form */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-4"
          >
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Full Name
              </label>
              <input
                required
                type="text"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-button-color"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  required
                  type="tel"
                  name="phone"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-button-color"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Email
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-button-color"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Delivery Address
              </label>
              <textarea
                required
                rows="3"
                name="address"
                placeholder="Flat / House No, Street, Landmark"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-button-color"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  City
                </label>
                <input
                  required
                  type="text"
                  name="city"
                  placeholder="Mumbai"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-button-color"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Pincode
                </label>
                <input
                  required
                  type="text"
                  name="pincode"
                  placeholder="400001"
                  value={formData.pincode}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-button-color"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-4 bg-button-color text-white py-4 rounded-xl font-bold text-lg hover:brightness-105 active:scale-95 transition-all cursor-pointer shadow-md"
            >
              Continue to Payment →
            </button>
          </form>

          {/* Quick Order Summary */}
          <div className="md:col-span-5">
            <div className="bg-white p-6 rounded-3xl border border-gray-200">
              <h3 className="font-bold text-lg text-heading-color mb-4">
                Item Summary
              </h3>
              <div className="flex items-center gap-4 mb-4">
                {image && (
                  <img
                    src={image}
                    alt={name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                )}
                <div>
                  <h4 className="font-bold text-heading-color">{name}</h4>
                  <p className="text-sm text-gray-500">Qty: {quantity}</p>
                </div>
              </div>
              <div className="flex justify-between font-black text-xl text-heading-color pt-4 border-t border-gray-100">
                <span>Total</span>
                <span className="text-button-color">₹{totalPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
