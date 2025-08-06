import React from "react";
import { motion } from "framer-motion";

// Import images
import masLogo from "../assets/MAS-Holdings-Logo-Vector.jpg";
import lolcLogo from "../assets/lolcc.jpg";
import aitkenLogo from "../assets/aitken.jpg";
import sltLogo from "../assets/slt.jpg";
import cargilsLogo from "../assets/cargils.jpg";
import primaLogo from "../assets/prima.jpg";
import aramexLogo from "../assets/aramex.jpg";

// Logo list
const logos = [
  { src: masLogo, alt: "MAS Holdings" },
  { src: lolcLogo, alt: "LOLC" },
  { src: aitkenLogo, alt: "Aitken Spence" },
  { src: sltLogo, alt: "SLT" },
  { src: cargilsLogo, alt: "Cargills" },
  { src: primaLogo, alt: "Prima" },
  { src: aramexLogo, alt: "Aramex" },
];

const LogoCarousel = () => {
  return (
    <section className="bg-white dark:bg-gray-900 py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-[#991B1B] mb-4">
          Trusted by Leading Businesses
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          We work closely with companies across various industries to deliver exceptional IT solutions.
        </p>
      </div>

      <div className="overflow-hidden">
        <motion.div
          className="flex space-x-20 items-center"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            duration: 30,
            ease: "linear",
          }}
        >
          {[...logos, ...logos].map((logo, index) => (
            <motion.img
              key={index}
              src={logo.src}
              alt={logo.alt}
              className="h-20 w-auto object-contain filter grayscale hover:grayscale-0 transition duration-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: index * 0.1 }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default LogoCarousel;
