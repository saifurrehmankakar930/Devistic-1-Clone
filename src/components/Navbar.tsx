import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onStartProject: () => void;
}

export default function Navbar({ onStartProject }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Why Us", href: "#why-us" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav
        id="app-navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "glass-nav py-4 shadow-lg" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 select-none group">
            <span className="text-3xl font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#5b4ef8] to-[#00c8ff] transition-all duration-300 group-hover:opacity-85" style={{ fontFamily: "'Arial Black', sans-serif" }}>
              DEVISTIC
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-10 text-xs font-semibold uppercase tracking-widest text-gray-400">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#00c8ff] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button
              id="desktop-cta-btn"
              onClick={onStartProject}
              className="bg-gradient-to-r from-[#5b4ef8] to-[#00c8ff] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-full hover:shadow-[0_0_20px_rgba(91,78,248,0.4)] transition-all duration-300 cursor-pointer flex items-center gap-1 hover:-translate-y-0.5"
            >
              Start a Project
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-700 p-1.5 rounded-lg border border-transparent hover:border-gray-800 transition-all"
              aria-label="Toggle Menu"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Back Drop */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          >
            {/* Mobile Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 right-0 w-80 h-full bg-[#0e0e1c] border-l border-white/5 p-6 flex flex-col justify-between shadow-2xl"
            >
              <div className="mt-12">
                <div className="flex items-center justify-between pb-6 border-b border-white/5 mb-8">
                  <span className="text-3xl font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#5b4ef8] to-[#00c8ff]" style={{ fontFamily: "'Arial Black', sans-serif" }}>
                    DEVISTIC
                  </span>
                  <button
                    onClick={() => setIsMobileOpen(false)}
                    className="p-1 text-gray-400 hover:text-white border border-white/5 rounded-full"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col space-y-5">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="text-lg font-medium text-gray-300 hover:text-white hover:pl-2 transition-all duration-200 py-1 border-b border-white/5"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pb-8">
                <button
                  id="mobile-cta-btn"
                  onClick={() => {
                    setIsMobileOpen(false);
                    onStartProject();
                  }}
                  className="w-full bg-gradient-to-r from-[#5b4ef8] to-[#00c8ff] text-white py-3.5 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(91,78,248,0.5)] transition-all duration-300 text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  Start a Project
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
