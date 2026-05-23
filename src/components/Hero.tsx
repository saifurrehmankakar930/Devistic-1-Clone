import { useState, useEffect } from "react";
import { ArrowRight, ArrowDown, Award, Globe, Users, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Hero() {
  const words = ["DESIGN", "DEVELOP", "DELIVER"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { value: "150+", label: "Projects Completed", icon: Award },
    { value: "5+ Years", label: "Industry Experience", icon: Trophy },
    { value: "98%", label: "Satisfaction Rate", icon: Users },
    { value: "30+ Team", label: "Creative Minds", icon: Globe },
  ];

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-between overflow-hidden grid-bg">
      {/* Background Floating Blobs from Professional Polish theme */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#5b4ef8]/20 blur-[120px] rounded-full animate-float-slow pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#00c8ff]/10 blur-[100px] rounded-full animate-float-medium pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-[#f84ee6]/10 blur-[80px] rounded-full animate-float-fast pointer-events-none" />

      {/* Main Content container */}
      <div className="max-w-7xl mx-auto px-6 w-full flex-grow flex flex-col justify-center items-center text-center relative z-10 py-12">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00c8ff] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00c8ff]"></span>
          </span>
          <span className="text-xs font-semibold tracking-wider text-gray-300 uppercase">
            Digital Agency & Creative Studio
          </span>
        </motion.div>

        {/* Heading using Bebas Neue */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-bebas tracking-wide text-white leading-[1.05] max-w-5xl mb-6">
          WE{" "}
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 380, damping: 35 }}
            className="relative inline-flex items-center overflow-hidden"
          >
            {/* Invisible spacer to reserve width/height and maintain pixel-perfect baseline alignment */}
            <span className="invisible select-none opacity-0" aria-hidden="true">
              {words[currentWordIndex]}
            </span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={words[currentWordIndex]}
                className="absolute left-0 top-0 w-full h-full flex flex-row whitespace-nowrap"
              >
                {words[currentWordIndex].split("").map((char, index) => (
                  <motion.span
                    key={`${words[currentWordIndex]}-${index}`}
                    initial={{ opacity: 0, y: "80%", rotateX: -70, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: "-80%", rotateX: 70, filter: "blur(6px)" }}
                    transition={{
                      duration: 0.55,
                      ease: [0.16, 1, 0.3, 1], // premium custom cubic-bezier ease
                      delay: index * 0.04
                    }}
                    style={{ transformOrigin: "50% 100%" }}
                    className="inline-block gradient-text text-left select-none font-bebas"
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.span>
            </AnimatePresence>
          </motion.span>{" "}
          <br className="sm:hidden" />
          DIGITAL EXPERIENCES
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 text-lg sm:text-xl max-w-2xl font-light leading-relaxed mb-10"
        >
          Devistic is a high-performance, client-focused creative digital agency. We blend immersive visual design, robust architecture, and intelligent strategy to scale brand influence and authority.
        </motion.p>

        {/* Two Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full mb-20"
        >
          <a
            href="#portfolio"
            className="w-full sm:w-auto bg-white text-black font-extrabold uppercase text-xs tracking-widest px-8 py-4 rounded-sm hover:bg-[#00c8ff] hover:text-white hover:shadow-[0_0_20px_rgba(0,200,255,0.4)] transition-all duration-300 block text-center"
          >
            View Our Work
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto bg-transparent border border-white/20 hover:border-[#5b4ef8] text-white font-extrabold uppercase text-xs tracking-widest px-8 py-4 rounded-sm hover:bg-white/10 transition-all duration-300 block text-center backdrop-blur-sm"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden bg-[#0e0e1c]/80 backdrop-blur-xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#5b4ef8]/5 to-transparent blur-3xl rounded-full pointer-events-none" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 justify-items-center">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-center space-y-2 group">
                <div className="p-2 bg-gradient-to-br from-[#5b4ef8]/10 to-[#00c8ff]/10 border border-white/10 rounded-lg group-hover:border-[#00c8ff]/30 transition-all duration-300 mb-1">
                  <stat.icon className="w-5 h-5 text-[#00c8ff]" />
                </div>
                <span className="font-bebas text-3xl sm:text-4xl tracking-wider text-white">
                  {stat.value}
                </span>
                <span className="text-[9px] uppercase tracking-tighter text-gray-500 font-bold font-sans">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bounce Down Indicator */}
      <div className="flex justify-center mt-12">
        <a href="#about" className="text-gray-500 hover:text-white transition-colors duration-200 animate-bounce p-2 mt-4">
          <ArrowDown className="w-5 h-5 text-gray-400" />
        </a>
      </div>
    </section>
  );
}
