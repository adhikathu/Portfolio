import React from "react";
import { motion } from "framer-motion";
//import profile from "../../public/images/.jpeg";
function Home() {
 

  const containerVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 16,
        duration: 0.7,
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen bg-slate-300 flex items-center justify-center px-6 md:px-16 py-24 w-full"
    >
      <motion.div
        className="flex flex-col-reverse md:flex-row items-center gap-12 bg-white/40 backdrop-blur-xl border border-white/20 p-10 md:p-14 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.03)] max-w-6xl w-full mx-auto"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Left Side */}
        <div className="text-center md:text-left flex-1 space-y-4">
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold text-slate-900"
            variants={itemVariants}
          >
            Adithya A
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl font-bold text-indigo-600"
            variants={itemVariants}
          >
            Computer Engineering Student — Aspiring Software Developer
          </motion.p>

          <motion.p
            className="text-slate-600 text-base md:text-lg max-w-xl font-medium"
            variants={itemVariants}
          >
            Passionate about creating robust digital solutions, mastering modern technologies, and building scalable, user-centric software applications.
          </motion.p>

          <motion.div
            className="mt-8 flex gap-4"
            variants={itemVariants}
          >
            <a className="bg-slate-900 text-white px-6 py-3 rounded-xl">
              View Projects
            </a>
            <a className="bg-white/30 px-6 py-3 rounded-xl">
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Right Side Image */}
        <motion.div
          className="flex justify-center"
          variants={{
            hidden: { opacity: 0, scale: 0.8 },
            visible: {
              opacity: 1,
              scale: 1,
              transition: { type: "spring", stiffness: 80, damping: 15 },
            },
          }}
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl group">
            <img
              src="/images/Pasted image.png"
              alt="Adithya A Portfolio Profile Image"
              className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Home;