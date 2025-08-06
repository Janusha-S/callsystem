import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [messageSent, setMessageSent] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setMessageSent(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const scrollToContactForm = () => {
    const element = document.getElementById('contact-form');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-white text-gray-900 dark:text-white"
    >
      {/* Background Video */}
      <div className="relative h-screen">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="/src/assets/contact.mp4"
          autoPlay
          loop
          muted
        />
        <div className="absolute inset-0 bg-black bg-opacity-60 flex justify-center items-center">
          <button
            onClick={scrollToContactForm}
            className="bg-[#991B1B] text-white text-xl font-semibold px-6 py-3 rounded hover:bg-[#b31d1d] transition"
          >
            Contact Us
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-12 px-6">
        {/* Header Section */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { duration: 0.7 } },
          }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-[#991B1B] mb-4">Get in Touch</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            We'd love to hear from you! Please feel free to reach out with questions or comments.
          </p>
        </motion.section>

        {/* Main Content with Form on Left and Details on Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Contact Form Section */}
          <motion.section
            id="contact-form"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-[0_4px_15px_0_rgba(0,0,0,0.1)] p-8"
          >
            <h3 className="text-2xl font-semibold text-[#991B1B] mb-6">Contact Us</h3>
            {messageSent && (
              <div className="bg-green-100 dark:bg-green-800 p-4 rounded-md mb-6 text-green-800 dark:text-green-200">
                Your message has been sent successfully!
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-md font-medium">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 mt-2 bg-gray-100 dark:bg-gray-800 rounded-lg border focus:ring-2 focus:ring-[#991B1B]"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-md font-medium">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 mt-2 bg-gray-100 dark:bg-gray-800 rounded-lg border focus:ring-2 focus:ring-[#991B1B]"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-md font-medium">Phone Number</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 mt-2 bg-gray-100 dark:bg-gray-800 rounded-lg border focus:ring-2 focus:ring-[#991B1B]"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-md font-medium">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  className="w-full px-4 py-3 mt-2 bg-gray-100 dark:bg-gray-800 rounded-lg border focus:ring-2 focus:ring-[#991B1B]"
                />
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-[#991B1B] text-white px-6 py-3 rounded-lg hover:bg-[#b31d1d] transition"
                >
                  Send Message
                </button>
              </div>
            </form>
          </motion.section>

          {/* Additional Contact Info Section */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-md p-8"
          >
            <h3 className="text-2xl font-semibold text-[#991B1B] mb-6">Additional Information</h3>

            {/* Location Map */}
            <h4 className="text-lg font-semibold text-[#991B1B]">Our Location</h4>
            <div className="w-full h-[250px] mb-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.585151704354!2d79.87896769999996!3d6.820203200000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25ad6bcb1612b%3A0xe2fb3f0e6186690b!2s47%202nd%20Lane%2C%20Dehiwala-Mount%20Lavinia!5e0!3m2!1sen!2slk!4v1745556627783!5m2!1sen!2slk"
                height="250"
                width="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Team Info */}
            <h4 className="text-lg font-semibold text-[#991B1B]">Meet Our Team</h4>
            <div className="space-y-4 text-gray-800 dark:text-gray-300">
              <div className="flex items-center gap-3"><FaPhoneAlt className="text-[#991B1B]" /> Chaminda Madanayake: +94 774 390238</div>
              <div className="flex items-center gap-3"><FaPhoneAlt className="text-[#991B1B]" /> Vathani Ponnampalam: +94 773 174422</div>
              <div className="flex items-center gap-3"><FaEnvelope className="text-[#991B1B]" /> info@itslanka.lk</div>
              <div className="flex items-center gap-3"><FaEnvelope className="text-[#991B1B]" /> chaminda@itslanka.lk</div>
              <div className="flex items-center gap-3"><FaEnvelope className="text-[#991B1B]" /> vathani@itslanka.lk</div>
            </div>
          </motion.section>

        </div>

      </main>

      <footer className="bg-gray-900 text-white py-10 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">ITS Lanka</h2>
            <p>
              We provide a complete range of IT service solutions. We bring innovations and
              excellence to businesses together with our technology partners.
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

export default ContactPage;
