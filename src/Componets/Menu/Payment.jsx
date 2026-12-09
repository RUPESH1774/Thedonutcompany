import React, { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";

import QR from "../../assets/QR.svg";
import logo from "../../assets/mainLogo.webp";
const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Safely retrieve data passed from details page
  const totalPrice =
    location?.state?.product?.totalprice ||
    location?.state?.product?.totalPrice 
  const itemName = location?.state?.product?.name;
  const quantity = location?.state?.product?.quantity;
  const image = location?.state?.product?.image;

  // Selected payment method state
  const [selectedMethod, setSelectedMethod] = useState("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);

      // Generate random Order ID
      const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);

      // Navigate to Order Success Page
      navigate("/order-success", {
        state: {
          orderId,
          date: new Date().toLocaleDateString(),
          paymentMethod: selectedMethod.toUpperCase(),
          product: location.state?.product,
          customer: location.state?.customer,
        },
      });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Link */}
        <Link
          to="/details"
          className="text-button-color font-bold text-sm inline-flex items-center gap-1 mb-8 hover:underline"
        >
          ← Back to Details
        </Link>

        <h1 className="text-3xl sm:text-4xl font-black text-heading-color font-heading mb-8">
          Checkout & Payment
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT COLUMN: Payment Methods */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl font-bold text-heading-color mb-3">
              Select Payment Method
            </h2>

            {/* 1. UPI */}
            {/* UPI Card Container */}
            <div
              className={`rounded-2xl border-2 transition-all duration-300 ease-in-out overflow-hidden ${
                selectedMethod === "upi"
                  ? "border-button-color bg-cyan-50/40 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              {/* Clickable Header */}
              <label className="flex items-center justify-between p-4 cursor-pointer select-none">
                <div className="flex items-center gap-4">
                  {/* Logo on Left */}
                  <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center p-2 shadow-sm transition-transform duration-200 hover:scale-105">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-7 h-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        d="M12 2L3 9V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V9L12 2Z"
                        stroke="#00AEEF"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9 14L12 17L15 14"
                        stroke="#00AEEF"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div>
                    <p className="font-bold text-heading-color">UPI / QR</p>
                    <p className="text-xs text-gray-500">
                      Google Pay, PhonePe, Paytm
                    </p>
                  </div>
                </div>

                {/* Radio button with smooth scale */}
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  checked={selectedMethod === "upi"}
                  onChange={() => setSelectedMethod("upi")}
                  className="w-5 h-5 accent-button-color cursor-pointer transition-transform duration-200 active:scale-90"
                />
              </label>

              {/* Smooth Opening / Collapsing Section */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  selectedMethod === "upi"
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0 pointer-events-none"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 pt-1">
                    <img
                      className="object-contain h-28 lg:h-52  mx-auto"
                      src={QR}
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Cash on Delivery */}
            <label
              className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                selectedMethod === "cod"
                  ? "border-button-color bg-cyan-50/50 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Cash Logo on Left */}
                <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center p-2 shadow-sm">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-heading-color"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <circle cx="12" cy="12" r="3" />
                    <line x1="6" y1="12" x2="6.01" y2="12" />
                    <line x1="18" y1="12" x2="18.01" y2="12" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-heading-color">
                    Cash on Delivery
                  </p>
                  <p className="text-xs text-gray-500">
                    Pay cash or UPI upon delivery
                  </p>
                </div>
              </div>
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={selectedMethod === "cod"}
                onChange={() => setSelectedMethod("cod")}
                className="w-5 h-5 accent-button-color cursor-pointer"
              />
            </label>
          </div>

          {/* RIGHT COLUMN: Order Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-5 border border-heading-color/50  sticky top-10">
              <img src={logo} className="-ml-4 py-2" alt="" />
              <h2 className="text-xl font-bold text-heading-color mb-4">
                Order Summary
              </h2>

              {/* Item Info */}
              <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                {image && (
                  <img
                    src={image}
                    alt={itemName}
                    className="w-16 h-16 rounded-xl object-cover border border-gray-100"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-heading-color truncate">
                    {itemName}
                  </h3>
                  <p className="text-sm text-gray-500">Qty: {quantity}</p>
                </div>
                <span className="font-bold text-heading-color">
                  ₹{totalPrice}
                </span>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2.5 py-4 border-b border-gray-100 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Item Total</span>
                  <span>₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className="text-emerald-600 font-medium">FREE</span>
                </div>
              </div>

              {/* Total Payable */}
              <div className="flex justify-between items-center py-4">
                <span className="font-bold text-lg text-heading-color">
                  Total Payable
                </span>
                <span className="font-black text-2xl text-button-color">
                  ₹{totalPrice}
                </span>
              </div>

              {/* Complete Payment Button */}
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full mt-2 bg-button-color text-white py-4 px-6 rounded-2xl font-bold text-lg hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-75"
              >
                {isProcessing ? (
                  <span>Processing...</span>
                ) : selectedMethod === "cod" ? (
                  <span>Pay ₹{totalPrice} on Delivery</span>
                ) : (
                  <>
                    <span>Pay ₹{totalPrice}</span>
                    <span>→</span>
                  </>
                )}
              </button>

              <p className="text-center text-xs text-gray-400 mt-4">
                🔒 100% Safe & Secure Payments
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
