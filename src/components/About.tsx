import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const bulletPoints = [
    "Pioneering digital frameworks engineered for modern business scale",
    "Bespoke visual branding systems crafted by award-winning artists",
    "High-performance engineering protocols prioritizing speed & security",
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#5b4ef8]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Decorative visual container */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-md aspect-square bg-[#0e0e1c] rounded-3xl border border-white/10 p-8 flex items-center justify-center shadow-2xl overflow-hidden group">
              {/* Internal abstract grid background */}
              <div className="absolute inset-0 bg-grid line opacity-10" />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#5b4ef8]/10 via-transparent to-[#00c8ff]/10 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Massive "D" character */}
              <span className="font-bebas text-[220px] sm:text-[280px] text-white/5 select-none leading-none group-hover:scale-105 group-hover:text-[#5b4ef8]/15 transition-all duration-700">
                D
              </span>
              
              {/* Foreground letter 'D' glowing gradient */}
              <span className="absolute font-bebas text-[180px] sm:text-[240px] leading-none select-none gradient-text drop-shadow-[0_10px_40px_rgba(91,78,248,0.2)]">
                D
              </span>

              {/* Decorative design corner marks */}
              <div className="absolute top-6 left-6 w-4 h-4 border-t-2 border-l-2 border-[#00c8ff]/40" />
              <div className="absolute bottom-6 right-6 w-4 h-4 border-b-2 border-r-2 border-[#5b4ef8]/40" />

              {/* Floating Badge "🚀 Innovation First" */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-[#07070f]/90 border border-white/10 px-6 py-3 rounded-2xl shadow-2xl flex items-center space-x-2.5 backdrop-blur-md whitespace-nowrap"
              >
                <span className="text-xl">🚀</span>
                <span className="text-xs font-bold tracking-wider text-white uppercase font-sans">
                  Innovation First
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Informative column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col space-y-6"
          >
            {/* Tag */}
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-[#00c8ff]" />
              <span className="text-[#00c8ff] text-sm font-semibold uppercase tracking-wider">
                WHO WE ARE
              </span>
            </div>

            {/* Title */}
            <h2 className="text-4xl sm:text-5xl font-bebas tracking-wide text-white leading-tight">
              An Innovative Digital Agency <br />
              <span className="gradient-text">Designed to Scale Your Vision</span>
            </h2>

            {/* Description */}
            <p className="text-gray-400 font-light leading-relaxed">
              At Devistic, we design and implement next-generation digital products. We don't believe in generic templates. Instead, we collaborate with disruptors, startups, and global enterprises to deliver premium custom solutions.
            </p>

            {/* Bullet Points with ✦ Icon */}
            <div className="space-y-4 pt-2">
              {bulletPoints.map((point, i) => (
                <div key={i} className="flex items-start space-x-3 group">
                  <span className="text-[#5b4ef8] text-sm mt-1 sm:mt-1.5 font-bold group-hover:scale-120 transition-transform select-none">
                    ✦
                  </span>
                  <p className="text-gray-300 font-medium text-sm sm:text-base leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            {/* Button Link to Services section */}
            <div className="pt-6">
              <a
                href="#services"
                className="inline-flex items-center space-x-3 text-white font-semibold group bg-[#0e0e1c] hover:bg-[#07070f] border border-white/10 hover:border-[#5b4ef8] py-3.5 px-6 rounded-xl transition-all duration-300 shadow-md"
              >
                <span>Our Services</span>
                <ArrowRight className="w-4 h-4 text-[#00c8ff] group-hover:translate-x-1.5 transition-transform" />
              </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
