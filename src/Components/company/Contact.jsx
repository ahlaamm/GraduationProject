import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { FaConnectdevelop } from "react-icons/fa";
import { motion, useInView } from "framer-motion";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });

  return (
    <div className="flex justify-center items-center bg-white py-20">
      <motion.div
        ref={ref}
        className="bg-[#0e151f] rounded-full w-[90%] max-w-7xl flex flex-col md:flex-row items-center justify-between px-12 py-12 shadow-lg gap-6"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Left Icon */}
        <motion.div
          className="flex items-center"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <FaConnectdevelop className="text-[#14e8f5] text-6xl" />
        </motion.div>

        {/* Center Text */}
        <motion.div
          className="text-white text-4xl md:text-5xl font-medium text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Get in touch
        </motion.div>

        {/* Right Button */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link
            to="/contact-us"
            className="bg-[#14e8f5] text-black font-semibold px-10 py-4 rounded-full shadow-md hover:bg-[#0bd2e0] transition duration-300"
          >
            Contact us
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ContactSection;
