import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion"; // هنستخدم useInView

const tabs = [
  {
    id: "nav-4-1",
    title: "Bias for Action",
    content:
      "“Bias for action” is one of our key principles at ForeSight, stressing the need for quick, decisive actions in business...",
  },
  {
    id: "nav-4-2",
    title: "Caring",
    content:
      "Our commitment extends beyond professional development to genuinely caring for our team members’ well-being...",
  },
  {
    id: "nav-4-3",
    title: "Customer-Centric",
    content:
      "We align our strategy with a comprehensive understanding of our customers’ unique challenges and goals...",
  },
  {
    id: "nav-4-4",
    title: "Inclusivity",
    content:
      "Inclusivity means creating a welcoming, valued, and respectful environment...",
  },
  {
    id: "nav-4-5",
    title: "Disruptors",
    content:
      "Embracing the “disruptor” mindset, we promote innovation and critical thinking as core elements of our culture...",
  },
];

export default function TabComponent() {
  const [activeTab, setActiveTab] = useState("nav-4-1");

  const titleRef = useRef(null);
  const isInView = useInView(titleRef, { once: true, margin: "-100px" }); // once = true يعني يشتغل مرة بس

  return (
    <div className="max-w-[1350px] mx-auto mt-20 px-3">
      {/* Animated Heading */}
      <motion.div
        ref={titleRef}
        className="mb-[50px]"
        initial={{ opacity: 0, y: -30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-medium mt-5 mb-28 text-center">Our values</h1>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-1/4 space-y-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left text-xl font-medium flex items-center gap-2 transition px-2 ${
                activeTab === tab.id
                  ? "text-green-900 font-semibold"
                  : "text-gray-800"
              }`}
            >
              <span>{tab.title}</span>
              {activeTab === tab.id && (
                <motion.span
                  className="text-green-900 text-2xl font-bold"
                  initial={{ x: -5, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  →
                </motion.span>
              )}
            </button>
          ))}
        </div>

        {/* Content Box */}
        <div className="w-full md:w-3/4">
          <motion.div
            className="bg-gray-50 rounded-3xl p-8 md:px-20 lg:px-36 py-14 shadow-sm"
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gray-900 text-xl leading-relaxed">
              {tabs.find((tab) => tab.id === activeTab)?.content}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
