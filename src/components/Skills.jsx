import React from "react";
import { motion } from "framer-motion";
import { 
  FaPython, 
  FaJava, 
  FaCode, 
  FaHtml5, 
  FaCss3Alt, 
  FaGitAlt, 
  FaGithub, 
  FaTerminal 
} from "react-icons/fa";
import { SiPostman } from "react-icons/si";

function Skills() {
  // Enhanced skill dataset with industry icons to fill out the fullscreen layout
  const skillCategories = [
    {
      title: "Programming Languages",
      description: "Core languages for logic, algorithms, and backend systems.",
      skills: [
        { name: "Python", icon: <FaPython className="text-emerald-600" /> },
        { name: "Java", icon: <FaJava className="text-red-500" /> },
        { name: "C", icon: <FaCode className="text-blue-500" /> },
      ],
    },
    {
      title: "Web Technologies",
      description: "Foundational tools for crafting modern web interfaces.",
      skills: [
        { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
        { name: "CSS3", icon: <FaCss3Alt className="text-sky-500" /> },
      ],
    },
    {
      title: "Tools & Environments",
      description: "Systems and workflows for engineering management.",
      skills: [
        { name: "Git", icon: <FaGitAlt className="text-orange-600" /> },
        { name: "GitHub", icon: <FaGithub className="text-slate-800" /> },
        { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
        { name: "VS Code", icon: <FaTerminal className="text-blue-400" /> },
      ],
    },
  ];

  // Grid container orchestration (triggers children sequentially)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  // Elastic spring pop-up animation for individual category grids
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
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
      id="skills"
      className="min-h-screen bg-slate-300 flex items-center justify-center px-6 md:px-16 py-24 w-full"
    >
      {/* Max-w-6xl stretches the viewport layout across the screen horizontally */}
      <div className="max-w-6xl w-full mx-auto flex flex-col justify-center h-full">
        
        {/* Section Header with crisp top metadata */}
        <motion.div
          className="text-center md:text-left mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <span className="uppercase tracking-[0.25em] text-slate-500 text-xs font-bold block mb-3">
            Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Technical Skills
          </h2>
          <div className="h-1 w-12 bg-indigo-600 rounded-full mt-4 mx-auto md:mx-0" />
        </motion.div>

        {/* Master Stagger Grid Layout */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              className="bg-white/40 backdrop-blur-xl border border-white/20 rounded-2xl p-6 md:p-8 shadow-[0_4px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
              variants={cardVariants}
            >
              <div>
                {/* Category Header metadata */}
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {category.title}
                </h3>
                
                {/* Short descriptive blurb under category heading */}
                <p className="text-xs font-medium text-slate-500 leading-relaxed mb-6">
                  {category.description}
                </p>

                {/* Inline Tag Canvas */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-white/40 border border-white/10 text-slate-800 rounded-xl text-sm font-semibold transition-all duration-300 hover:border-indigo-500/50 hover:bg-white hover:text-indigo-600 hover:scale-105 transform shadow-sm"
                    >
                      {skill.icon}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative accent footer bar inside the card that lights up on hover */}
              <div className="h-1 w-0 bg-indigo-600 rounded-full mt-8 group-hover:w-8 transition-all duration-300 ease-out" />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;