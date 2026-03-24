import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const education = [
    {
      degree: "B.Tech in Computer Science and Engineering",
      university: "Lovely Professional University Punjab",
      duration: "2024 - 2027",
      score: "Current CGPA: 8.49"
    },
    {
      degree: "Diploma in CSE",
      university: "New Government Polytechnic Patna13",
      duration: "2021 - 2024",
      score: "CGPA: 9.17"
    }
  ];

  return (
    <section id="about" className="relative py-24 px-6 md:px-24 bg-[var(--background)] overflow-hidden min-h-screen flex items-center">
      
      {/* Gradient Faded Background Text */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className=" absolute top-10 left-10 pointer-events-none z-0 overflow-hidden "
      >
        <h1 className="text-[50px] md:text-[100px] lg:text-[150px] font-black uppercase tracking-widest bg-gradient-to-r from-[var(--accent)] to-gray-500 bg-clip-text text-transparent whitespace-nowrap blur-[2px]">
          ABOUT
        </h1>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Quote and Paragraph */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="border-l-[6px] border-[var(--accent)] pl-6 py-2">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold italic leading-tight  dark:text-gray-400">
              "Turning <span className="text-[var(--accent)]">Ideas</span> <br /> into Digital Reality."
            </h2>
          </div>
          
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
            I am a Full-Stack Developer deeply passionate about crafting elegant, user-centric software. 
            Whether I'm setting up secure databases or styling a seamless interactive frontend, I thrive on 
            bridge the gap between complex engineering and beautiful design.
          </p>
        </motion.div>

        {/* Right Column: Education Details */}
        <div className="flex flex-col gap-6 w-full">
          <h3 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-2 border-b-2 border-[var(--accent)] pb-2 inline-block self-start">
            Education
          </h3>
          {education.map((edu, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + (index * 0.2) }}
              className="p-6 bg-[var(--card)] rounded-2xl shadow-lg hover:shadow-xl transition-shadow dark:border-gray-800 relative group"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[var(--accent)] to-[var(--accent2)] rounded-l-2xl opacity-80 group-hover:opacity-100 transition-opacity"></div>
              <div className="pl-4">
                <h4 className="text-xl md:text-2xl font-bold text-[var(--text)]">{edu.degree}</h4>
                <h5 className="text-gray-500 font-bold">{edu.university}</h5>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-3 text-gray-600 dark:text-gray-400 gap-2">
                  
                  <span className="font-medium bg-[var(--card)] px-3 py-1 rounded-full text-sm w-fit inline-block">
                    {edu.duration}
                  </span>
                  <span className="font-semibold text-[var(--accent)]">
                    {edu.score}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default About;