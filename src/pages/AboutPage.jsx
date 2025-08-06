import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaEye, FaBullseye } from 'react-icons/fa';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const AboutPage = () => {
  const directors = [
    {
      name: 'Mr. Chaminda',
      role: 'Director',
      image: '/src/assets/sir.jpg',
    },
    {
      name: 'Ms. Vathani',
      role: 'Managing Director',
      image: '/src/assets/vathani.jpeg',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-b from-white via-[#fdf0f0] to-[#ffe5e5] dark:from-black dark:via-[#1a1a1a] dark:to-[#0d0d0d] text-gray-900 dark:text-white font-sans"
    >
      {/* 1️⃣ WHO WE ARE HERO SECTION */}
      <section
        className="relative bg-cover bg-center h-[60vh] flex items-center justify-center text-center bg-fixed"
        style={{
          backgroundImage: 'url("/src/assets/handshake-businessmen.jpg")',
        }}
      >
        <div className="bg-black/50 w-full h-full absolute top-0 left-0" />
        <div className="relative z-10 px-4 max-w-4xl text-white">
          <h1 className="text-4xl font-bold mb-4">Who We Are</h1>
          <p className="text-lg leading-relaxed">
            <strong>ITS Lanka</strong> is a trusted IT service provider in Sri Lanka, known for delivering modernized IT solutions with professionalism and technical expertise.
          </p>
          <Link to="/services">
            <button className="mt-6 px-6 py-3 bg-[#991B1B] text-white font-semibold text-lg rounded-full shadow-md hover:bg-[#8a1414] transition-all">
              Learn More
            </button>
          </Link>
        </div>
      </section>

     {/* 2️⃣ ABOUT BOX PARAGRAPH SECTION */}
  <section className="relative max-w-6xl mx-auto px-4 py-24">
  {/* 🔷 Gradient Background Layer (soft) */}
  <div className="absolute inset-0 bg-gradient-to-br from-[#fefefe] to-[#f8f8f8] dark:from-gray-900 dark:to-gray-800 -z-10 rounded-[2rem] shadow-inner" />

  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="relative bg-white/80 dark:bg-gray-900/70 backdrop-blur-md border border-gray-200 dark:border-gray-700 rounded-3xl shadow-2xl p-10 md:p-16"
  >
    {/* 🏷️ Label */}
    <div className="absolute -top-5 left-6 bg-[#991B1B] text-white text-xs md:text-sm px-5 py-1 rounded-full shadow font-semibold tracking-wide uppercase">
      About Us
    </div>

    {/* ❝ Decorative Icon */}
    <div className="absolute top-6 right-8 text-[#991B1B]/10 text-6xl select-none pointer-events-none font-serif">
      ❝
    </div>

    {/* Title */}
    <h2 className="text-3xl md:text-4xl font-bold text-[#991B1B] mb-8 leading-snug">
      Welcome to ITS Lanka
    </h2>

    {/* Paragraph 1 */}
    <p className="text-gray-800 dark:text-gray-200 text-base md:text-lg leading-relaxed text-justify">
      At ITS Lanka, we provide reliable and efficient IT hardware solutions designed to keep your business running smoothly. With a focus on quality and performance, we offer a full range of services — from branded spare parts and IT accessories to managed services, onsite repairs, and network infrastructure solutions.
    </p>

    {/* Paragraph 2 */}
    <p className="mt-5 text-gray-800 dark:text-gray-200 text-base md:text-lg leading-relaxed text-justify">
      Whether you're looking to upgrade your IT systems, source spare parts, or need fast technical support, our expert team is here to deliver smart, cost-effective solutions tailored to your needs. Partner with us for trusted service, fast response times, and technology that works for you.
    </p>
  </motion.div>
</section>




      {/* 3️⃣ DIRECTORS SECTION */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-3xl font-bold text-center text-[#991B1B] mb-10">Meet Our Directors</h2>
        <div className="grid md:grid-cols-2 gap-10">
          {directors.map((director, idx) => (
            <motion.div
              key={idx}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg transform transition-all duration-500 hover:scale-105 hover:shadow-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 * idx, duration: 1 }}
            >
              <img
                src={director.image}
                alt={director.name}
                className="w-full h-80 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold">{director.name}</h3>
                <p className="text-[#991B1B] font-medium">{director.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4️⃣ VISION & MISSION SECTION */}
      <section className="max-w-6xl mx-auto px-6 pb-20 space-y-16">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-[#991B1B]/10 p-8 rounded-2xl shadow-md hover:scale-105 hover:shadow-xl transition-all duration-500"
        >
          <h3 className="text-2xl font-bold text-[#991B1B] mb-3 flex items-center gap-3">
            <FaEye className="text-[#991B1B]" /> Our Vision
          </h3>
          <p className="text-lg leading-relaxed">
            To redefine the skyline of the ICT Service sector with the ability to provide personalized services to every client, being the key differentiator from competition.
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="bg-[#991B1B]/10 p-8 rounded-2xl shadow-md hover:scale-105 hover:shadow-xl transition-all duration-500"
        >
          <h3 className="text-2xl font-bold text-[#991B1B] mb-3 flex items-center gap-3">
            <FaBullseye className="text-[#991B1B]" /> Our Mission
          </h3>
          <p className="text-lg leading-relaxed">
            Information Technology Services Lanka provides secure, reliable, and integrated technology service solutions in alignment with client goals while delivering excellence in customer service.
          </p>
        </motion.div>
      </section>

      {/* 5️⃣ FOOTER */}
      <footer className="bg-gray-900 text-white py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">ITS Lanka</h2>
            <p>
              We provide a complete range of IT service solutions. We bring innovations and excellence to businesses together with our technology partners.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="https://www.instagram.com/its_lanka/" target="_blank" rel="noreferrer" className="text-xl hover:text-gray-400">
                <i className="fab fa-instagram" />
              </a>
              <a href="https://www.facebook.com/itslankapvtltd" target="_blank" rel="noreferrer" className="text-xl hover:text-gray-400">
                <i className="fab fa-facebook" />
              </a>
              <a href="https://www.linkedin.com/company/its-lanka-pvt-ltd/about/" target="_blank" rel="noreferrer" className="text-xl hover:text-gray-400">
                <i className="fab fa-linkedin" />
              </a>
            </div>
          </div>
          <div>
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
          <div>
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
        <div className="mt-10 text-center text-sm text-gray-400 border-t border-gray-700 pt-4">
          © {new Date().getFullYear()} ITS Lanka. All rights reserved.
        </div>
      </footer>
    </motion.div>
  );
};

export default AboutPage;
