import { PROCESS_DATA } from "../data";
import { motion } from "motion/react";
import { Compass } from "lucide-react";

export default function Process() {
  return (
    <section id="process" className="py-24 relative overflow-hidden bg-[#07070f]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header content */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/5 px-4 py-1.5 rounded-full mb-4">
            <Compass className="w-4 h-4 text-[#00c8ff]" />
            <span className="text-[#00c8ff] text-xs font-semibold tracking-wider uppercase">
              Our Process
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bebas tracking-wide text-white mb-4">
            A Blueprint Built as a <span className="gradient-text">Solutions Provider</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            We follow a rigorous, 4-step creative-engineering workflow that ensures high fidelity, zero runtime breakdowns, and maximized growth conversions.
          </p>
        </div>

        {/* Process Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_DATA.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-card gradient-border-hover rounded-2xl p-8 border border-white/10 bg-[#0e0e1c]/80 backdrop-blur-xl relative flex flex-col justify-between group h-full cursor-default"
            >
              <div>
                {/* Large Gradient Number */}
                <span className="font-bebas text-5xl sm:text-6xl tracking-wider select-none gradient-text block mb-6 transition-transform duration-300 group-hover:scale-105">
                  {step.number}
                </span>

                {/* Step Title */}
                <h3 className="text-xl font-bold font-sans text-white mb-3 group-hover:text-[#00c8ff] transition-colors duration-200">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-gray-400 font-light text-sm sm:text-base leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connecting line helper arrow on desktop screens */}
              {idx < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-8 -translate-y-1/2 text-gray-700 pointer-events-none select-none text-xl font-mono">
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
