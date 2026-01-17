import React, { useState, useEffect } from "react";
import { animateScroll as scroll } from "react-scroll";
import { COLORS } from "../config/constants";

const BackToTop = ({ darkMode }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => scroll.scrollToTop({ duration: 500 });

  return visible ? (
    <button
      onClick={scrollToTop}
      style={{
        backgroundColor: darkMode ? COLORS.primaryDark : COLORS.primary,
        color: COLORS.textLight,
      }}
      className="fixed bottom-6 right-6 p-3 rounded-full shadow-xl transition-colors"
    >
      ↑
    </button>
  ) : null;
};

export default BackToTop;
