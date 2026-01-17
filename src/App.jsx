import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PackSommeil from "./components/PackSommeil";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";


function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="scroll-smooth transition-colors duration-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero />
      <PackSommeil />
      <Portfolio />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
