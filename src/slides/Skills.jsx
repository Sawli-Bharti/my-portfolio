import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SkillCard from '../components/SkillCard';
import { FileJson, Atom, Server, Settings, Palette, Database, TableProperties, GitBranch, Terminal, Coffee } from 'lucide-react';

const skillsData = [
  { name: 'JavaScript', percentage: 90, category: 'Frontend', icon: <FileJson className="w-7 h-7" /> },
  { name: 'React', percentage: 85, category: 'Frontend', icon: <Atom className="w-7 h-7" /> },
  { name: 'Tailwind CSS', percentage: 95, category: 'Frontend', icon: <Palette className="w-7 h-7" /> },
  { name: 'Node.js', percentage: 80, category: 'Backend', icon: <Server className="w-7 h-7" /> },
  { name: 'Spring Boot', percentage: 75, category: 'Backend', icon: <Settings className="w-7 h-7" /> },
  { name: 'Core Java', percentage: 80, category: 'Backend', icon: <Coffee className="w-7 h-7" /> },
  { name: 'MongoDB', percentage: 70, category: 'Database', icon: <Database className="w-7 h-7" /> },
  { name: 'MySQL', percentage: 75, category: 'Database', icon: <TableProperties className="w-7 h-7" /> },
  { name: 'SQL', percentage: 80, category: 'Database', icon: <Database className="w-7 h-7" /> },
  { name: 'Git', percentage: 85, category: 'Tools', icon: <GitBranch className="w-7 h-7" /> },
  { name: 'Postman', percentage: 80, category: 'Tools', icon: <Terminal className="w-7 h-7" /> },
];

const filters = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredSkills = skillsData.filter(skill => 
    activeFilter === 'All' ? true : skill.category === activeFilter
  );

  return (
    <section id="skills" className="relative py-10 px-6 md:px-16 bg-[var(--background)] min-h-screen flex items-center">
      <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.05 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden"
            >
              <h1 className="text-[100px] md:text-[200px] lg:text-[300px] font-black uppercase tracking-widest bg-gradient-to-r from-[var(--accent)] to-gray-500 bg-clip-text text-transparent whitespace-nowrap blur-[2px] leading-none opacity-100 select-none text-center">
                SKILLS
              </h1>
            </motion.div>
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-gray-900 dark:text-white mb-8 text-center">
            My <span className="text-[var(--accent)]">Skills</span>
          </h2>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent)]/30'
                    : 'bg-[var(--card)] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:border-[var(--accent)]/50 hover:text-[var(--accent)]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <AnimatePresence>
              {filteredSkills.map((skill, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  key={skill.name} /* Required for AnimatePresence tracking */
                >
                  <SkillCard skill={skill} index={index} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;