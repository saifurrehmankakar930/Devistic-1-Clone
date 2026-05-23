import * as Icons from "lucide-react";
import { SERVICES_DATA } from "../data";
import { motion } from "motion/react";

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#07070f]">
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#00c8ff]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/5 px-4 py-1.5 rounded-full mb-4">
            <span className="text-[#00c8ff] text-xs font-semibold tracking-wider uppercase">
              Services We Offer
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bebas tracking-wide text-white mb-4">
            Turn Information Into <span className="gradient-text">Actionable Insights</span>
          </h2>
          <p className="text-gray-400 font-light text-base sm:text-lg">
            We solve modern digital challenges by building bespoke visual interfaces, lightning-fast native ecosystems, and conversion-focused growth configurations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_DATA.map((service, idx) => {
            // Dynamically resolve the icon from lucide-react
            const IconComponent = (Icons as any)[service.iconName] || Icons.HelpCircle;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card bg-[#0e0e1c]/80 backdrop-blur-xl rounded-2xl p-8 border border-white/10 transition-all duration-300 hover:-translate-y-2.5 glow-purple-hover group relative overflow-hidden"
              >
                {/* Decorative hover gradient corner background */}
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#5b4ef8]/10 group-hover:bg-[#5b4ef8]/20 blur-xl rounded-full transition-all duration-300" />

                {/* Icon box */}
                <div className="p-3.5 bg-gradient-to-tr from-[#5b4ef8]/15 to-[#00c8ff]/15 border border-white/10 rounded-xl w-14 h-14 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                  <IconComponent className="w-7 h-7 text-[#00c8ff] group-hover:text-white transition-colors duration-300" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold font-sans text-white mb-3 group-hover:text-[#00c8ff] transition-colors duration-200">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 font-light text-sm sm:text-base leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 text-sm font-semibold tracking-wider text-[#00c8ff] group-hover:text-[#5b4ef8] transition-colors duration-200"
                >
                  <span>Build This Project</span>
                  <span className="transform group-hover:translate-x-1.5 transition-transform duration-200 text-lg leading-none">
                    →
                  </span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
