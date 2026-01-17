import React from "react";
import { motion } from "framer-motion";
import { COLORS } from "../config/constants";

const Hero = ({ darkMode }) => {
  const textColor = darkMode ? COLORS.textDark : COLORS.textLight;

  return (
    <section
      id="accueil"
      className="hero min-h-screen flex flex-col justify-center items-center text-center px-4 pt-24 bg-cover bg-center relative"
      style={{
        backgroundImage: `url('/images/hero_image.png')`, // ton image ici
        backgroundColor: darkMode ? COLORS.primaryDark : COLORS.primary, // fallback si l'image ne charge pas
      }}
    >
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        style={{ color: textColor }}
        className="text-4xl md:text-5xl font-bold mb-4"
      >
        Bienvenue chez REFA 
      </motion.h1>
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
        style={{ color: textColor }}
        className="text-lg max-w-xl mb-6"
      >
        Où la beauté rencontre l’élégance et la sophistication. Chaque détail, chaque texture et chaque produit sont pensés pour révéler votre féminité avec grâce et raffinement.
      </motion.p>
      <motion.button
        whileHover={{ scale: 1.05 }}
        style={{ backgroundColor: COLORS.primary, color: COLORS.textLight }}
        className="mt-8 py-3 px-6 rounded shadow-lg font-medium transition-colors"
      >
        Découvrir le Pack Sommeil
      </motion.button>
    </section>
  );
};

export default Hero;
