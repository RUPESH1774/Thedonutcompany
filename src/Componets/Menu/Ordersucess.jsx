import React from "react";
import { useLocation, Link } from "react-router-dom";
import logo from "../../assets/FLogo.webp";
const OrderSuccess = () => {
  const location = useLocation();

  // Retrieve customer info and order details

  const {
    orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000),
    product,
    customer,
    date,
    paymentMethod,
  } = location.state || {};
  const totalPrice = product?.totalPrice || 299;
  const customerName = customer?.fullName || "Customer";
  // 👉 Replace with your shop WhatsApp number
  const shopWhatsAppNumber = "918383854043";
  const shopName = "The Donut Company";
  const whatsappMessage = encodeURIComponent(
    `Hi ${shopName}! I have completed payment of ₹${totalPrice} for Order #${orderId} (${customerName}). Sending Payment screenshot here.`,
  );

  const whatsappUrl = `https://wa.me/${shopWhatsAppNumber}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-gray-50 py-12  max-w-3xl mx-auto rounded-3xl border border-gray-200 shadow-sm ">
      <div className=" bg-white p-6 sm:p-10 px-4 sm:px-6">
        {/* Success Header */}
        <div className="text-center pb-8 border-b border-gray-100">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
            ✓
          </div>
          <h1 className="text-3xl font-black text-heading-color font-heading mb-2">
            Order Confirmed!
          </h1>
          <p className="text-gray-500">
            Thank you,{" "}
            <span className="font-semibold text-gray-800">
              {customer?.fullName}
            </span>
            ! Your cheesecake is being prepared.
          </p>
          <div className="mt-4 inline-block bg-gray-100 px-4 py-1.5 rounded-full text-sm font-medium text-gray-600">
            Order ID:{" "}
            <span className="text-button-color font-bold">
              {orderId || "ORD-982341"}
            </span>{" "}
            • {date}
          </div>
        </div>

        {/* Customer & Delivery Details */}
        <div className="py-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-heading-color mb-3">
            Customer & Delivery Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-gray-50 p-4 rounded-2xl">
            <div>
              <p className="text-gray-400">Customer Name</p>
              <p className="font-semibold text-gray-800">
                {customer?.fullName || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-gray-400">Phone</p>
              <p className="font-semibold text-gray-800">
                {customer?.phone || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-gray-400">Email</p>
              <p className="font-semibold text-gray-800">
                {customer?.email || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-gray-400">Payment Status</p>
              <p className="font-semibold text-emerald-600">
                Paid via {paymentMethod || "UPI"}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-gray-400">Delivery Address</p>
              <p className="font-semibold text-gray-800">
                {customer?.address}, {customer?.city} - {customer?.pincode}
              </p>
            </div>
          </div>
        </div>

        {/* Ordered Items Summary */}
        <div className="py-6 border-b border-gray-100">
          <h2 className="text-lg font-bold text-heading-color mb-3">
            Item Details
          </h2>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {product?.image && (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 rounded-xl object-cover border"
                />
              )}
              <div>
                <h3 className="font-bold text-heading-color">
                  {product?.name || "Cheesecake"}
                </h3>
                <p className="text-sm text-gray-500">
                  Qty: {product?.quantity || 1}
                </p>
              </div>
            </div>
            <p className="font-bold text-lg text-heading-color">
              ₹{product?.totalPrice || 299}
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="text-center bg-button-color text-white px-8 py-3.5 rounded-xl font-bold hover:brightness-105 transition"
          >
            Back to Home
          </Link>
          <button
            onClick={() => window.print()}
            className="border-2 border-gray-300 text-gray-700 px-6 py-3.5 rounded-xl font-bold hover:bg-gray-100 transition"
          >
            Print Receipt
          </button>
        </div>
      </div>
      {paymentMethod === "UPI" ? (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
          {/* 1. Header with Logo & Shop Name */}
          <header className="py-4 bg-heading-color px-6">
            <div className="max-w-md mx-auto flex items-center justify-center gap-3">
              <img
                src={logo}
                alt="Logo"
                className="h-9 w-auto object-contain"
              />
              <span className="text-white text-xl font-bold font-heading">
                {shopName}
              </span>
            </div>
          </header>
          {/* 2. Simple Order Confirmation & WhatsApp Button */}
          <main className="px-4 py-8 max-w-md mx-auto w-full text-center">
            {/* Checkmark */}
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold">
              ✓
            </div>
            <h1 className="text-2xl font-black text-heading-color mb-1">
              Payment & Order Done!
            </h1>
            <p className="text-gray-500 text-sm mb-6">
              Thank you, {customerName}. Your order has been placed.
            </p>
            {/* Simple Summary Box */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4 mb-6 text-sm text-gray-600 space-y-2">
              <div className="flex justify-between">
                <span>Order ID:</span>
                <span className="font-bold text-heading-color">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Amount:</span>
                <span className="font-bold text-heading-color">
                  ₹{totalPrice}
                </span>
              </div>
            </div>
            {/* WhatsApp Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 px-6 rounded-xl font-bold text-base transition-all shadow-md active:scale-95"
            >
              {/* Simple WhatsApp Icon */}
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>Send Screenshot on WhatsApp</span>
            </a>
            {/* Back Link */}
            <div className="mt-6">
              <Link
                to="/"
                className="text-sm font-semibold text-gray-500 hover:text-heading-color"
              >
                ← Back to Menu
              </Link>
            </div>
          </main>
          {/* 3. Simple Footer Bar */}
          <footer className="py-4 text-center text-xs text-gray-400">
            © {new Date().getFullYear()} {shopName}. All rights reserved.
          </footer>
        </div>
      ) : (
        <div>
          {" "}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-left mb-6">
            <div className="flex items-center gap-3.5">
              {/* Cash / Delivery Icon */}
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-xl shrink-0">
                💵
              </div>
              <div>
                <h3 className="font-bold text-amber-900 text-sm">
                  Cash on Delivery Confirmed
                </h3>
                <p className="text-xs text-amber-700 mt-0.5">
                  Please keep <span className="font-bold">₹{totalPrice}</span>{" "}
                  ready in cash or via UPI when the delivery arrives.
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 mb-6 bg-gray-100 py-2.5 px-4 rounded-full">
            <span>🛵</span>
            <span>Your order is being prepared & will arrive soon!</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderSuccess;
