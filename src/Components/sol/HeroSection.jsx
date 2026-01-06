'use client';
import img from "../../photos/solutions-hero-768x431.jpg"
import { Link } from 'react-router-dom';

export default function HeroSection() {
  return (
    <div className="relative">
      <div className="relative isolate px-6 pt-6 lg:px-8">
        {/* الحاوية مع الخلفية السوداء */}
        <div 
          className="mx-auto max-w-[96rem] bg-[#121A23] px-6 py-24 sm:py-24 lg:py-28 rounded-[40px] overflow-hidden relative max-h-[720px]"
        >
          {/* Breadcrumbs في أعلى الجانب الأيسر */}
          <div className="absolute left-6 top-6 text-sm text-gray-400 z-10">
            <span>
              <Link to="/" className="hover:text-gray-300">Home</Link>
            </span>
            <span className="mx-2">&#62;</span>
            <span>Solutions Overview</span>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between h-full">
            {/* الصورة على اليسار */}
            <div className="absolute inset-y-0 left-0 w-1/2 h-full hidden lg:block">
              <img 
                src={img} 
                className="w-full h-full object-cover rounded-l-[40px]"
                alt="Platform Overview"
              />
            </div>

            {/* النص على اليمين */}
            <div className="lg:w-1/2 text-left lg:pr-12 lg:pl-8 -mt-16 ml-auto">
              <h1 className="text-6xl sm:text-5xl lg:text-8xl font-medium tracking-tight text-white mt-6">
                
                  Bridge the gap between insights and action      
              </h1>
              <p className="mt-6 text-lg sm:text-xl lg:text-xl font-medium text-gray-300">
              ForeSight offers a complete set of tools to help businesses seamlessly integrate actionable analytics into applications, ensuring outstanding customer experiences.
              </p>
              {/* زر "Chat with Us" على اليسار */}
              <div className="mt-16 -mb-16 flex items-center justify-start gap-x-6">
                <Link
                  to="/contact-us"
                  className="inline-block bg-indigo-600 text-white font-medium py-3 px-6 sm:py-4 sm:px-8 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
                >
                  Chat with Us →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}