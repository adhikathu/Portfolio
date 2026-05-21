import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCodeBranch, FaLayerGroup } from "react-icons/fa";

function Project() {
  // Array format makes it easy to add more projects in the future
  const projectDetails = {
    title: "Online Student Leave Management System",
    role: "Lead Developer",
    category: "Academic Engineering Project",
    techStack: ["Python", "Web Framework", "Database", "Authentication"],
    description: [
      "Designed and developed a digital platform to automate and streamline the end-to-end student leave application and approval workflow.",
      "Implemented a secure user authentication system to manage distinct access levels and permissions for both students and academic administrators.",
      "Engineered real-time application status tracking and centralized database integration, successfully reducing administrative paperwork and tracking overhead.",
      "Enhanced transparency and processing efficiency by transitioning the traditional manual record system into an optimized digital interface."
    ]
  };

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
      id="projects"
      className="min-h-screen bg-slate-300 flex items-center justify-center px-6 md:px-16 py-24 w-full"
    >
      {/* Max-w-6xl maximizes horizontal real estate across the desktop viewport */}
      <div className="max-w-6xl w-full mx-auto flex flex-col justify-center h-full">

        {/* Section Header */}
        <motion.div
          className="text-center md:text-left mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="uppercase tracking-[0.25em] text-slate-500 text-xs font-bold block mb-3">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Featured Projects
          </h2>
          <div className="h-1 w-12 bg-indigo-600 rounded-full mt-4 mx-auto md:mx-0" />
        </motion.div>

        {/* Multi-Column Widescreen Layout Matrix */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >

          {/* Left Side: Identity & Technology Stack (Spans 2 Columns) */}
          <motion.div
            className="lg:col-span-2 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-[0_4px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between transition-all duration-300 hover:shadow-xl relative overflow-hidden group"
            variants={blockVariants}
          >
            {/* Elegant Top Decorative Highlight Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-indigo-600" />

            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-indigo-600 mb-2">
                  <FaCodeBranch className="text-sm" />
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                    {projectDetails.category}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {projectDetails.title}
                </h3>
                <p className="text-sm font-semibold text-slate-500 mt-2">
                  Role: {projectDetails.role}
                </p>
              </div>

              {/* Tech Stack Sub-Grid */}
              <div className="pt-4 border-t border-slate-900/5">
                <div className="flex items-center gap-2 text-slate-400 mb-3">
                  <FaLayerGroup className="text-xs text-slate-500" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Architecture & Stack
                  </h4>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {projectDetails.techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-white/40 border border-white/10 text-slate-800 rounded-xl text-xs font-bold shadow-sm transition duration-200 hover:border-indigo-500/30 hover:bg-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Source Code Trigger Buttons */}
            <div className="mt-8 pt-6 border-t border-slate-900/5 flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition duration-200 transform active:scale-95 group"
              >
                <FaGithub className="text-base" />
                <span>View Source Code</span>
                <span className="transform group-hover:translate-x-1 transition duration-200">&rarr;</span>
              </a>
            </div>
          </motion.div>

          {/* Right Side: Detailed Production Engineering Accomplishments (Spans 3 Columns) */}
          <motion.div
            className="lg:col-span-3 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between transition-all duration-300 hover:shadow-xl group"
            variants={blockVariants}
          >
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-6 pb-2 border-b border-slate-900/5">
                Core System Implementations & Performance
              </h4>
              
              {/* Bulleted Accomplishments List */}
              <ul className="space-y-4 text-slate-700 font-medium text-sm md:text-base leading-relaxed">
                {projectDetails.description.map((bullet, index) => (
                  <li key={index} className="flex items-start gap-3">
                    {/* Stylized geometric indicator node */}
                    <span className="w-2 h-2 rounded-full bg-indigo-600 mt-2 shrink-0 shadow-[0_0_8px_rgba(79,70,229,0.6)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Glowing Interactive Accent Indicator Bar */}
            <div className="h-1 w-0 bg-indigo-600 rounded-full mt-8 group-hover:w-12 transition-all duration-300 ease-out" />
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}

export default Project;