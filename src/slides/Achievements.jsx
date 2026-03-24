import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Code, Award } from 'lucide-react';

const achievements = [
  {
    id: 1,
    title: "200+ LeetCode Questions",
    description: "Successfully solved 170+ data structures and algorithms questions on LeetCode.",
    icon: <Code className="w-10 h-10 text-[var(--accent)]" />,
    color: "from-yellow-400 to-orange-500"
  },
  {
    id: 2,
    title: "100+ GeeksforGeeks Questions",
    description: "Completed over 100 coding problems on GeeksforGeeks, mastering fundamental programming concepts.",
    icon: <Award className="w-10 h-10 text-[var(--accent)]" />,
    color: "from-green-400 to-emerald-600"
  },
  {
    id: 3,
    title: "State Topper in Diploma in CSE",
    description: "Achieved the highest rank in the state during my Diploma in Computer Science and Engineering.",
    icon: <Trophy className="w-10 h-10 text-[var(--accent)]" />,
    color: "from-blue-400 to-indigo-600"
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="relative py-20 px-6 md:px-16 bg-[var(--background)] overflow-hidden min-h-screen flex items-center">
      
      {/* Background large faded text */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className=" absolute top-10 left-10 pointer-events-none z-0 overflow-hidden "
      >
        <h1 className="text-[50px] md:text-[100px] lg:text-[150px] font-black uppercase tracking-widest bg-gradient-to-r from-[var(--accent)] to-gray-500 bg-clip-text text-transparent whitespace-nowrap blur-[2px]">
          ACHIEVEMENTS
        </h1>
      </motion.div>

      <div className="relative z-10 max-w-7xl w-full mx-auto md:pt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-gray-900 dark:text-white mb-16 text-center">
            My <span className="text-[var(--accent)]">Achievements</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="group relative bg-[var(--card)] rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center overflow-hidden"
              >
                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="mb-6 p-4 rounded-full bg-gray-50 dark:bg-gray-800/50 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-600  mb-4 z-10">
                  {item.title}
                </h3>
                
                <p className="text-gray-600  leading-relaxed z-10">
                  {item.description}
                </p>
                
                {/* Bottom Accent Line */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;
