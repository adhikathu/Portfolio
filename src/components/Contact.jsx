import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaTerminal, FaPaperPlane, FaCheckCircle } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isDispatched, setIsDispatched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDispatch = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    // Mimic an asynchronous network handshake execution
    setTimeout(() => {
      setIsSubmitting(false);
      setIsDispatched(true);
    }, 1100);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const blockVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 90, damping: 15 }
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-slate-300 flex items-center justify-center px-6 md:px-16 py-24 w-full"
    >
      <div className="max-w-6xl w-full mx-auto flex flex-col justify-center h-full">
        
        {/* Section Header */}
        <motion.div
          className="text-center md:text-left mb-14"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="uppercase tracking-[0.25em] text-slate-500 text-xs font-bold block mb-3">
            Handshake Protocol
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Initialize Connection
          </h2>
          <div className="h-1 w-12 bg-indigo-600 rounded-full mt-4 mx-auto md:mx-0" />
        </motion.div>

        {/* Multi-Column Widescreen Layout Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          
          {/* Left Column Block: Node Shortcuts & Meta (Spans 2 Columns) */}
          <div className="lg:col-span-2 flex flex-col justify-between gap-6">
            
            {/* Info Concept Block */}
            <motion.div 
              className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-[0_4px_30px_rgba(0,0,0,0.02)] flex-1 flex flex-col justify-between"
              variants={blockVariants}
            >
              <div>
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 pb-2 border-b border-slate-900/5">
                  System Parameters
                </h3>
                <p className="text-base text-slate-700 font-medium leading-relaxed mb-4">
                  Open for software development collaborations, engineering problem-solving, or infrastructure discussions.
                </p>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">
                  Drop a message to automatically queue an entry into my workspace stream. Let's build something exceptional.
                </p>
              </div>

              {/* Geo-Location Matrix Tag */}
              <div className="mt-8 pt-4 border-t border-slate-900/5 space-y-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <div className="flex justify-between"><span className="text-slate-400">Endpoint:</span> <span className="text-slate-800">Kerala, India</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Timezone:</span> <span className="text-slate-800">IST (UTC +5:30)</span></div>
              </div>
            </motion.div>

            {/* Micro Communications Grid Array */}
            <motion.div 
              className="grid grid-cols-2 gap-4"
              variants={blockVariants}
            >
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-xl py-4 flex items-center justify-center gap-2.5 text-slate-700 font-bold text-xs uppercase tracking-wider hover:border-indigo-500/40 hover:bg-white hover:text-indigo-600 transition-all duration-300 transform active:scale-95 shadow-sm"
              >
                <FaGithub className="text-sm shrink-0" /> GitHub
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-xl py-4 flex items-center justify-center gap-2.5 text-slate-700 font-bold text-xs uppercase tracking-wider hover:border-indigo-500/40 hover:bg-white hover:text-indigo-600 transition-all duration-300 transform active:scale-95 shadow-sm"
              >
                <FaLinkedin className="text-sm shrink-0" /> LinkedIn
              </a>

              <a
                href="mailto:adithyaadhu2024@gmail.com"
                className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-xl py-4 flex items-center justify-center gap-2.5 text-slate-700 font-bold text-xs uppercase tracking-wider hover:border-indigo-500/40 hover:bg-white hover:text-indigo-600 transition-all duration-300 transform active:scale-95 shadow-sm"
              >
                <FaEnvelope className="text-sm shrink-0" /> Email
              </a>

              <a
                href="tel:+917012053559"
                className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-xl py-4 flex items-center justify-center gap-2.5 text-slate-700 font-bold text-xs uppercase tracking-wider hover:border-indigo-500/40 hover:bg-white hover:text-indigo-600 transition-all duration-300 transform active:scale-95 shadow-sm"
              >
                <FaPhone className="text-sm shrink-0" /> Call Node
              </a>
            </motion.div>
          </div>

          {/* Right Column Block: Interactive Payload Console Form (Spans 3 Columns) */}
          <motion.div
            className="lg:col-span-3 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between relative overflow-hidden"
            variants={blockVariants}
          >
            {/* Elegant Top Decorative Highlight Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-indigo-600" />

            <form className="space-y-5" onSubmit={handleDispatch}>
              
              {/* Dynamic Console Header bar */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-900/5 text-slate-400">
                <div className="flex items-center gap-2">
                  <FaTerminal className="text-xs text-indigo-600" />
                  <span className="text-xs font-mono font-bold tracking-wider">payload_compiler.json</span>
                </div>
                <span className="text-[10px] font-mono bg-slate-900/5 px-2 py-0.5 rounded text-slate-500 uppercase font-bold">METHOD: POST</span>
              </div>

              {/* Name & Email Inputs row */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">
                    sender_name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder='"Your Name"'
                    className="w-full bg-white/40 border border-white/10 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 font-mono text-xs focus:outline-none focus:border-indigo-500/40 focus:bg-white transition duration-300 shadow-inner"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">
                    sender_email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder='"you@example.com"'
                    className="w-full bg-white/40 border border-white/10 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 font-mono text-xs focus:outline-none focus:border-indigo-500/40 focus:bg-white transition duration-300 shadow-inner"
                  />
                </div>
              </div>

              {/* Message Input Box Block */}
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">
                  message_content
                </label>
                <textarea
                  rows="5"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder='{\n  "idea": "Let&apos;s build an API layer...",\n  "timeline": "Immediate"\n}'
                  className="w-full bg-white/40 border border-white/10 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 font-mono text-xs resize-none focus:outline-none focus:border-indigo-500/40 focus:bg-white transition duration-300 shadow-inner leading-relaxed"
                ></textarea>
              </div>

              {/* Dynamic Terminal Status Output Panel */}
              <div className="min-h-[44px] bg-slate-900/5 border border-slate-900/5 rounded-xl p-3 font-mono text-[11px] flex items-center justify-between text-slate-500 transition-all">
                <AnimatePresence mode="wait">
                  {isDispatched ? (
                    <motion.div 
                      className="flex items-center gap-2 text-emerald-700 font-bold"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <FaCheckCircle className="text-emerald-600 text-xs shrink-0" />
                      <span>STATUS: 202 ACCEPTED (Stream Engaged)</span>
                    </motion.div>
                  ) : isSubmitting ? (
                    <motion.div 
                      className="flex items-center gap-2 text-indigo-700 font-bold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-ping" />
                      <span>DISPATCHING: Handshake sequence in execution...</span>
                    </motion.div>
                  ) : (
                    <span className="text-slate-400">// Status: Awaiting payload configuration</span>
                  )}
                </AnimatePresence>
              </div>

              {/* Dispatch Action Trigger Button */}
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting || isDispatched}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-400 text-white transition duration-200 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md transform active:scale-95 disabled:pointer-events-none"
                >
                  <FaPaperPlane className="text-[10px]" />
                  <span>{isDispatched ? "Payload Streamed" : isSubmitting ? "Syncing..." : "Dispatch Request"}</span>
                </button>
              </div>

            </form>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}