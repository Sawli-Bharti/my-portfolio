import React from 'react';
import { motion } from 'framer-motion';
import AboutCard from '../components/AboutCard';

const About = () => {
  const cards = [
    {
      title: "Frontend",
      description: "Building responsive, accessible, and visually appealing interfaces using React, Tailwind CSS, and modern animations."
    },
    {
      title: "Backend",
      description: "Designing robust, scalable APIs and server logic using architectures like Spring Boot and Node.js."
    },
    {
      title: "Strength",
      description: "A passionate problem-solver with a strong focus on clean code, system architecture, and optimization."
    },
    {
      title: "Mindset",
      description: "Continuous learner dedicated to mastering new tech, pushing boundaries, and building impactful products."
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

        {/* Right Column: 4 About Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <AboutCard 
              key={index}
              title={card.title}
              description={card.description}
              delay={0.1 + (index * 0.15)}
            />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default About;