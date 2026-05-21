import React from "react";
import { motion } from "framer-motion";
import { FaChevronUp, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  // Elastic spring pop-up animation matching the master timeline design
  const footerVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 16,
        duration: 0.6,
      },
    },
  };

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-slate-300 px-6 md:px-16 pb-12 pt-4 flex justify-center w-full">
      {/* max-w-6xl expands the container completely to match the fullscreen panels */}
      <motion.div
        className="max-w-6xl w-full bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-12 shadow-[0_4px_30px_rgba(0,0,0,0.03)] flex flex-col gap-10 mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={footerVariants}
      >
        {/* Top Section: Full Width 3-Column Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-900/5">
          
          {/* Column 1: Brand & Profile Blurb (Spans 2 columns for clear typography) */}
          <div className="md:col-span-2 space-y-3 text-center md:text-left">
            <div className="text-xl font-extrabold text-slate-900 tracking-tight">
              Adithya<span className="text-indigo-600">.A</span>
            </div>
            <p className="text-sm font-medium text-slate-600 max-w-md leading-relaxed mx-auto md:mx-0">
              An aspiring Computer Engineering student specializing in building clean, 
              scalable, and intuitive software applications. Dedicated to problem-solving, 
              continuous industry learning, and mastering modern web workflows.
            </p>
          </div>

          {/* Column 2: Elegant Navigation Matrix */}
          <div className="flex flex-col items-center md:items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
              Navigation
            </span>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-center md:text-left">
              {links.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-xs font-semibold text-slate-600 hover:text-indigo-600 transition duration-200 block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Reach Meta Block */}
          <div className="flex flex-col items-center md:items-end justify-start text-center md:text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
              Quick Connect
            </span>
            <div className="space-y-2">
              <a 
                href="mailto:adithyaadhu2024@gmail.com" 
                className="flex items-center justify-center md:justify-end gap-2 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition duration-200"
              >
                <FaEnvelope className="text-[11px] text-indigo-500" />
                <span className="break-all">adithyaadhu2024@gmail.com</span>
              </a>
              <a 
                href="tel:+917012053559" 
                className="flex items-center justify-center md:justify-end gap-2 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition duration-200"
              >
                <FaPhoneAlt className="text-[11px] text-indigo-500" />
                <span>+91 7012053559</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Section: Copyright & Engineering Metadata */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500 tracking-wide">
          <div className="text-center sm:text-left">
            &copy; {currentYear} Adithya A. 
          </div>
          
          {/* Tech Stack Signature & Scroll to Top button integration */}
          <div className="flex items-center flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
              <span>React</span>
              <span className="w-1 h-1 rounded-full bg-slate-400" />
              <span>Tailwind CSS</span>
              <span className="w-1 h-1 rounded-full bg-slate-400" />
              <span>Framer Motion</span>
            </div>

            <a 
              href="#home"
              className="p-2 bg-white/40 hover:bg-white border border-white/20 hover:border-indigo-500/30 text-slate-600 hover:text-indigo-600 rounded-xl transition duration-300 shadow-sm transform active:scale-90"
              title="Scroll to Top"
            >
              <FaChevronUp className="text-xs" />
            </a>
          </div>
        </div>

      </motion.div>
    </footer>
  );
}

export default Footer;