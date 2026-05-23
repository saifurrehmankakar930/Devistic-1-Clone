import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import WhyUs from "./components/WhyUs";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("devistic-theme");
      return (saved as "dark" | "light") || "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }
    localStorage.setItem("devistic-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleScrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Back glow decoration */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#5b4ef8]/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#00c8ff]/5 blur-[120px]" />
      </div>

      {/* Main Structural Layout */}
      <div className="relative z-10 flex flex-col min-h-screen justify-between">
        
        {/* Navigation bar Header */}
        <Navbar onStartProject={handleScrollToContact} />

        {/* Content stream sections */}
        <main className="flex-grow">
          {/* Animated Hero Header banner with Stats widget */}
          <Hero />

          {/* About core agency capabilities */}
          <About />

          {/* Catalog of specialized services offerings */}
          <Services />

          {/* Case studies portfolio gallery */}
          <Portfolio />

          {/* Solutions architecture delivery steps */}
          <Process />

          {/* Customer rating and feedback grid */}
          <Testimonials />

          {/* Award achievements and competitive benefits catalog */}
          <WhyUs />

          {/* Contact form system backed by database operations */}
          <ContactForm />
        </main>

        {/* Brand footer signature with links */}
        <Footer />
        
      </div>

      {/* Premium Floating Dark & Light Mode Toggle */}
      <div className="fixed bottom-6 right-6 z-[9999]">
        <motion.button
          id="theme-toggle-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleTheme}
          className="w-12 h-12 rounded-full cursor-pointer flex items-center justify-center bg-[#12121e] border border-white/10 shadow-lg text-white transition-all duration-300 hover:border-[#00c8ff] hover:shadow-[0_0_20px_rgba(0,200,255,0.3)]"
          title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
          aria-label="Toggle Theme"
        >
          <AnimatePresence mode="wait" initial={false}>
            {theme === "dark" ? (
              <motion.div
                key="moon"
                initial={{ rotate: -45, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 45, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <Moon className="w-5 h-5 text-[#00c8ff]" />
              </motion.div>
            ) : (
              <motion.div
                key="sun"
                initial={{ rotate: 45, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: -45, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <Sun className="w-5 h-5 text-amber-500" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

    </div>
  );
}
