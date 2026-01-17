import React from "react";
import { COLORS } from "../config/constants";

const Footer = ({ darkMode }) => {
  return (
    <footer
      className="py-6 text-center"
      style={{
        backgroundColor: darkMode ? COLORS.primaryDark : COLORS.primary,
        color: COLORS.textLight,
      }}
    >
      <p>© 2026 REFA. Tous droits réservés.</p>
      <p className="mt-1">Suivez-nous sur Instagram, Facebook, TikTok</p>
    </footer>
  );
};

export default Footer;
