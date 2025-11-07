import React from "react";
import clientCover from "../assets/client-cover.png";

const ClientCover = () => {
  return (
    <div className="bg-blue-200 text-black w-full py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Section */}
        <div className="flex-1 space-y-5">
          {/* Small Welcome Text */}
          <p className="text-sm uppercase tracking-wide font-semibold text-gray-700">
            Welcome
          </p>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            <span className="text-black">Manage your </span>
            <span className="text-blue-600">Deals</span>
          </h1>

          
          
          {/* Get Started Button */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-md">
            Get Started
          </button>
        </div>

        {/* Right Section (Image) */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src={clientCover}
            alt="Client Dashboard Illustration"
            className="w-full md:w-[420px] rounded-2xl shadow-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default ClientCover;
