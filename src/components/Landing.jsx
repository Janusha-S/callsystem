import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaUserTie, FaUser } from "react-icons/fa";
import LogoCarousel from "../pages/LogoCarousel"; // Adjust import path if needed
import j1 from "../assets/j1.jpg";
import j2 from "../assets/j2.jpg";
import j3 from "../assets/j3.jpg";

 // Adjust this path if needed
import bggVideo from "../assets/calls.mp4"; // Adjust this path if needed

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import { Autoplay, Pagination } from "swiper/modules";
import 'swiper/css/pagination'


import techVideo from '../assets/tech.mp4';
import supportVideo from '../assets/support.mp4';
import aiVideo from '../assets/ai.mp4';
import hardwareVideo from '../assets/hardware.mp4';
import cyberVideo from '../assets/cyber.mp4';
import ecooVideo from '../assets/ecoo.mp4';


const insightVideos = [
  { src: cyberVideo, title: "Cybersecurity Trends" },
  { src: supportVideo, title: "Customer Support Strategies" },
  { src: techVideo, title: "Tech Innovations" },

  { src: aiVideo, title: "AI & Machine Learning" },
  { src: hardwareVideo, title: "Next-Gen Hardware" },
  { src: ecooVideo, title: "Eco-Friendly Technology" },
];


const Landing = () => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setShowContent(true);
  }, []);

  const scrollToSection = () => {
    document.getElementById("brands").scrollIntoView({ behavior: "smooth" });
  };

  return (
    
  <div className="relative h-screen w-screen font-sans dark:bg-black dark:text-white">

  {/* 🔴 HERO CONTENT */}
  {showContent && (
    <div className="relative z-10 flex flex-col justify-center items-center min-h-screen px-6 text-white text-center">

      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop={true}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        className="w-full h-screen"
      >
        {[
          {
            image: j1,
            title: "Empowering Businesses with IT Innovation",
            subtitle: "Modern technology solutions tailored for your enterprise.",
          },
          {
            image: j2,
            title: "Reliable Support. Seamless Operations.",
            subtitle: "We ensure your systems never skip a beat.",
          },
          {
            image: j3,
            title: "Join the Digital Revolution with ITS Lanka",
            subtitle: "Trusted by industry leaders across Sri Lanka.",
          },
        ].map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-screen h-screen overflow-hidden">

              {/* 🔳 Background Image with subtle Ken Burns effect */}
              <img
                src={slide.image}
                alt={`slide-${index}`}
                className="absolute inset-0 w-full h-full object-cover transform scale-110 hover:scale-110 transition-transform duration-[10000ms] ease-in-out"
              />
{/* 🎨 Gradient overlay */}
<div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 z-10" />


              {/* 🧾 Text Content */}
              <div className="absolute z-20 inset-0 flex flex-col justify-center items-center px-6 text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl md:text-6xl font-extrabold tracking-wide mb-6 leading-tight drop-shadow-xl"
                >
                  {slide.title}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="text-lg md:text-2xl max-w-3xl text-gray-300 drop-shadow-sm"
                >
                  {slide.subtitle}
                </motion.p>

                {/* 🔽 CTA Button */}
                <motion.a
                  href="#brands"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                  className="mt-10 inline-block bg-white text-[#991B1B] px-6 py-3 text-lg font-medium rounded-full shadow-lg hover:bg-gray-200 transition"
                >
                  ↓ Explore More
                </motion.a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

         
        </div>
      )}

      {/* 🔴 TRUSTED BRANDS SECTION */}
      <section
        id="brands"
        className="relative z-10 bg-white dark:bg-gray-900 py-20 px-6 md:px-16"
      >
        <LogoCarousel />

        
      </section>

      {/* 🔴 REACH OUT VIDEO SECTION */}
<section className="relative z-10 mt-[-5rem] md:mt-[-7rem]">
  <div className="relative w-full h-[500px] overflow-hidden">
    {/* Video Background */}
    <video
      className="absolute inset-0 w-full h-full object-cover"
      src={bggVideo} // You can use the same or different video
      autoPlay
      loop
      muted
    />
    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/70 z-10" />
    
    {/* Text Content */}
    <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-6">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-3xl md:text-5xl font-bold mb-4"
      >
        Reach Out. Let’s Connect
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-lg md:text-xl mb-6 max-w-2xl"
      >
        Join us to make a positive impact on each other and the world.
      </motion.p>
      <motion.a
        href="/contact" // You can change to any route or external link
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.3 }}
        className="bg-[#991B1B] text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:bg-[#b91c1c] transition-all"
      >
        Schedule a Call
      </motion.a>
    </div>
  </div>
</section>

