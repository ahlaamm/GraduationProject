import { Link } from "react-router-dom";

export default function GetDemo() {
  return (
    <div className="min-h-80 flex items-center justify-center bg-gradient-to-r from-gray-300 to-indigo-950 text-white px-6">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold sm:text-5xl">
          Ready to experience the future?
        </h1>
        <p className="mt-4 text-lg opacity-90">
          Get in touch with us to schedule a live demo and see how we can help your business grow.
        </p>
        <Link
          to="/contact-us"
          className="mt-6 inline-block bg-white text-indigo-600 font-semibold py-3 px-8 rounded-full shadow-md transition-all duration-300 hover:bg-gray-200 hover:scale-105 hover:shadow-lg"
        >
          Get a Demo →
        </Link>
      </div>
    </div>
  );
} 