import React from 'react';
import { motion } from 'framer-motion';

function AboutCard({ title, description, delay = 0 }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: delay }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="p-8 bg-[var(--card)] rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 hover:border-[var(--accent)]/50 transition-all hover:shadow-[var(--accent)]/20 flex flex-col justify-center h-full"
    >
      <h3 className="text-2xl font-bold mb-3 text-[var(--accent)]">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}

export default AboutCard;