{/* 🔴 SERVICE PROCESS SECTION */}
<section className="relative z-10 bg-gray-100 dark:bg-gray-800 py-20 px-6 md:px-16">
  <div className="max-w-6xl mx-auto text-center">
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-3xl md:text-5xl font-bold mb-6 text-[#991B1B]"
    >
      Service Process
    </motion.h2>
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="text-lg text-gray-600 dark:text-gray-300 mb-12"
    >
      Easy and effective way to get your device repaired.
    </motion.p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        {
          title: "Fast Service",
          desc: "We give Fast service for our clients. We also do onsite computer repairs.",
          img: "https://cdn-icons-png.flaticon.com/512/1043/1043989.png",
        },
        {
          title: "Secure Payments",
          desc: "We have secure payment methods. It is totally risk-free.",
          img: "https://cdn-icons-png.flaticon.com/512/2910/2910791.png",
        },
        {
          title: "Expert Team",
          desc: "All professional repairs are handled by qualified engineers.",
          img: "https://cdn-icons-png.flaticon.com/512/3208/3208707.png",
        },
        {
          title: "Affordable Services",
          desc: "We offer affordable repair services with low cost.",
          img: "https://cdn-icons-png.flaticon.com/512/2331/2331970.png",
        },
        {
          title: "Low Cost",
          desc: "We provide budget-friendly payment options for all services.",
          img: "https://cdn-icons-png.flaticon.com/512/1242/1242303.png",
        },
        {
          title: "Market Leader",
          desc: "We are the market leader in the ICT services industry.",
          img: "https://cdn-icons-png.flaticon.com/512/7473/7473115.png",
        },
      ].map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className="bg-white dark:bg-gray-700 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <img
            src={item.img}
            alt={item.title}
            className="w-16 h-16 mx-auto mb-4"
          />
          <h3 className="text-xl font-semibold text-[#991B1B] mb-2">
            {item.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-200">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>
{/* 🔴 OUR INSIGHTS SECTION */}
<section className="relative z-10 bg-white dark:bg-gray-950 py-20 px-6 md:px-16">
  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="text-3xl md:text-5xl font-bold text-center text-[#991B1B] mb-12"
  >
    Our Insights
  </motion.h2>

  <Swiper
    slidesPerView={1}
    spaceBetween={30}
    loop
    pagination={{ clickable: true }}
    modules={[Pagination]}
  >
    {insightVideos.map((video, index) => (
      <SwiperSlide key={index}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-[300px] md:h-[450px] bg-gray-200 dark:bg-gray-800 rounded-2xl overflow-hidden"
        >
          <video
            className="w-full h-full object-cover"
            src={video.src}
            autoPlay
            loop
            muted
          />
          <div className="absolute bottom-0 left-0 p-4 bg-black/50 w-full text-white">
            <h3 className="text-xl font-semibold">{video.title}</h3>
            <p>Explore our insights.</p>
          </div>
        </motion.div>
      </SwiperSlide>
    ))}
  </Swiper>
</section>


{/* 🔴 TESTIMONIALS SECTION */}
<section className="relative z-10 bg-gray-100 dark:bg-gray-900 py-20 px-6 md:px-16">
  <motion.h2
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="text-3xl md:text-4xl font-bold text-center text-[#991B1B] mb-12"
  >
    What Clients Say?
  </motion.h2>

  <div className="grid gap-10 md:grid-cols-3">
    {/* Testimonial 1 */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl"
    >
      <p className="text-gray-700 dark:text-gray-200 italic mb-4">
        "Since 2017, ITS Lanka has been our IT service provider, and they have fulfilled our requirements within the requested time and also with the utmost good faith. Their quality of being agile and able to adapt has brought them a long way. Highly recommended for all IT services!"
      </p>
      <div className="mt-4">
        <p className="font-semibold text-[#991B1B]">Sumal Perera</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">ROVENKA HOLDINGS, Director</p>
      </div>
    </motion.div>

    {/* Testimonial 2 */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl"
    >
      <p className="text-gray-700 dark:text-gray-200 italic mb-4">
        "As supplier of one of the largest IT infrastructure firms in the country, ITS provided SLT a friendly and flexible service which allowed us to maintain operations smoothly and without interruption. Their excellent and professional PR is rare. I wish you all success!"
      </p>
      <div className="mt-4">
        <p className="font-semibold text-[#991B1B]">Ranil Dissanayake</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Sri Lanka Telecom, Senior Executive Assistant Manager</p>
      </div>
    </motion.div>

    {/* Testimonial 3 */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl"
    >
      <p className="text-gray-700 dark:text-gray-200 italic mb-4">
        "After service is a key requirement where ITS Lanka excels. Their technological suggestions and right-time solutions made our daily tasks more comfortable."
      </p>
      <div className="mt-4">
        <p className="font-semibold text-[#991B1B]">Yohan Edirisinghe</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">MAS Technology Services, Team Lead</p>
      </div>
    </motion.div>
  </div>
</section>



     {/* 🔴 FOOTER */}
<footer className="bg-gray-900 text-white py-10 px-6">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

    {/* Company Info */}
    <div>
      <h2 className="text-2xl font-bold mb-2">ITS Lanka</h2>
      <p>We provide a complete range of IT service solutions. We bring innovations and excellence to businesses together with our technology partners, in offering a comprehensive suite of solutions. </p>
      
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

    {/* Contact */}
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

  {/* Bottom Line */}
  <div className="mt-10 text-center text-sm text-gray-400 border-t border-gray-700 pt-4">
    © {new Date().getFullYear()} ITS Lanka. All rights reserved.
  </div>
</footer>


    </div>
  );
};

export default Landing;
