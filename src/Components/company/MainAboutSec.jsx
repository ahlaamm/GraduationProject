import React from "react";
import { Link } from 'react-router-dom';

const MainAboutSec = () => {
  return (
    <section className="bg-white py-12 ">
      <div className="container mx-auto px-10 lg:px-16">  
        
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-900 mb-6 ml-10">
          <span>
            <Link to="/" className="hover:text-gray-300">Home</Link>
          </span>
          <span className="mx-2">&#62;</span>
          <span>About us</span>
        </nav>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row items-start justify-between">
          
          {/* Left Side - Image */}
          <div className="lg:w-1/2 w-full mb-8 lg:mb-0 order-2 lg:order-1">
            <img
              src="https://cdn.sisense.com/wp-content/uploads/about-hero-img.png"
              alt="About Hero"
              className="w-full max-w-[850px] max-h-[620px] mx-auto animate-fadeIn"
            />
          </div>

          {/* Right Side - Text */}
          <div className="lg:w-1/2 w-full order-1 lg:order-2 pt-4 pr-28 lg:pl-10">
            <h1 className="text-5xl lg:text-8xl text-gray-900 mb-4">
              Your <span className="hidden lg:inline"> <br /> </span> products, <span className="hidden lg:inline"> <br /> </span> our <span className="hidden lg:inline"> <br /> </span> analytics.
            </h1>
            <p className="text-sm lg:text-xl text-gray-700 leading-relaxed font-medium ">
              ForeSight accelerates product innovation through AI/ML capabilities. Our global analytics platform lets customers drive better, faster decisions for their business and end users.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainAboutSec;