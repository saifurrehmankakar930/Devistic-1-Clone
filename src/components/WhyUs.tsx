import * as Icons from "lucide-react";
import { BENEFITS_DATA, AWARDS_DATA } from "../data";
import { motion } from "motion/react";

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 relative overflow-hidden bg-[#07070f]">
      {/* Absolute floating decorations */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#5b4ef8]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Block: Why us points */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/5 px-4 py-1.5 rounded-full mb-4">
                <Icons.HelpCircle className="w-4 h-4 text-[#00c8ff]" />
                <span className="text-[#00c8ff] text-xs font-semibold tracking-wider uppercase">
                  WHY DEVISTIC?
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bebas tracking-wide text-white leading-tight">
                Pioneering the Future of <br />
                <span className="gradient-text">Creative Digital Engineering</span>
              </h2>
            </div>

            <div className="space-y-6">
              {BENEFITS_DATA.map((benefit) => {
                const IconComponent = (Icons as any)[benefit.iconName] || Icons.CheckCircle;
                return (
                  <div key={benefit.id} className="flex items-start space-x-4 group p-4 rounded-xl hover:bg-white/5 transition-colors duration-200">
                    <div className="p-3 bg-gradient-to-tr from-[#5b4ef8]/10 to-[#00c8ff]/10 border border-white/10 rounded-xl text-[#00c8ff] group-hover:text-white group-hover:from-[#5b4ef8] group-hover:to-[#00c8ff] transition-all duration-300">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#00c8ff] transition-colors duration-200">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-400 font-light text-sm sm:text-base leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Block: Awards box with 3 awards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="glass-card bg-[#0e0e1c]/80 backdrop-blur-xl rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#00c8ff]/10 blur-[100px] rounded-full pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-[#5b4ef8]/10 blur-[100px] rounded-full pointer-events-none" />

              <div className="flex items-center space-x-2.5 mb-8 border-b border-white/10 pb-6">
                <Icons.Trophy className="w-6 h-6 text-amber-400" />
                <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-widest uppercase">
                  Industry Awards & Accolades
                </h3>
              </div>

              <div className="space-y-6">
                {AWARDS_DATA.map((award) => {
                  const IconComponent = (Icons as any)[award.iconName] || Icons.Award;
                  return (
                    <div
                      key={award.id}
                      className="flex items-center justify-between p-4 bg-[#07070f]/60 hover:bg-[#07070f]/90 border border-white/10 rounded-2xl transition-all duration-300 hover:border-[#5b4ef8]/20 hover:shadow-lg relative group/item overflow-hidden"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-11 h-11 bg-white/5 rounded-xl flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                          <IconComponent className="w-5 h-5 text-amber-400" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-white text-sm sm:text-base group-hover/item:text-[#00c8ff] transition-colors">
                            {award.title}
                          </span>
                          <span className="text-xs text-gray-500">
                            {award.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-semibold px-2.5 py-1 bg-white/5 border border-white/10 text-[#00c8ff] rounded-md font-sans">
                          {award.year}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Little detail note */}
              <div className="mt-8 pt-4 text-center border-t border-white/5">
                <p className="text-2xs text-gray-500 uppercase tracking-widest font-sans">
                  PROUDLY HEADQUARTERED IN PAKISTAN
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
