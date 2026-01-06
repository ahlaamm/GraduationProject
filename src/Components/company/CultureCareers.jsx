import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FaFileAlt, FaUsers, FaAward, FaLaptopCode, FaChartBar } from "react-icons/fa";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { ToastContainer, toast } from "react-toastify";
import img1 from "../../photos/Platform-Overview-1.jpg"
import 'react-toastify/dist/ReactToastify.css';

export default function CultureCareers() {
  const icons = [
    { icon: <FaFileAlt />, label: "File" },
    { icon: <FaUsers />, label: "Users" },
    { icon: <FaAward />, label: "Award" },
    { icon: <FaLaptopCode />, label: "Laptop" },
    { icon: <FaChartBar />, label: "Chart" },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  const [showForm, setShowForm] = useState(false);
  const [globalLoading, setGlobalLoading] = useState(false);
  const [formData, setFormData] = useState({
    FullName: "",
    Email: "",
    Phone: "",
    LinkedIn: "",
    JobTitle: "",
    Department: "",
    EmploymentType: "",
    Cv: null,
    Message: "",
    Consent: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : (files ? files[0] : value)
    }));
  };

  const validateForm = () => {
    if (!formData.FullName || !formData.Email || !formData.Phone) {
      return "Please fill out all required fields.";
    }
    if (!formData.Cv) {
      return "Please upload your CV.";
    }
    const allowedExtensions = [".pdf", ".doc", ".docx"];
    const fileExtension = formData.Cv.name.split('.').pop().toLowerCase();
    if (!allowedExtensions.includes(`.${fileExtension}`)) {
      return "CV must be in PDF or Word format.";
    }
    if (!formData.Consent) {
      return "You must agree to the privacy terms.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateForm();
    if (validationError) {
      toast.error(validationError);
      return;
    }

    setShowForm(false);
    setGlobalLoading(true);

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null && value !== "" && key !== "Consent") {
        data.append(key, value);
      }
    });

    try {
      const res = await fetch("http://localhost:5156/api/Internship", {
        method: "POST",
        body: data,
      });

      const responseData = await res.json();

      if (res.ok) {
        toast.success("Application submitted successfully!");
        setFormData({
          FullName: "",
          Email: "",
          Phone: "",
          LinkedIn: "",
          JobTitle: "",
          Department: "",
          EmploymentType: "",
          Cv: null,
          Message: "",
          Consent: false
        });
      } else {
        toast.error(responseData.message || "Submission failed. Please try again.");
      }
    } catch (error) {
      toast.error("Failed to connect to the server.");
    } finally {
      setGlobalLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center mx-auto px-4 py-20 relative">
      <ToastContainer />

      {/* لودينج عام يغطي الشاشة */}
      {globalLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center z-[100]">
          <div className="w-16 h-16 border-4 border-indigo-300 border-t-indigo-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-white text-xl font-medium">Submitting your application...</p>
        </div>
      )}

      {/* باقي الصفحة */}
<div className="max-w-7xl w-full text-center" ref={ref}>
  <motion.h1
    className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6"
    initial={{ opacity: 0, y: -20 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6 }}
  >
    Our culture and careers
  </motion.h1>

  <motion.p
    className="text-2xl md:text-3xl text-gray-700 mb-20"
    initial={{ opacity: 0, y: 20 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6, delay: 0.2 }}
  >
    Join a team that values action, innovation, and inclusivity
  </motion.p>

  <div className="flex flex-col md:flex-row items-center gap-10">
    <motion.div
      className="text-left max-w-xl"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      <p className="text-gray-600 text-lg mb-6">
        At ForeSight, we believe in the power of purpose-driven work...
      </p>
      <button
        onClick={() => setShowForm(true)}
        className="mt-6 inline-block bg-indigo-600 text-white font-semibold py-3 px-8 rounded-full shadow-md transition-all duration-300 hover:bg-indigo-700 hover:scale-105 hover:shadow-lg"
      >
        Join Us →
      </button>
    </motion.div>

    <motion.div
      className="w-full lg:w-1/2 relative [h-400px]"
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1.5 }}
    >
      <img 
        src={img1}
        alt="Analytics Visualization" 
        className="w-full h-full object-cover rounded-lg shadow-lg"
      />
    </motion.div>
  </div>

  <hr className="mt-24" />
</div>

      {/* الفورم كمودال */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
          <div className="relative bg-white p-8 sm:p-10 md:p-12 rounded-3xl shadow-lg max-h-[90vh] max-w-[950px] w-full overflow-y-auto scrollbar-hide">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-3xl"
            >
              <XMarkIcon className="w-8 h-8" />
            </button>

            <h2 className="text-5xl font-medium mb-6 text-gray-900 text-center">Submit your application</h2>

            <form onSubmit={handleSubmit} className="space-y-5 text-lg">
              {[ 
                { label: "Full Name", name: "FullName", type: "text", required: true },
                { label: "Email Address", name: "Email", type: "email", required: true },
                { label: "Phone Number", name: "Phone", type: "tel", required: true },
                { label: "LinkedIn Profile", name: "LinkedIn", type: "text", required: false },
                { label: "Current Job Title", name: "JobTitle", type: "text", required: true },
              ].map(({ label, name, type, required }) => (
                <div key={name}>
                  <label className="block text-gray-700 font-medium">
                    {label}: {required && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type={type}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                    required={required}
                  />
                </div>
              ))}

              <div>
                <label className="block text-gray-700 font-medium">
                  Department you're applying to: <span className="text-red-500">*</span>
                </label>
                <select
                  name="Department"
                  value={formData.Department}
                  onChange={handleChange}
                  className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                  required
                >
                  <option value="">-- Select Department --</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="HR">Human Resources</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium">
                  Employment Type: <span className="text-red-500">*</span>
                </label>
                <select
                  name="EmploymentType"
                  value={formData.EmploymentType}
                  onChange={handleChange}
                  className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                  required
                >
                  <option value="">-- Select Type --</option>
                  <option value="FullTime">Full-time</option>
                  <option value="PartTime">Part-time</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium">
                  Upload your CV (PDF or Word): <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  name="Cv"
                  accept=".pdf,.doc,.docx"
                  onChange={handleChange}
                  className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                  required
                />
                {formData.Cv && (
                  <p className="mt-2 text-sm text-gray-500">
                    Selected file: {formData.Cv.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-medium">
                  Why do you want to join us?
                </label>
                <textarea
                  name="Message"
                  value={formData.Message}
                  onChange={handleChange}
                  className="w-full border rounded-3xl p-3 text-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                  rows="4"
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="consent"
                  name="Consent"
                  checked={formData.Consent}
                  onChange={handleChange}
                  className="mr-2"
                  required
                />
                <label htmlFor="consent" className="text-gray-700 text-lg">
                  I agree that my contact details may be used for recruitment communication. <span className="text-red-500">*</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 text-white font-medium py-3 px-6 sm:py-4 sm:px-8 rounded-full shadow-lg hover:bg-indigo-500 transition duration-300"
              >
                Submit Application
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
