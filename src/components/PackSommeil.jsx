import React from "react";
import { motion } from "framer-motion";
import { COLORS } from "../config/constants";

const PackSommeil = ({ darkMode }) => {
  const textColor = darkMode ? COLORS.textDark : COLORS.textLight;
  return (
    <section
      id="packsommeil"
      className="py-16 px-4 text-center"
      style={{ backgroundColor: darkMode ? COLORS.primaryDark : COLORS.primaryHover }}
    >
      <motion.h2
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ color: textColor }}
        className="text-3xl md:text-4xl font-bold mb-6"
      >
        ✨ Pack Sommeil Réparateur ✨
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1 }}
        style={{ color: textColor }}
        className="text-lg max-w-2xl mx-auto mb-6"
      >
        Découvrez le <strong>Pack Sommeil Réparateur</strong> de <strong>REFA</strong>, conçu pour sublimer vos nuits avec <strong>élégance et douceur</strong>.
      </motion.p>
    </section>
  );
};

export default PackSommeil;
