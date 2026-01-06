'use client'

import { Link } from 'react-router-dom'

export default function FeatureSection() {
  return (
    <div>
          <section className="bg-white py-40 px-6 lg:px-20">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl font-medium text-gray-900">Bridge the gap between insights and action</h1>
        <p className="m-12 text-2xl font-light text-gray-700 max-w-5xl mx-auto">
          Transform insights into action by empowering app creators to seamlessly integrate interactive analytics into their products and applications, driving smarter, data-driven decisions.
        </p>
      </div>

      <hr className="border-black max-w-7xl mt-16 mx-auto" />
      {/* section1 */}
      <div className="mt-32 mb-32 flex flex-col-reverse lg:flex-row items-center max-w-6xl mx-auto gap-12 lg:gap-24">

        <div className="max-w-lg lg:w-1/2 text-left">
          <h2 className="text-4xl font-light text-gray-900">Empower Your Strategic <br /> Decisions with   Data-Driven Insights, Driving Tangible Results and Measurable Success</h2>
          <p className="mt-6 text-lg text-gray-600">
          Gain in-depth analysis and detailed insights to uncover hidden opportunities and optimize performance. We help you transform raw data into actionable intelligence.
          </p>
          <div className="mt-8">
            <Link
            
              to="/services"
              className="inline-block bg-indigo-600 text-white font-medium py-3 px-6 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
            >
              Learn more →
            </Link>
          </div>
        </div>
        <div className="lg:w-1/2 relative h-400px]">
          <img 
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=700&q=80" 
            alt="Analytics Visualization" 
            className="w-full h-full object-cover rounded-lg shadow-lg "
          />
        </div>
      </div>

{/* section2 */}


      <div className="mt-32 flex flex-col lg:flex-row items-center max-w-6xl mx-auto gap-12 lg:gap-24">


        <div className="lg:w-1/2 relative h-400px]">
          <img 
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=700&q=80" 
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
              to="/services"
              className="inline-block bg-indigo-600 text-white font-medium py-3 px-6 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
            >
              Learn more →
            </Link>
          </div>
        </div>
      </div>
{/* section3 */}
<div className="mt-32 mb-32 flex flex-col-reverse lg:flex-row items-center max-w-6xl mx-auto gap-12 lg:gap-24">

<div className="max-w-lg lg:w-1/2 text-left">
  <h2 className="text-4xl font-light text-gray-900">Empower Your Strategic <br /> Decisions with   Data-Driven Insights, Driving Tangible Results and Measurable Success</h2>
  <p className="mt-6 text-lg text-gray-600">
  Gain in-depth analysis and detailed insights to uncover hidden opportunities and optimize performance. We help you transform raw data into actionable intelligence.
  </p>
  <div className="mt-8">
    <Link
      to="/services"
      className="inline-block bg-indigo-600 text-white font-medium py-3 px-6 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
    >
      Learn more →
    </Link>
  </div>
</div>
<div className="lg:w-1/2 relative h-400px]">
  <img 
    src="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=700&q=80" 
    alt="Analytics Visualization" 
    className="w-full h-full object-cover rounded-lg shadow-lg "
  />
</div>
</div>

    </section>
 

    <hr className="border-black max-w-7xl mx-auto" />
    

    </div>




  )
}
