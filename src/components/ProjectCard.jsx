import React from 'react'
import { motion } from 'framer-motion';
import { ExternalLink, Github, Target } from 'lucide-react';

function ProjectCard({ project, index }) {
  return (
    <motion.div
      style={{
        backgroundColor: "var(--card)",
        border: "1px solid var(--border)"
      }}
      className="p-6 md:p-10 rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] flex flex-col md:flex-row gap-8 md:gap-14 items-stretch transition-all"
    >
      {/* Left Content */}
      <div className="flex-1 flex flex-col justify-center">
        
        {/* Title */}
        <h3 
          style={{ color: "var(--text)" }}
          className="text-3xl md:text-5xl font-black tracking-tight mb-6"
        >
          {project.title}
        </h3>

        {/* Problem Box */}
        <div 
          style={{
            backgroundColor: "var(--accent)",
            border: "1px solid var(--border)"
          }}
          className="p-6 rounded-3xl mb-6 flex gap-4 items-start shadow-sm"
        >
          <Target 
            className="w-6 h-6 mt-1 flex-shrink-0"
            style={{ color: "var(--muted)" }}
          />
          <div >
            <span 
              style={{ color: "var(--text)" }}
              className="text-xs font-black tracking-widest uppercase block mb-1"
            >
              Problem:
            </span>
            <p 
              style={{ color: "var(--muted)" }}
              className="font-medium text-sm md:text-base"
            >
              {project.problem}
            </p>
          </div>
        </div>

        {/* Description */}
        <p 
          style={{ color: "var(--muted)" }}
          className="text-lg md:text-xl leading-relaxed mb-8"
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map(tag => (
            <span 
              key={tag}
              style={{
                backgroundColor: "var(--bg)",
                border: "1px solid var(--border)",
                color: "var(--muted)",
                
              }}
              className="px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Right Content */}
      <div className="relative md:w-2/5 aspect-[4/3] md:aspect-auto overflow-hidden rounded-[2rem] group flex-shrink-0 bg-black">
        
        {/* Image */}
        <img 
          src={project.img} 
          alt={project.title} 
          className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-all duration-500 blur-[2px] group-hover:blur-0" 
        />
        
        {/* Buttons */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10 p-6">
          
          <a 
            href={project.githubUrl || '#'}
            className="w-full max-w-[200px] flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-black px-6 py-4 rounded-2xl font-black text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-xl"
          >
            <Github className="w-5 h-5" strokeWidth={2} />
            Repository
          </a>

          <a 
            href={project.demoUrl || '#'}
            className="w-full max-w-[200px] flex items-center justify-center gap-3 bg-black hover:bg-gray-900 text-white px-6 py-4 rounded-2xl font-black text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-xl"
          >
            <ExternalLink className="w-5 h-5" strokeWidth={2} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default ProjectCard;