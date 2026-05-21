import React from "react";
import { motion } from "framer-motion";

function About() {
  // Master parent layout orchestrator for synchronized cascading entry
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Spring pop-up for structural glass plates
  const blockVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 14,
        duration: 0.6,
      },
    },
  };

  return (
    <section
      id="about"
      className="min-h-screen bg-slate-300 flex items-center justify-center px-6 md:px-16 py-24 w-full"
    >
      {/* Max-w-6xl maximizes horizontal real estate across the desktop viewport */}
      <div className="max-w-6xl w-full mx-auto flex flex-col justify-center h-full">
        
        {/* Section Header with top metadata metadata */}
        <motion.div
          className="text-center md:text-left mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="uppercase tracking-[0.25em] text-slate-500 text-xs font-bold block mb-3">
            Biography
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            About Me
          </h2>
          <div className="h-1 w-12 bg-indigo-600 rounded-full mt-4 mx-auto md:mx-0" />
        </motion.div>

        {/* Multi-Column Layout Grid */}
        <motion.div 
          className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          
          {/* Main Professional Bio Card (Spans 3 columns on large displays) */}
          <motion.div
            className="lg:col-span-3 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between transition-all duration-300 hover:shadow-xl"
            variants={blockVariants}
          >
            <div>
              <p className="text-xl md:text-2xl text-slate-700 font-medium leading-relaxed mb-6">
                I am <span className="text-slate-900 font-extrabold">Adithya A</span>, 
                currently pursuing a <span className="text-indigo-600 font-bold underline decoration-indigo-500/30 underline-offset-4">Diploma in Computer Engineering</span>.
              </p>

              <p className="text-base text-slate-600 font-medium leading-relaxed mb-6">
                My academic journey has driven my passion for core computing concepts, software architecture, and modern development workflows. I thrive at the intersection of logic and creativity—focusing on building clean, efficient, and scalable digital solutions to complex structural problems.
              </p>

              <p className="text-base text-slate-600 font-medium leading-relaxed">
                Beyond writing code, I am dedicated to continuous self-improvement, keeping absolute pace with emerging technologies, and refining my engineering skillset through structured build cycles.
              </p>
            </div>

            {/* Quick Stat Pillboard */}
            <div className="grid grid-cols-2 gap-4 mt-10 pt-8 border-t border-slate-900/5 text-center sm:text-left">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Focus</h4>
                <p className="text-base font-semibold text-slate-800">Software Development</p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Domain</h4>
                <p className="text-base font-semibold text-slate-800">Computer Engineering</p>
              </div>
            </div>
          </motion.div>

          {/* Secondary Quick Profile Details Panel (Spans 2 columns on large displays) */}
          <motion.div
            className="lg:col-span-2 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between transition-all duration-300 hover:shadow-xl group"
            variants={blockVariants}
          >
            <div>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 pb-2 border-b border-slate-900/5">
                Overview Matrix
              </h3>
              
              {/* Profile Table List */}
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2.5 border-b border-slate-900/5 hover:bg-white/10 px-2 rounded-lg transition">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Location</span>
                  <span className="text-sm font-semibold text-slate-800">Kerala, India</span>
                </div>
                <div className="flex justify-between items-center py-2.5 border-b border-slate-900/5 hover:bg-white/10 px-2 rounded-lg transition">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Specialty</span>
                  <span className="text-sm font-semibold text-slate-800">Backend & Logics</span>
                </div>
                <div className="flex justify-between items-center py-2.5 border-b border-slate-900/5 hover:bg-white/10 px-2 rounded-lg transition">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Framework Focus</span>
                  <span className="text-sm font-semibold text-slate-800">Modern Web</span>
                </div>
                <div className="flex justify-between items-center py-2.5 border-b border-slate-900/5 hover:bg-white/10 px-2 rounded-lg transition">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Status</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide uppercase text-indigo-700 bg-indigo-500/10 px-2.5 py-1 rounded-md border border-indigo-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
                    Open To Work
                  </span>
                </div>
              </div>
            </div>

            {/* Glowing Accent Footer Bar */}
            <div className="h-1 w-0 bg-indigo-600 rounded-full mt-8 group-hover:w-10 transition-all duration-300 ease-out" />
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}

export default About;