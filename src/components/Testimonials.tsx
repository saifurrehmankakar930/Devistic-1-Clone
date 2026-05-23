import { TESTIMONIALS_DATA } from "../data";
import { motion } from "motion/react";
import { Star, MessageSquare } from "lucide-react";

export default function Testimonials() {
  const averageRating = "4.9";
  const numReviews = "145 Reviews";

  // Helper to render star ratings icon list
  const renderStars = (rating: number) => {
    return (
      <div className="flex space-x-1 text-amber-400 select-none">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            className={`w-4 h-4 ${
              index < rating ? "fill-current text-amber-400" : "text-gray-700"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-[#0e0e1c]">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Rating and Header Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left info box (Big Rating) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/5 px-4 py-1.5 rounded-full">
              <MessageSquare className="w-4 h-4 text-[#00c8ff]" />
              <span className="text-[#00c8ff] text-xs font-semibold tracking-wider uppercase">
                TESTIMONIALS & FEEDBACK
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bebas tracking-wide text-white leading-tight">
              Trusted By Disruptive <br />
              <span className="gradient-text">Brands & Startups</span>
            </h2>
            <p className="text-gray-400 font-light max-w-md">
              Check out how companies succeed when their project lifecycle is backed by full-stack engineering discipline.
            </p>
          </div>

          {/* Right rating widget (Large display) */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="glass-card bg-[#07070f]/80 p-8 rounded-3xl border border-white/10 flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-8 text-center sm:text-left shadow-xl relative overflow-hidden w-full max-w-md">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#5b4ef8]/5 blur-2xl rounded-full" />
              
              <div>
                <span className="font-bebas text-6xl sm:text-7xl gradient-text select-none block leading-none">
                  {averageRating}
                </span>
                <span className="text-sm font-semibold text-gray-400 uppercase tracking-widest mt-1 block">
                  OUT OF 5 STARS
                </span>
              </div>

              <div className="h-px sm:h-16 w-16 sm:w-px bg-white/10" />

              <div className="flex flex-col items-center sm:items-start space-y-1.5">
                <div className="flex text-amber-400 space-x-1">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-current text-amber-400" />
                  ))}
                </div>
                <p className="text-sm font-bold text-white tracking-wide">
                  Excellent Quality Score
                </p>
                <p className="text-xs text-[#00c8ff] font-light">
                  Based on verified client reviews on Clutch & G2
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card bg-[#07070f]/80 backdrop-blur-xl rounded-2xl p-8 border border-white/10 flex flex-col justify-between hover:border-[#5b4ef8]/30 transition-all duration-300 relative group h-full cursor-default"
            >
              {/* Card Quote */}
              <div className="space-y-6">
                {/* Micro stars rating list inside child card */}
                {renderStars(testimonial.rating)}

                <p className="text-gray-300 font-light text-sm sm:text-base leading-relaxed italic relative z-10">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Author Metadata signature bottom area */}
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center space-x-4">
                {/* Initials avatar circle box */}
                <div className="w-12 h-12 bg-gradient-to-tr from-[#5b4ef8] to-[#00c8ff] text-white rounded-full flex items-center justify-center font-bold tracking-wider font-sans text-sm shadow-md select-none">
                  {testimonial.avatarInitials}
                </div>

                {/* Name & Title */}
                <div className="flex flex-col">
                  <span className="font-semibold text-white tracking-wide text-sm sm:text-base font-sans group-hover:text-[#00c8ff] transition-colors duration-200">
                    {testimonial.name}
                  </span>
                  <span className="text-xs text-gray-500 font-light">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
