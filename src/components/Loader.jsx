import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  const [progress, setProgress] = useState(0);
  const name = "Sawli Bharti";

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const interval = 20; // Update every 20ms
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min(Math.floor((currentStep / steps) * 100), 100);
      setProgress(currentProgress);

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Typewriter effect container and item variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.2 } }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)]"
    >
      <div className="flex flex-col items-center w-full max-w-sm px-6">
        
        {/* Top small text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-[10px] md:text-xs tracking-[0.4em] text-gray-400 dark:text-gray-500 mb-6 uppercase"
        >
          Portfolio
        </motion.div>

        {/* Typewriter Name */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="text-4xl md:text-5xl font-black text-[var(--text)] mb-8 tracking-tight flex"
        >
          {name.split("").map((char, index) => (
            <motion.span key={index} variants={letterVariants}>
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.div>

        {/* Thin Progress Bar */}
        <div className="w-full h-[2px] bg-gray-200 dark:bg-zinc-800 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-black dark:bg-white"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>

        {/* Percentage Counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mt-6 text-[10px] md:text-xs tracking-widest text-gray-400 dark:text-gray-500 font-medium"
        >
          {progress}%
        </motion.div>

      </div>
    </motion.div>
  );
};

export default Loader;
