import { Facebook, Linkedin, Twitter, MessageSquare, Heart, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const usefulLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Why Us", href: "#why-us" },
  ];

  const servicesLinks = [
    { name: "Web & Native App Dev", href: "#services" },
    { name: "High-End UI/UX Design", href: "#services" },
    { name: "Identity & Logo Branding", href: "#services" },
    { name: "Digital Growth Optimization", href: "#services" },
  ];

  const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
    { name: "X Studio", icon: Twitter, href: "https://twitter.com" },
    { name: "WhatsApp Direct", icon: MessageSquare, href: "https://wa.me" },
  ];

  return (
    <footer id="app-footer" className="bg-[#07070f] border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
      {/* Background decoration blur */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-[#5b4ef8]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Core 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Logo & Media Socials (4 Grid Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <span className="text-3xl font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#5b4ef8] to-[#00c8ff] block" style={{ fontFamily: "'Arial Black', sans-serif" }}>
              DEVISTIC
            </span>
            <p className="text-gray-400 font-light text-sm leading-relaxed max-w-sm">
              We engineer custom, high-caliber, secure digital architectures designed to position your brand at the absolute forefront of modern industry scale.
            </p>
            {/* Social icons row */}
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 bg-[#0e0e1c] border border-white/10 hover:border-[#00c8ff]/40 rounded-xl flex items-center justify-center text-gray-400 hover:text-[#00c8ff] transition-all duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Useful Links (2 Grid Cols) */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="font-bebas text-lg tracking-wider text-white uppercase">
              Useful Links
            </h4>
            <ul className="space-y-3">
              {usefulLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#00c8ff] hover:pl-1.5 transition-all duration-200 text-sm font-light block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <span className="text-gray-600 text-sm font-light select-none block">
                  Careers (Hiring!)
                </span>
              </li>
            </ul>
          </div>

          {/* Column 3: Services list (3 Grid Cols) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-bebas text-lg tracking-wider text-white uppercase">
              Our Agency Offerings
            </h4>
            <ul className="space-y-3">
              {servicesLinks.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-gray-400 hover:text-[#00c8ff] hover:pl-1.5 transition-all duration-200 text-sm font-light block"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Studio Contact list (3 Grid Cols) */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-bebas text-lg tracking-wider text-white uppercase">
              Get in Touch
            </h4>
            <div className="space-y-4">
              {/* Direct email display */}
              <div className="flex items-start space-x-3 group">
                <Mail className="w-4 h-4 text-[#00c8ff] mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                <a href="mailto:hello@devistic.com" className="text-gray-400 hover:text-[#00c8ff] transition-all text-sm font-light leading-relaxed">
                  hello@devistic.com
                </a>
              </div>

              {/* Direct call display */}
              <div className="flex items-start space-x-3 group">
                <Phone className="w-4 h-4 text-[#00c8ff] mt-1 shrink-0 group-hover:scale-110 transition-transform" />
                <a href="tel:+923000000000" className="text-gray-400 hover:text-[#00c8ff] transition-all text-sm font-light leading-relaxed">
                  +92 (300) 000-0000
                </a>
              </div>

              {/* Direct location representation */}
              <div className="flex items-start space-x-3 group">
                <MapPin className="w-4 h-4 text-[#00c8ff] mt-1 shrink-0" />
                <span className="text-gray-400 text-sm font-light leading-relaxed">
                  Karachi, Sindh, Pakistan
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar Details */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs text-gray-500 font-light">
            © {currentYear} Devistic Media Agency. All rights reserved.
          </p>
          <div className="flex items-center space-x-1.5 text-xs text-gray-500 font-light bg-[#0e0e1c] border border-white/10 px-4 py-2 rounded-full select-none">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 fill-current text-[#5b4ef8] animate-pulse" />
            <span>in Pakistan</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
