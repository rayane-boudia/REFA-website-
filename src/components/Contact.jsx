import React from "react";
import { motion } from "framer-motion";
import { COLORS } from "../config/constants";

const Contact = ({ darkMode }) => {
  const textColor = darkMode ? COLORS.textDark : COLORS.textLight;
  const inputBg = darkMode ? "#333" : "#fff";

  return (
    <section id="contact" className="py-16 px-4 text-center">
      <motion.h2
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{ color: textColor }}
        className="text-3xl md:text-4xl font-bold mb-6"
      >
        Contactez-nous
      </motion.h2>
      <motion.form
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1 }}
        className="max-w-md mx-auto flex flex-col gap-4"
      >
        <input type="text" placeholder="Nom" style={{ backgroundColor: inputBg, color: textColor }} className="border p-3 rounded" />
        <input type="email" placeholder="Email" style={{ backgroundColor: inputBg, color: textColor }} className="border p-3 rounded" />
        <textarea placeholder="Message" rows="4" style={{ backgroundColor: inputBg, color: textColor }} className="border p-3 rounded"></textarea>
        <motion.button
          whileHover={{ scale: 1.05 }}
          style={{ backgroundColor: COLORS.primary, color: COLORS.textLight }}
          className="py-3 rounded font-medium transition-colors"
        >
          Envoyer
        </motion.button>
      </motion.form>
    </section>
  );
};

export default Contact;
