import React from 'react';
import { motion } from 'framer-motion';

function SkillCard({ skill, index }) {
  return (
    <div key={index} className="flex items-center gap-5 w-full p-5 bg-[var(--card)] rounded-2xl shadow-sm  hover:shadow-md transition-shadow">
      {/* Icon Container (Left) */}
      <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)] drop-shadow-sm">
        {skill.icon}
      </div>

      {/* Details & Progress Bar (Right) */}
      <div className="flex-grow">
        <div className="flex justify-between items-end mb-2">
          <span className="text-base font-bold  dark:text-gray-400"
          >{skill.name}</span>
          {/* <span className="text-sm font-bold text-[var(--accent)]">{skill.percentage}%</span> */}
        </div>
        {/* <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
          <motion.div
            className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] h-2.5 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.percentage}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
          ></motion.div>
        </div> */}
      </div>
    </div>
  );
}

export default SkillCard;