import React from 'react'
import { Link } from 'react-router-dom'
import img1 from "../../photos/Platform-Overview-1.jpg"
import img2 from "../../photos/Platform-Overview-2.jpg"
import img3 from "../../photos/Platform-Overview-3.jpg"


export default function FeatuerSecplatform() {
  return (
<div>
          <section className="bg-white py-40 px-6 lg:px-20">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl font-normal text-gray-900">ForeSight analytics platform capabilities</h1>
      </div>


      {/* section1 */}
      <div className="mt-32 mb-32 flex flex-col-reverse lg:flex-row items-center max-w-6xl mx-auto gap-12 lg:gap-24">

        <div className="max-w-lg lg:w-1/2 text-left">
          <h2 className="text-4xl font-light text-gray-900">Empower Your Strategic <br /> Decisions with   Data-Driven Insights, Driving Tangible Results and Measurable Success</h2>
          <p className="mt-6 text-lg text-gray-600">
          Gain in-depth analysis and detailed insights to uncover hidden opportunities and optimize performance. We help you transform raw data into actionable intelligence. lo
          </p>
          <div className="mt-8">
            <Link
              to="/contact-us"
              className="inline-block bg-indigo-600 text-white font-medium py-3 px-6 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
            >
                Chat with Us →
            </Link>
          </div>
        </div>
        <div className="lg:w-1/2 relative [h-400px]">
          <img 
            src={img1}
            alt="Analytics Visualization" 
            className="w-full h-full object-cover rounded-lg shadow-lg "
          />
        </div>
      </div>

      <hr className="border-black max-w-7xl m-16 mx-auto" />
{/* section2 */}


      <div className="mt-32 flex flex-col lg:flex-row items-center max-w-6xl mx-auto gap-12 lg:gap-24">


        <div className="lg:w-1/2 relative h-400px]">
          <img 
            src={img2} 
            alt="Analytics Visualization" 
            className="w-full h-full object-cover rounded-lg shadow-lg "
          />
        </div>
        <div className="max-w-lg lg:w-1/2 text-left">
          <h2 className="text-4xl font-light text-gray-900">Future-Proof Your Vision, Data-Driven Predictions for Assured Growth.</h2>
          <p className="mt-6 text-lg text-gray-600">
          We help you forecast product demand, optimize inventory management, and predict financial performance. Our customized predictive solutions meet your unique business needs
          </p>
          <div className="mt-8">
            <Link
              to="/contact-us"
              className="inline-block bg-indigo-600 text-white font-medium py-3 px-6 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
            >
              Chat with Us →
            </Link>
          </div>
        </div>
      </div>

      <hr className="border-black max-w-7xl m-24 mx-auto" />
{/* section3 */}
<div className="mt-32 mb-32 flex flex-col-reverse lg:flex-row items-center max-w-6xl mx-auto gap-12 lg:gap-24">

<div className="max-w-lg lg:w-1/2 text-left">
  <h2 className="text-4xl font-light text-gray-900">Empower Your Strategic <br /> Decisions with   Data-Driven Insights, Driving Tangible Results and Measurable Success</h2>
  <p className="mt-6 text-lg text-gray-600">
  Gain in-depth analysis and detailed insights to uncover hidden opportunities and optimize performance. We help you transform raw data into actionable intelligence.
  </p>
  <div className="mt-8">
    <Link
      to="/contact-us"
      className="inline-block bg-indigo-600 text-white font-medium py-3 px-6 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
    >
      Chat with Us →
    </Link>
  </div>
</div>
<div className="lg:w-1/2 relative h-400px]">
  <img 
    src={img3}
    alt="Analytics Visualization" 
    className="w-full h-full object-cover rounded-lg shadow-lg "
  />
</div>
</div>
<hr className="border-black max-w-7xl m-16 mx-auto" />
    </section>


    </div>



  )
}
