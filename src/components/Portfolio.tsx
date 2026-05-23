import { PORTFOLIO_DATA } from "../data";
import { motion } from "motion/react";
import { ExternalLink, Sparkles } from "lucide-react";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 relative overflow-hidden bg-[#0e0e1c]">
      {/* Decorative gradient glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#5b4ef8]/5 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center space-x-2 text-[#00c8ff] uppercase text-xs font-semibold tracking-wider mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Recent Work</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bebas tracking-wide text-white leading-tight">
              Crafting Premium <br />
              <span className="gradient-text">Digital Experiences</span>
            </h2>
          </div>
          <p className="text-gray-400 font-light text-base md:max-w-md">
            Take a look at how we merge strict development architectures with beautiful creative design paradigms to deliver digital masterpieces.
          </p>
        </div>

        {/* Portfolio CSS Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative h-[340px] sm:h-[400px] rounded-3xl overflow-hidden group shadow-2xl border border-white/10 cursor-pointer ${
                project.colSpanClass || ""
              }`}
            >
              {/* Background cover image with fallback styling */}
              <div className="absolute inset-0 bg-[#07070f]" />
              <img
                src={project.imageUrl}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700"
              />

              {/* Dynamic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07070f] via-[#07070f]/40 to-transparent group-hover:from-[#0e0e1c] group-hover:via-[#0e0e1c]/60 to-transparent transition-all duration-500" />

              {/* Massive Number Watermark (representing visual index) */}
              <div className="absolute top-6 right-8 select-none pointer-events-none transition-transform duration-500 group-hover:scale-105">
                <span className="font-bebas text-7xl sm:text-8xl text-white/5 group-hover:text-white/10 transition-colors duration-500">
                  {project.numberWatermark}
                </span>
              </div>

              {/* Bottom details card content */}
              <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8 flex flex-col justify-end h-full z-10">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {/* Category */}
                  <div className="inline-block bg-[#00c8ff]/10 border border-[#00c8ff]/20 text-[#00c8ff] uppercase tracking-wider text-2xs px-3 py-1 rounded-full mb-3 font-semibold">
                    {project.category}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold font-sans text-white mb-3 tracking-tight group-hover:text-[#00c8ff] transition-colors duration-200">
                    {project.title}
                  </h3>

                  {/* Secondary read details metadata (fades in on hover) */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center space-x-2 text-sm text-gray-400 font-light">
                    <span className="text-xs">LAUNCH PROJECT</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#00c8ff]" />
                  </div>
                </div>
              </div>

              {/* Hover card border glow */}
              <div className="absolute inset-0 border border-transparent group-hover:border-[#00c8ff]/30 rounded-3xl transition-colors duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
