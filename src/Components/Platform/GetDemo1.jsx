import { Link } from "react-router-dom";

export default function GetDemo1() {
  return (
    <div>
          <div className="min-h-80 flex items-center justify-center px-6">
      <div className="w-full max-w-[96rem] min-h-[250px] gap-8 bg-[#121A23] text-white p-12 rounded-full shadow-lg flex flex-col sm:flex-row overflow-hidden mb-32">
        {/* Left Side */}
        <div className="w-full sm:w-1/2 flex items-center justify-center text-center sm:text-left">
          <h1 className="text-4xl sm:text-5xl">
            Ready to experience the future?
          </h1>
        </div>
        {/* Right Side */}
        <div className="w-full sm:w-1/2 flex flex-col items-center sm:items-start justify-center mt-6 sm:mt-0 text-center sm:text-left">
          <p className="text-lg opacity-90 mb-4">
            Get in touch with us to schedule a live demo and see how we can help your business grow.
          </p>
          <Link
            to="/contact-us"
            className="inline-block bg-indigo-600 text-white font-medium py-3 px-6 sm:py-4 sm:px-8 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
          >
            Chat with Us →
          </Link>
        </div>
      </div>

    </div>
    <hr className="border-black max-w-7xl m-16 mx-auto"/>
    </div>

  );
}
