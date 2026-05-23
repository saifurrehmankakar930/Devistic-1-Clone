import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, HelpCircle, CheckCircle, AlertTriangle, Sparkles, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { saveLead, isSupabaseConfigured } from "../lib/supabase";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Mobile App & Web Development",
    message: ""
  });

  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{
    type: "success" | "error" | "warning";
    message: string;
  } | null>(null);

  const servicesList = [
    "Mobile App & Web Development",
    "UI/UX Design from Professionals",
    "Boost Digital Presence & Visibility",
    "Designing & Branding Solutions",
    "Strategic Growth Consulting"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setNotification({
        type: "error",
        message: "Please fill in all mandatory fields (Name and Email)."
      });
      return;
    }

    setIsLoading(true);
    setNotification(null);

    try {
      const { data, error, fallbackUsed } = await saveLead(formData);

      if (error) {
        setNotification({
          type: "error",
          message: `Submission failed: ${error}`
        });
      } else if (fallbackUsed) {
        setNotification({
          type: "warning",
          message: "Saved to local cache! Connect Supabase credentials in your secrets to enable live database storage."
        });
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "Mobile App & Web Development",
          message: ""
        });
      } else {
        setNotification({
          type: "success",
          message: "Form submitted successfully to Supabase! We will contact you soon."
        });
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "Mobile App & Web Development",
          message: ""
        });
      }
    } catch (err: any) {
      setNotification({
        type: "error",
        message: `An unexpected error occurred: ${err.message || err}`
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#0e0e1c] grid-bg">
      {/* Absolute top glowing backgrounds */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#00c8ff]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#5b4ef8]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Block: Info Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/5 px-4 py-1.5 rounded-full">
                <Sparkles className="w-4 h-4 text-[#00c8ff]" />
                <span className="text-[#00c8ff] text-xs font-semibold tracking-wider uppercase">
                  GET IN TOUCH
                </span>
              </div>
              
              <h2 className="text-4xl sm:text-5xl font-bebas tracking-wide text-white leading-tight">
                Let's Build Something <br />
                <span className="gradient-text">Extraordinary Ready for Scale</span>
              </h2>

              <p className="text-gray-400 font-light text-base leading-relaxed max-w-md">
                Have a concept or a blueprint in mind? Drop us a prompt or submit your inquiry. Our expert design-to-delivery engineers answer all project requests within 24 hours.
              </p>
            </div>

            {/* Info Items List */}
            <div className="space-y-6">
              {/* Phone item */}
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 bg-[#07070f] group-hover:bg-[#5b4ef8]/15 border border-white/10 group-hover:border-[#5b4ef8]/40 rounded-xl flex items-center justify-center text-[#00c8ff] transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xs font-semibold text-gray-500 uppercase tracking-widest leading-none mb-1">
                    Call Center
                  </span>
                  <a href="tel:+923000000000" className="text-white hover:text-[#00c8ff] transition-colors text-base font-bold font-sans">
                    +92 (300) 000-0000
                  </a>
                </div>
              </div>

              {/* Email item */}
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 bg-[#07070f] group-hover:bg-[#5b4ef8]/15 border border-white/10 group-hover:border-[#5b4ef8]/40 rounded-xl flex items-center justify-center text-[#00c8ff] transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xs font-semibold text-gray-500 uppercase tracking-widest leading-none mb-1">
                    Direct Email
                  </span>
                  <a href="mailto:hello@devistic.com" className="text-white hover:text-[#00c8ff] transition-colors text-base font-bold font-sans">
                    hello@devistic.com
                  </a>
                </div>
              </div>

              {/* Location item */}
              <div className="flex items-center space-x-4 group">
                <div className="w-12 h-12 bg-[#07070f] group-hover:bg-[#5b4ef8]/15 border border-white/10 group-hover:border-[#5b4ef8]/40 rounded-xl flex items-center justify-center text-[#00c8ff] transition-all">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xs font-semibold text-gray-500 uppercase tracking-widest leading-none mb-1">
                    Studio Headquarters
                  </span>
                  <span className="text-white text-base font-bold font-sans">
                    Karachi, Sindh, Pakistan
                  </span>
                </div>
              </div>
            </div>

            {/* Supabase connection indicator badge */}
            <div className="pt-4 border-t border-white/5">
              <div className="inline-flex items-center space-x-2">
                <Building2 className="w-4 h-4 text-gray-500" />
                <span className="text-2xs uppercase tracking-widest font-sans text-gray-500">
                  DATABASE ENGINE: {isSupabaseConfigured ? "🟢 LIVE SUPABASE" : "🔵 ENCRYPTED LOCAL DATA"}
                </span>
              </div>
            </div>

          </div>

          {/* Right Block: Interactive Form Card (7 cols) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card bg-[#07070f]/90 backdrop-blur-xl p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden"
            >
              {/* Internal decorative mesh element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00c8ff]/10 to-transparent blur-2xl pointer-events-none rounded-full" />

              {/* Toast / Notification section loaded dynamically */}
              <AnimatePresence>
                {notification && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`p-4 rounded-xl border flex items-start space-x-3 mb-6 relative z-10 ${
                      notification.type === "success"
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                        : notification.type === "warning"
                        ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                        : "bg-rose-500/10 border-rose-500/30 text-rose-400"
                    }`}
                  >
                    {notification.type === "success" && <CheckCircle className="w-5 h-5 mt-0.5 shrink-0" />}
                    {notification.type === "warning" && <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0" />}
                    {notification.type === "error" && <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0" />}
                    <div className="flex-1">
                      <span className="text-xs font-semibold uppercase tracking-wider block">
                        {notification.type === "success" ? "Success Notification" : notification.type === "warning" ? "Configuration Notice" : "Submission Error"}
                      </span>
                      <p className="text-sm font-light leading-relaxed mt-0.5">
                        {notification.message}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                
                {/* Full Name & Email (2 columns) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Name field */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400">
                      Full Name <span className="text-[#00c8ff]">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="e.g. Saif Ur Rehman"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="bg-[#0e0e1c] text-white border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-1 focus:ring-[#00c8ff] focus:border-transparent transition-all font-sans text-sm"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400">
                      Email Address <span className="text-[#00c8ff]">*</span>
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="e.g. saif@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-[#0e0e1c] text-white border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-1 focus:ring-[#00c8ff] focus:border-transparent transition-all font-sans text-sm"
                    />
                  </div>

                </div>

                {/* Phone & Service dropdown (2 columns) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Phone field */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="text"
                      name="phone"
                      placeholder="e.g. +92 300 1234567"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="bg-[#0e0e1c] text-white border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-1 focus:ring-[#00c8ff] focus:border-transparent transition-all font-sans text-sm"
                    />
                  </div>

                  {/* Service dropdown select */}
                  <div className="flex flex-col space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400">
                      Select Project Service
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="bg-[#0e0e1c] text-white border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-1 focus:ring-[#00c8ff] focus:border-transparent cursor-pointer transition-all font-sans text-sm"
                    >
                      {servicesList.map((serviceName) => (
                        <option
                          key={serviceName}
                          value={serviceName}
                          className="bg-[#0e0e1c] text-white py-2"
                        >
                          {serviceName}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>

                {/* Project details area */}
                <div className="flex flex-col space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-400">
                    Project Details
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your brand vision, target timeline, or necessary tech constraints..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="bg-[#0e0e1c] text-white border border-white/10 rounded-xl px-4 py-3.5 focus:outline-none focus:ring-1 focus:ring-[#00c8ff] focus:border-transparent transition-all font-sans text-sm resize-none"
                  />
                </div>

                {/* Lead Submit Button */}
                <div className="pt-2">
                  <button
                    required-id="contact-form-submit"
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-[#5b4ef8] to-[#00c8ff] text-white py-4 px-8 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(91,78,248,0.5)] transition-all duration-300 flex items-center justify-center space-x-2.5 cursor-pointer disabled:opacity-50"
                  >
                    <span>{isLoading ? "Submitting Inquiry..." : "Send Message 🚀"}</span>
                    {!isLoading && <Send className="w-4 h-4 text-white" />}
                  </button>
                </div>

              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
