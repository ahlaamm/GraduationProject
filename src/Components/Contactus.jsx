import React, { useState } from "react";
import { Link } from "react-router-dom";
import { XMarkIcon } from "@heroicons/react/24/outline";
import imgHeader from "../photos/Demo-Header-1.png";
import LogoCarousel from "./LogoCarouse";
import MainContactus from "./MainContactus";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Contactus = () => {
  const [showForm, setShowForm] = useState(false);
  const [globalLoading, setGlobalLoading] = useState(false);
  const [formData, setFormData] = useState({
    Email: "",
    Name: "",
    Phone: "",
    Company: "",
    Industry: "",
    Jobtitle: "",
    Massege: "",
    consent: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGlobalLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('Email', formData.Email);
      formDataToSend.append('Name', formData.Name);
      formDataToSend.append('Phone', formData.Phone);
      formDataToSend.append('Company', formData.Company);
      formDataToSend.append('Industry', formData.Industry);
      formDataToSend.append('Jobtitle', formData.Jobtitle);
      formDataToSend.append('Massege', formData.Massege);
      
      const response = await axios.post(
        "http://localhost:5156/api/contact",
        formDataToSend,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Form submitted successfully!");
        setShowForm(false);
        setFormData({
          Email: "",
          Name: "",
          Phone: "",
          Company: "",
          Industry: "",
          Jobtitle: "",
          Massege: "",
          consent: false
        });
      } else {
        toast.error("Failed to submit form");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An error occurred while submitting the form");
    } finally {
      setGlobalLoading(false);
    }
  };

  return (
    <main className="content-main pt-6">
      <ToastContainer />
      
      {/* لودينج عام يغطي الشاشة */}
      {globalLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center z-[100]">
          <div className="w-16 h-16 border-4 border-indigo-300 border-t-indigo-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-white text-xl font-medium">Submitting your form...</p>
        </div>
      )}

      <div className="mx-auto max-w-[96rem] bg-[#121A23] px-6 pt-14 sm:pt-14 lg:pt-14 rounded-[35px] overflow-hidden relative min-h-[650px]">
        <div className="text-sm text-gray-400">
          <span>
            <Link to="/" className="text-gray-50">Home</Link>
          </span>
          <span className="mx-2">&#62;</span>
          <span>Platform Overview</span>
        </div>

        <div className="hero-aside text-white text-center py-8 px-6 sm:px-12 md:px-24 lg:px-72 animate-fadeIn">
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-medium">
            Transform your data into intuitive analytics experiences
          </h1>
          <p className="mt-4 text-base sm:text-lg">
            Bridge the gap between insights and action with the ForeSight analytics platform.
          </p>

          <button
            onClick={() => setShowForm(true)}
            className="inline-block bg-indigo-600 text-white font-medium mt-10 py-3 px-6 sm:pt-4 sm:px-8 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
          >
            Chat with Us →
          </button>
        </div>

        <div className="hero-figure text-center">
          <img 
            className="mx-auto w-full max-w-[1000px] sm:max-w-[1400px] md:max-w-[1400px] lg:max-w-[1400px] animate-fadeIn" 
            src={imgHeader} 
            alt="Demo Header"
            loading="lazy" 
          />
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
          <div className="relative bg-white p-8 sm:p-10 md:p-12 rounded-3xl shadow-lg max-h-[90vh] max-w-[950px] w-full overflow-y-auto scrollbar-hide transition-all duration-300">
            <button 
              onClick={() => setShowForm(false)} 
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-3xl"
            >
              <XMarkIcon className="w-8 h-8" />
            </button>

            <h2 className="text-5xl font-medium mb-6 text-gray-900 text-center">Schedule a meeting</h2>

            <form className="space-y-5 text-lg" onSubmit={handleSubmit}>
              <div>
                <label className="block text-gray-700 font-medium">Work Email:</label>
                <input type="email" name="Email" value={formData.Email} onChange={handleChange} className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none" required />
              </div>

              <div>
                <label className="block text-gray-700 font-medium">Full Name:</label>
                <input type="text" name="Name" value={formData.Name} onChange={handleChange} className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none" required />
              </div>

              <div>
                <label className="block text-gray-700 font-medium">Phone:</label>
                <input type="text" name="Phone" value={formData.Phone} onChange={handleChange} className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none" required />
              </div>

              <div>
                <label className="block text-gray-700 font-medium">Company:</label>
                <input type="text" name="Company" value={formData.Company} onChange={handleChange} className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none" required />
              </div>

              <div>
                <label className="block text-gray-700 font-medium">Industry:</label>
                <input type="text" name="Industry" value={formData.Industry} onChange={handleChange} className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none" required />
              </div>

              <div>
                <label className="block text-gray-700 font-medium">Job Title:</label>
                <input type="text" name="Jobtitle" value={formData.Jobtitle} onChange={handleChange} className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none" required />
              </div>

              <div>
                <label className="block text-gray-700 font-medium">How may we help?</label>
                <textarea name="Massege" value={formData.Massege} onChange={handleChange} className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none" rows="3" required></textarea>
              </div>

              <div className="flex items-center">
                <input type="checkbox" id="consent" name="consent" checked={formData.consent} onChange={handleChange} className="mr-2" required />
                <label htmlFor="consent" className="text-gray-700 text-lg">
                  I agree that my contact details may be used for marketing communications.
                </label>
              </div>

              <button type="submit" className="inline-block bg-indigo-600 text-white font-medium py-3 px-6 sm:py-4 sm:px-8 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}

      <LogoCarousel />
      <MainContactus />
    </main>
  );
};

export default Contactus;