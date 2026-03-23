import React from "react";
import { motion } from "framer-motion";

import profilePhoto from "../assets/profilephoto.png";
import SocialMedia from "../components/SocialMedia";


const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 md:px-24 pt-16 overflow-hidden">
      
      {/* 1. Left Socials (Vertical on Desktop) */}
      <motion.div 
        className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-6 z-10"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <SocialMedia/>
      </motion.div>

      <div className="flex flex-col-reverse lg:flex-row items-center justify-between w-full max-w-6xl mx-auto gap-12 lg:ml-20">
        
        {/* 2. Main Content (Center/Left) */}
        <motion.div 
          className="text-center lg:text-left flex-1"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4">
            Hi, I'm <br className="hidden lg:block"/>
            <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] text-transparent bg-clip-text">
              Sawli Bharti
            </span>
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
            Full Stack Developer specializing in Spring Boot, building scalable and real-world applications.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a href="/Sawli_Bharti_CV.pdf" download="Sawli_Bharti_CV.pdf" className="px-8 py-3 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] text-white font-semibold hover:scale-105 transition-transform shadow-lg hover:shadow-[var(--accent)]/30">
              Download CV
            </a>

            <a href="#contact" className="px-8 py-3 rounded-full border-2 border-gray-300 dark:border-gray-700 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              Contact Me
            </a>
          </div>

          {/* Socials for Mobile */}
          <div className="flex lg:hidden justify-center gap-6 mt-12">
            <SocialMedia/>
          </div>
        </motion.div>

        {/* 3. Image (Right) with floating animation */}
        <motion.div
          className="flex-1 flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative cursor-pointer group z-10"
          >
            {/* Background glow shadow */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] rounded-[30px] blur-2xl opacity-40 dark:opacity-40 animate-pulse transition-all duration-300 group-hover:blur-3xl group-hover:opacity-60"></div>
            
            {/* Premium Image Container Card */}
            <motion.div 
              initial={{ rotate: 6 }}
              animate={{ rotate: 6 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: 0, 
                y: -8 
              }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15 
              }}
              className="relative p-2 md:p-3 bg-[var(--card)] rounded-[30px] flex items-center justify-center w-64 h-[20rem] md:w-80 md:h-[26rem] shadow-2xl hover:shadow-[var(--accent)]/40 dark:border-gray-800 transition-shadow duration-300"
            >
              <img 
                src={profilePhoto}
                alt="Sawli Bharti" 
                className="w-full h-full object-cover rounded-[20px] drop-shadow-md grayscale-[40%] group-hover:grayscale-0 transition-all duration-500"
              />
            </motion.div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;