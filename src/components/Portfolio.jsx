import React from "react";
import { motion } from "framer-motion";
import { IMAGES } from "../config/constants";

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-16 px-4 text-center bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl md:text-4xl font-bold mb-8">Notre Univers REFA</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {IMAGES.map((img, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="overflow-hidden rounded-xl shadow-lg cursor-pointer transition-transform duration-300"
          >
            <img src={img} alt={`REFA ${i}`} className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
