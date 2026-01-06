import { FaChartLine, FaHeartbeat, FaTruckLoading, FaMicrochip, FaIndustry } from "react-icons/fa";
import { Link } from "react-router-dom";

const cards = [ 
  { title: "Financial Services", icon: <FaChartLine />, link: "/contact-us", description: "ForeSight is revolutionizing financial services analytics, enabling banks, insurers, and FinTechs to combat fraud, manage risk, and boost customer experience." },  
  { title: "Healthcare and Pharma", icon: <FaHeartbeat />, link: "/contact-us", description: "ForeSight analytics provide advanced insights to drive value-based care, elevate decision-making and healthcare efficiency, and improve the patient experience." },  
  { title: "Supply Chain", icon: <FaTruckLoading />, link: "/contact-us", description: "Unlock powerful insights into supplier trends, costs, inventory risks, and elevate forecast accuracy with ForeSight AI-powered supply chain analytics." }, 
  { title: "Technology", icon: <FaMicrochip />, link: "/contact-us", description: "Product and development teams choose ForeSight to supercharge their apps with embedded analytics that increase engagement, drive revenue, and sharpen competitiveness." },
  { title: "Manufacturing", icon: <FaIndustry />, link: "/contact-us", description: "Boost manufacturing performance with ForeSight analytics to achieve production optimization, supply chain excellence, safety, and sustainability." }
];

export default function MainSecSol() {
  return (
    <div className="flex flex-col items-center mt-16 mb-32 w-full px-6">

      <div className="flex flex-wrap justify-center gap-6 max-w-7xl w-full">
        {cards.slice(0, 3).map((card, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center text-center hover:shadow-2xl transition min-h-[600px] w-full sm:w-[48%] lg:w-[30%]">
            <div className="w-40 h-40 flex items-center justify-center bg-indigo-400 rounded-full text-4xl text-cyan-800 mb-4">
              {card.icon}
            </div>
            <h3 className="text-4xl font-semibold my-8">{card.title}</h3>
            <p className="text-gray-600 text-left mb-4">{card.description}</p>
            <div className="flex-grow" /> {/* يدفع الزر للأسفل */}
            <Link to={card.link} className="bg-indigo-600 text-white mt-4 px-4 py-3 rounded-3xl hover:bg-indigo-500 transition">Learn More</Link>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-6 w-full max-w-4xl my-6 ">
        {cards.slice(3).map((card, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 flex flex-col items-center text-center hover:shadow-2xl transition min-h-[600px] w-full sm:w-[48%]">
            <div className="w-40 h-40 flex items-center justify-center bg-indigo-400 rounded-full text-4xl text-cyan-800 mb-4">
              {card.icon}
            </div>
            <h3 className="text-4xl font-semibold my-8">{card.title}</h3>
            <p className="text-gray-600 text-left mb-4">{card.description}</p>
            <div className="flex-grow" /> {/* يدفع الزر للأسفل */}
            <Link to={card.link} className="bg-indigo-600 text-white mt-4 px-4 py-3 rounded-3xl hover:bg-indigo-500 transition">Learn More</Link>
          </div>
        ))} 
      </div> 
    </div> 
  ); 
}
