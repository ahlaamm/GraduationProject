'use client';

import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <div className="relative">
      <div className="relative isolate px-6 pt-6 lg:px-8">
        {/* الحاوية مع الخلفية السوداء */}
        <div 
          className="mx-auto max-w-[96rem] bg-[#121A23] px-6 py-24 sm:py-24 lg:py-28 rounded-[40px] overflow-hidden relative min-h-[720px]"
        >


          <div className="flex flex-col lg:flex-row items-center justify-between h-full">

            {/* النص على اليسار */}
            <div className="lg:w-1/2 text-left  lg:pl-12 lg:pr-8 mt-8 mr-auto">
                                  {/* Breadcrumbs في أعلى الجانب الأيسر */}
          <div className="absolute left-12 top-12  text-sm text-gray-400 z-20">
            <span>
              <Link to="/" className="hover:text-gray-300">Home</Link>
            </span>
            <span className="mx-2">&#62;</span>
            <span>Platform Overview</span>
          </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-medium tracking-tight text-white mt-6">
                The leading analytics <br />platform
              </h1>
              <p className="mt-6 text-lg sm:text-xl lg:text-xl font-medium text-gray-300">
                Quickly build and deploy analytics with an intuitive, secure, and scalable platform that makes data more accessible within every application.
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

            {/* الصورة على اليمين */}
            <div className="absolute inset-y-0 right-0 w-1/2 h-full hidden lg:block z-10">
              <img 
                src="https://cdn.sisense.com/wp-content/uploads/Platform-Overview-1.png" 
                className="w-full h-full object-cover rounded-r-[40px]"
                alt="Platform Overview"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}