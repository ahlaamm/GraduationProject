import React from 'react';
import {
  FaDribbbleSquare,
  FaFacebookSquare,
  FaGithubSquare,
  FaInstagram,
  FaTwitterSquare, 
} from 'react-icons/fa'; 
import { Link } from 'react-router-dom'; 

const Footer = () => {
  return (
    <div className="bg-white text-gray-900 mt-auto">
      <div className='max-w-[1240px] mx-auto py-16 px-4 grid lg:grid-cols-3 gap-8'>
        <div>
          <h1 className='w-full text-3xl font-bold text-blue-600'>ForeSight</h1>
          <p className='py-4'>We help businesses make data-driven decisions through advanced analytical solutions and insightful data interpretation.</p>
          <div className='flex justify-between md:w-[75%] my-6'>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebookSquare size={30} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram size={30} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitterSquare size={30} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <FaGithubSquare size={30} />
            </a>
            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">
              <FaDribbbleSquare size={30} />
            </a>
          </div>
        </div>
        <div className='lg:col-span-2 flex justify-between mt-6'>
          <div>
            <h6 className='font-medium text-gray-600'>Our Services</h6>
            <ul>
              <li className='py-2 text-sm'><Link to="/services">Data Analytics</Link></li>
              <li className='py-2 text-sm'><Link to="/services">Business Intelligence</Link></li>
              <li className='py-2 text-sm'><Link to="/services">Predictive Modeling</Link></li>
              <li className='py-2 text-sm'><Link to="/services">Data Visualization</Link></li>
            </ul>
          </div>
          <div>
            <h6 className='font-medium text-gray-600'>Support</h6>
            <ul>
              <li className='py-2 text-sm'><Link to="/faq">FAQ</Link></li>
              <li className='py-2 text-sm'><Link to="/customer-support">Customer Support</Link></li>

            </ul>
          </div>
          <div>
            <h6 className='font-medium text-gray-600'>About Us</h6>
            <ul>
              <li className='py-2 text-sm'><Link to="/about-us">Who We Are</Link></li>
              <li className='py-2 text-sm'><Link to="/about-us">Careers</Link></li>
              <li className='py-2 text-sm'><Link to="/about-us">Partnerships</Link></li>
              <li className='py-2 text-sm'><Link to="/about-us">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h6 className='font-medium text-gray-600'>Policies</h6>
            <ul>
              <li className='py-2 text-sm'><Link to="/privacy">Privacy Policy</Link></li>
              <li className='py-2 text-sm'><Link to="/terms">Terms & Conditions</Link></li>
              <li className='py-2 text-sm'><Link to="/compliance">Legal Compliance</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
