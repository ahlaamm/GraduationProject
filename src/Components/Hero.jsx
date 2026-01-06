'use client'

import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <div className="bg-white">
      <div className="relative isolate px-6 pt-3 lg:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
            className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
          />
        </div>

        {/* جعل العناصر في اتجاه العمود في الشاشات الصغيرة وعكسها في الشاشات الكبيرة */}
        <div className="mx-auto max-w-7xl py-8 sm:py-8 lg:py-8 flex flex-col-reverse lg:flex-row items-center justify-between">
          
          {/* النص */}  
          <div className="lg:w-1/2 text-left mt-3 lg:text-left">
            <h1 className="text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
              Data analytics is the future, and we are here to help you make the most of it.
            </h1>
            <p className="mt-8 text-lg font-medium text-pretty text-gray-500 sm:text-xl/8">
              We provide specialized analytical services that help you better understand your data, predict future trends, and make smarter decisions.
            </p>
            <div className="mt-10 flex items-center justify-center lg:justify-start gap-x-6">
              <Link
                to="/contact-us"
                className="inline-block bg-indigo-600 text-white font-medium py-3 px-6 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
              >
                Get started →
              </Link>

            </div>
          </div>

          {/* الصورة */}
          <div className="lg:w-1/2 w-full mt-10 lg:mt-0 relative min-h-[300px] sm:min-h-[500px] overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&h=528&q=80" 
              alt="Descriptive text" 
              className="absolute inset-0 w-full h-full object-cover rounded-r-lg shadow-xl"
              style={{ 
                clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)',
              }}
            />
          </div>

        </div>
      </div>
    </div>
  )
}
