import React, { useRef } from 'react';

import banner from '../assets/service.jpg';
import rental from '../assets/itrent.jpg';
import accessories from '../assets/itaccess.jpg';
import spareParts from '../assets/sapre.jpg';
import amc from '../assets/amc.jpg';
import network from '../assets/network.jpg';
import cctv from '../assets/cctv.jpg';

const services = [
  {
    title: 'IT Product',
    description: 'Affordable and flexible options for high-end IT products for short or long-term use.',
    image: rental,
  },
  {
    title: 'IT Accessories',
    description: 'Premium branded IT accessories that ensure compatibility, durability, and top performance.',
    image: accessories,
  },
  {
    title: 'Spare Parts',
    description: 'Reliable computer spare parts including RAM, SSDs, motherboards, and more.',
    image: spareParts,
  },
  {
    title: 'Annual Maintenance Contracts (AMC)',
    description: 'Proactive and scheduled IT maintenance to ensure system health and uptime.',
    image: amc,
  },
  {
    title: 'Network Solutions',
    description: 'End-to-end network infrastructure solutions including structured cabling, routers, and firewalls.',
    image: network,
  },
  {
    title: 'CCTV Solutions',
    description: 'Surveillance setup and support with HD CCTV systems to secure your premises.',
    image: cctv,
  },
];

const ServicesPage = () => {
  const servicesRef = useRef(null);

  // Function to scroll to the services section
  const scrollToServices = () => {
    servicesRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white font-sans">

      {/* Hero Section */}
      <section
        className="relative h-[750px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60" />
        <div className="relative z-10 text-center">
        
          <button
            onClick={scrollToServices}
            className="mt-6 bg-red-700 text-white px-9 py-6 rounded-full text-lg font-semibold transition-all duration-300 hover:bg-red-800"
          >
            Explore Our Services
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={servicesRef} className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-500 ease-in-out"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-52 object-cover rounded-t-xl transition-transform duration-300 ease-in-out transform hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-red-700 mb-2 transition-all duration-300 ease-in-out hover:text-white">{service.title}</h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm transition-all duration-300 ease-in-out hover:text-gray-500">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 px-6 mt-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Company Info */}
          <div className="transition-transform duration-500 ease-in-out transform hover:scale-105">
            <h2 className="text-2xl font-bold mb-2">ITS Lanka</h2>
            <p>We provide a complete range of IT service solutions. We bring innovations and excellence to businesses together with our technology partners, in offering a comprehensive suite of solutions.</p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4 mt-4">
              <a href="https://www.instagram.com/its_lanka/" target="_blank" rel="noopener noreferrer" className="text-xl hover:text-gray-400">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.facebook.com/itslankapvtltd" target="_blank" rel="noopener noreferrer" className="text-xl hover:text-gray-400">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="https://www.linkedin.com/company/its-lanka-pvt-ltd/about/" target="_blank" rel="noopener noreferrer" className="text-xl hover:text-gray-400">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="transition-transform duration-500 ease-in-out transform hover:scale-105">
            <h3 className="text-xl font-semibold mb-2">Services</h3>
            <ul className="space-y-1 text-sm">
              <li>• IT Product Rental</li>
              <li>• Accessories</li>
              <li>• Spare Parts</li>
              <li>• AMC</li>
              <li>• Network Solutions</li>
              <li>• CCTV Solutions</li>
              <li>• Managed Service</li>
              <li>• Helpdesk Service</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="transition-transform duration-500 ease-in-out transform hover:scale-105">
            <h3 className="text-xl font-semibold mb-2">Contact Us</h3>
            <p className="text-sm">No.47, 2nd Lane, Dehiwala, 10350,<br />Sri Lanka</p>
            <p className="text-sm mt-2">
              📞 +94 11 302 4340<br />
              📱 +94 77 439 0238<br />
              📱 +94 77 317 4422
            </p>
            <div className="mt-4">
              <h4 className="text-md font-semibold mb-1">Email Us:</h4>
              <ul className="text-sm space-y-1">
                <li>📧 <a href="mailto:Info@itslanka.lk" className="hover:underline">Info@itslanka.lk</a></li>
                <li>📧 <a href="mailto:Chaminda@itslanka.lk" className="hover:underline">Chaminda@itslanka.lk</a></li>
                <li>📧 <a href="mailto:Vathani@itslanka.lk" className="hover:underline">Vathani@itslanka.lk</a></li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-10 text-center text-sm text-gray-400 border-t border-gray-700 pt-4">
          © {new Date().getFullYear()} ITS Lanka. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default ServicesPage;
