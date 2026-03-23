import React from 'react'
import { motion } from 'framer-motion';
import { Calendar, Award, ShieldCheck } from 'lucide-react';

function CertificateCard({ cert, index, onView }) {
  const commonFaceStyle = {
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    position: 'absolute',
    inset: 0,
    borderRadius: '1rem',
  };

  return (
    <div className="group relative w-full perspective-1000 h-[480px]">
      <motion.div
        className="relative w-full h-full"
        whileHover={{ rotateY: 180 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* FRONT FACE */}
        <div
          style={{ ...commonFaceStyle }}
          className="flex flex-col bg-[var(--card)] rounded-2xl shadow-lg  overflow-hidden"
        >
          {/* Top image section with padding to imitate internal card */}
          <div className="h-[55%] w-full p-2 pb-0">
            <div className="w-full h-full rounded-xl overflow-hidden relative dark:border-gray-800/50">
              <img src={cert.img} alt={cert.title} className="w-full h-full object-contain bg-white dark:bg-white/5 rounded-xl opacity-80 hover:opacity-100 transition-opacity duration-300" />
              {cert.platform && (
                <div className="absolute top-3 left-3 bg-[var(--accent2)]  text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md z-10 tracking-wide">
                  {cert.platform}
                </div>
              )}
            </div>
          </div>

          {/* Bottom text section */}
          <div className="flex flex-col flex-1 p-5 pt-4">
            <h3 className="text-xl font-bold text-[var(--text)] dark:text-white line-clamp-2 leading-snug">{cert.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 line-clamp-3 leading-relaxed">
              {cert.description || 'Advanced course covering core fundamentals, RESTful API development, server-side concepts, and practical implementations.'}
            </p>
            <div className="mt-auto flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 font-medium pt-2">
              <span>{cert.issuer}</span>
              <span>{cert.date || cert.year}</span>
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          style={{ ...commonFaceStyle, transform: 'rotateY(180deg)' }}
          className="p-6 bg-[var(--card)] rounded-2xl shadow-lg flex flex-col text-[var(--text)] dark:text-white"
        >
          <h3 className="text-2xl font-bold mb-6 leading-tight">{cert.title}</h3>

          <div className="flex items-start gap-4 mb-5">
            <ShieldCheck className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <div className="text-sm text-gray-500 dark:text-gray-400 mb-0.5">Issued by:</div>
              <div className="font-semibold text-[var(--text)]">{cert.issuer}</div>
            </div>
          </div>

          <div className="flex items-start gap-4 mb-5">
            <Calendar className="w-5 h-5 text-gray-500 dark:text-gray-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <div className="font-semibold text-[var(--text)]">{cert.date || cert.year}</div>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 mb-6">
            <div className="flex items-center gap-4 w-full">
              <Award className="w-5 h-5 text-[var(--accent)] flex-shrink-0" />
              <div className="text-sm text-[var(--text)]">Skills:</div>
            </div>
            <div className="flex flex-wrap gap-2 pl-9">
              {(cert.skills || ['Cloud Architecture', 'AWS', 'Virtualization']).map((skill, i) => (
                <span key={i} className="text-[11px] font-bold text-[var(--text)]  px-2.5 py-1 rounded-md tracking-wider shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <button 
            onClick={onView}
            className="mt-auto w-full bg-[var(--accent)] hover:bg-[var(--accent)] text-white dark:bg-[var(--accent)] dark:hover:bg-opacity-80 transition-opacity py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm text-sm cursor-pointer"
          >
            View Certificate
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default CertificateCard
