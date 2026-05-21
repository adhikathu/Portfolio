import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaBookOpen, FaAward, FaCalendarAlt } from "react-icons/fa";

function Education() {
  // Master layout parent orchestrator for cascading element pop-ups
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  // Elastic spring pop-up variants for structural plates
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

  const courses = [
    "Data Structures",
    "Object-Oriented OOP",
    "Database Systems",
    "Software Engineering",
    "Operating Systems",
    "Computer Networks"
  ];

  return (
    <section
      id="education"
      className="min-h-screen bg-slate-300 flex items-center justify-center px-6 md:px-16 py-24 w-full"
    >
      {/* max-w-6xl expands horizontal horizon layout across wide screens */}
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
            Qualifications
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Education Journey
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

          {/* Left Column Block: Primary Academic Timeline (Spans 3 display columns) */}
          <motion.div
            className="lg:col-span-3 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.02)] relative overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl group"
            variants={blockVariants}
          >
            {/* Elegant Top Decorative Highlight Strip */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-indigo-600" />

            <div>
              {/* Header block with interactive status pillboard */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2.5 text-indigo-600 mb-2">
                    <FaGraduationCap className="text-xl" />
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">Engineering Track</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 leading-tight">
                    Diploma in Computer Engineering
                  </h3>
                </div>

                <div className="self-start sm:self-auto">
                  <span className="inline-flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-900 px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide uppercase shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 animate-pulse" />
                    Currently Pursuing
                  </span>
                </div>
              </div>

              {/* Institution Title Subtitle */}
              <p className="text-base md:text-lg text-slate-700 font-semibold mb-6">
                Govt. Women's Polytechnic College, Thiruvananthapuram
              </p>

              {/* Brief Curriculum Summary */}
              <p className="text-sm md:text-base text-slate-600 font-medium leading-relaxed">
                Immersed in deep theoretical foundations and structured software labs. Developing system logics, architectural layouts, and code deployment patterns optimized to address complex production demands.
              </p>
            </div>

            {/* Time Marker Footer block */}
            <div className="mt-8 pt-6 border-t border-slate-900/5 flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-wider">
              <FaCalendarAlt className="text-indigo-500 text-sm" />
              <span>Academic Timeline: 2024 — Present</span>
            </div>
          </motion.div>

          {/* Right Column Block: Coursework Matrix (Spans 2 display columns) */}
          <motion.div
            className="lg:col-span-2 bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between transition-all duration-300 hover:shadow-xl group"
            variants={blockVariants}
          >
            <div>
              <div className="flex items-center gap-2.5 text-slate-400 mb-4 pb-2 border-b border-slate-900/5">
                <FaBookOpen className="text-base text-indigo-600" />
                <h3 className="text-xs font-bold uppercase tracking-wider">
                  Core Specialization
                </h3>
              </div>
              
              <p className="text-xs font-medium text-slate-500 leading-relaxed mb-6">
                Key subjects and theoretical architectures mastered throughout the academic modules:
              </p>

              {/* Interactive Module Grid Map */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {courses.map((course, index) => (
                  <div
                    key={index}
                    className="p-3 bg-white/30 border border-white/10 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-2 transition duration-200 hover:bg-white hover:text-indigo-600 hover:border-indigo-500/30 shadow-sm"
                  >
                    <FaAward className="text-indigo-500/60 shrink-0" />
                    {course}
                  </div>
                ))}
              </div>
            </div>

            {/* Micro Expanding Highlight Accent */}
            <div className="h-1 w-0 bg-indigo-600 rounded-full mt-8 group-hover:w-10 transition-all duration-300 ease-out" />
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}

export default Education;