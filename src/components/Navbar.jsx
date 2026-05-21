import React, { useState, useEffect } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  // Elegant Scrollspy Feature: Highlights the navbar link automatically based on where you scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // Offset for accuracy

      // Fallback for top of page
      if (window.scrollY < 100) {
        setActiveSection("#");
        return;
      }

      navLinks.forEach((link) => {
        if (link.href === "#") return;
        const el = document.querySelector(link.href);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/40 backdrop-blur-xl border-b border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.03)] z-50 transition-all duration-500 ease-in-out">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo with a fresh hover lift */}
        <div className="text-xl font-extrabold text-slate-900 tracking-tight cursor-pointer hover:scale-105 transition-transform duration-300">
          Adithya<span className="text-indigo-600 drop-shadow-[0_2px_8px_rgba(79,70,229,0.3)]">.A</span>
        </div>

        {/* Desktop Links with smooth pill background wrappers */}
        <ul className="hidden md:flex items-center gap-2 bg-slate-900/5 p-1.5 rounded-full border border-white/40">
          {navLinks.map((link, index) => {
            const isActive = activeSection === link.href || (link.href === "#" && activeSection === "");
            return (
              <li key={index} className="relative">
                <a
                  href={link.href}
                  onClick={() => setActiveSection(link.href)}
                  className={`relative z-10 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 block ${
                    isActive ? "text-indigo-600 scale-105" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {link.label}
                  {/* Subtle pop-up anchor dot for active state */}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-indigo-600 rounded-full animate-ping" />
                  )}
                </a>
                
                {/* Pop out hover overlay glass effect */}
                <span className="absolute inset-0 bg-white/60 opacity-0 hover:opacity-100 rounded-full transition-opacity duration-300 -z-0 pointer-events-none shadow-sm" />
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA Button with satisfying 'Click Pop' compression effect */}
        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold text-xs tracking-wide uppercase transition-all duration-300 transform active:scale-95 shadow-[0_4px_14px_rgba(79,70,229,0.4)] hover:shadow-[0_6px_20px_rgba(79,70,229,0.6)]"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-600 hover:text-slate-900 focus:outline-none transition-transform active:scale-90"
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6 transform transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer Dropdown - Fully updated to premium glassmorphism */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-white/80 backdrop-blur-2xl border-b border-white/20 transition-all duration-300 ease-out ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <ul className="px-6 py-6 flex flex-col gap-3">
          {navLinks.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                onClick={() => {
                  setIsOpen(false);
                  setActiveSection(link.href);
                }}
                className={`block px-4 py-2.5 rounded-xl text-base font-semibold transition-all duration-200 ${
                  activeSection === link.href
                    ? "bg-indigo-50/50 text-indigo-600 shadow-sm border border-indigo-100/50"
                    : "text-slate-700 hover:bg-slate-50/50"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block text-center bg-indigo-600 text-white py-3 rounded-xl font-semibold text-sm transition-all duration-200 transform active:scale-[0.98] shadow-md"
            >
              Let's Talk
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;