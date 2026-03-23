import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, X } from 'lucide-react';
import CertificateCard from '../components/CertificateCard';
import photo from '../assets/photo.jpg';
import w3Grades from '../assets/w3Grades.png';
import nptel from '../assets/nptel.png';
import infosys from '../assets/infosys.png';

const certifications = [
  { 
    title: "Android Development with Java", 
    issuer: "W3Grads (The Angaar Batch)", 
    year: "2025", 
    img: w3Grades, 
    platform: "W3Grads", 
    date: "July 2025",
    skills: ["Android", "Java", "App Development"]
  },
  { 
    title: "ChatGPT-4 Prompt Engineering", 
    issuer: "Infosys Springboard", 
    year: "2025", 
    img: infosys, 
    platform: "Infosys", 
    date: "August 2025",
    skills: ["Prompt Engineering", "ChatGPT", "Generative AI", "LLM"]
  },
  { 
    title: "Advanced Computer Networks", 
    issuer: "NPTEL / IIT Madras", 
    year: "2025", 
    img: nptel, 
    platform: "NPTEL", 
    date: "2025",
    skills: ["Networking", "Elite + Silver Certification"]
  },
];

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <>
      <section id="certifications" className="relative py-20 px-6 md:px-16 bg-[var(--background)] overflow-hidden min-h-screen flex items-center">
        
        {/* Background large faded text */}
         <motion.div 
                 initial={{ opacity: 0 }}
                 whileInView={{ opacity: 0.05 }}
                 viewport={{ once: true }}
                 transition={{ duration: 1.5 }}
                 className=" absolute top-10 left-10 pointer-events-none z-0 overflow-hidden "
               >
                 <h1 className="text-[50px] md:text-[100px] lg:text-[150px] font-black uppercase tracking-widest bg-gradient-to-r from-[var(--accent)] to-gray-500 bg-clip-text text-transparent whitespace-nowrap blur-[2px]">
                   CERTIFICATES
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
              My <span className="text-[var(--accent)]">Certifications</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {certifications.map((cert, index) => (
                <div key={index} className="flex flex-col items-center">
                  <CertificateCard cert={cert} index={index} onView={() => setSelectedCert(cert)} />
                  <span className="text-xs text-gray-500 dark:text-gray-500 mt-4 opacity-70">Hover to view details</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Fullscreen Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-5xl w-full bg-white dark:bg-[var(--card)] rounded-2xl shadow-2xl p-2"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
              <img 
                src={selectedCert.img} 
                alt={selectedCert.title} 
                className="w-full max-h-[85vh] object-contain rounded-xl" 
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Certifications;