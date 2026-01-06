import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import img5 from "../../photos/AHMED.jpg";
import img1 from "../../photos/ahlam.jpg";
import img2 from "../../photos/esaam.jpg";
import img3 from "../../photos/nora.jpg";
import img4 from "../../photos/shihab.jpg";
import img6 from "../../photos/saad.jpg";
const teamMembers = [
  {
    name: "Ahmed Mahmoud",
    title: "CEO / Co-founder",
    image: img5
  },
  {
    name: "Ahlam Mohamed",
    title: "Tech Lead / Co-founder",
    image: img1
  },
  {
    name: "Hager Saad",
    title: "ML Developer",
    image: img6,
  },
  {
    name: "Nouran Mahmoud",
    title: "Data Scientist",
    image: img3,
  },
  {
    name: "Hager Essam",
    title: "ML Developer",
    image: img2,
  },
  {
    name: "Shihab",
    title: "Front End Developer",
    image: img4,
  },
];

export default function Team() {
    const titleRef = useRef(null);
    const isInView = useInView(titleRef, { once: true, margin: "-100px" });
  
  return (
    <section className="max-w-7xl mx-auto px-4 py-20 text-center">
            <motion.div
              ref={titleRef}
              className="mb-[50px]"
              initial={{ opacity: 0, y: -30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl font-medium mt-5 mb-28 text-center">Our Leadership</h1>
            </motion.div>
      <p className="text-gray-600 max-w-7xl mx-auto mb-12 text-lg">
        Fotsight leadership team drives the business through a clear vision that aims to make a paradigm shift in the data and analytics industry. Each leader is a trailblazer, with proven talent and experiences growing diverse, innovative businesses. Together, they are an innovative force behind our company.
      </p>

      {/* Tabs */}
      <div className="flex justify-center gap-8 mb-24 border-b w-fit mx-auto">
        <h1 className="pb-2 border-b-2 border-cyan-500 text-xl font-semibold text-gray-900">
          Leadership Team
        </h1>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {teamMembers.map((member, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <img
              src={member.image}
              alt={member.name}
              className="w-36 h-36 rounded-full border-2 border-gray-200 object-cover mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
            <p className="text-sm text-gray-600 mt-1">{member.title}</p>
          </div>
        ))}
      </div>
      <hr className="mt-10"/>
    </section>
  );
}