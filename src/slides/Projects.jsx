import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

import ProjectCard from '../components/ProjectCard';
import travel from '../assets/travel.png';
import couponco from '../assets/couponco.png';


const projects = [
  {
    title: 'CouponCo',
    problem: 'Creating low-latency, secure P2P connections over typical networks.',
    description: 'A full-stack organizing platform designed to streamline the process of saving, managing, and retrieving discount coupons for everyday users.',
    tags: ['REACT.JS', 'EXPRESS', 'NODE.JS', 'MONGODB'],
    githubUrl: 'https://github.com/Sawli-Bharti/coupon-organizer',
    demoUrl: '#',
    img: couponco
  },
  {
    title: 'SplitMate',
    problem: 'Simplifying group expense tracking, complex balance settlements, and debt management in real time.',
    description: 'An intelligent expense-sharing platform supporting multiple split strategies, normalized debt tracking, and real-time group communication via WebSockets.',
    tags: ['REACT.JS', 'SPRING BOOT', 'MYSQL', 'WEBSOCKET'],
    githubUrl: 'https://github.com/Sawli-Bharti/SplitMate',
    demoUrl: 'https://split-mate-tan.vercel.app/'
 },
  {
    title: 'ShortLinkX',
    problem: 'Managing long URLs, generating custom aliases, and tracking click analytics reliably at scale.',
    description: 'An intelligent URL management platform supporting custom alias creation, link expiration, and tracked redirect workflows.',
    tags: ['SPRING BOOT', 'MYSQL', 'JWT AUTHENTICATION', 'SWAGGER/OPENAPI'],
    githubUrl: 'https://github.com/Sawli-Bharti/ShortLinkX',
    demoUrl: '#'
  },
  {
    title: 'Rento',
    problem: 'Detecting zero-day vulnerabilities in source code before deployment.',
    description: 'A full-stack rental management platform enabling secure property search, booking requests, and role-based dashboards with integrated payment processing.',
    tags: ['REACT.JS', 'SPRING BOOT', 'MYSQL', 'RAZORPAY API'],
    githubUrl: 'https://github.com/Sawli-Bharti/Rento',
    demoUrl: '#',
    img: couponco
  },
];

const Projects = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      className="relative py-24 px-6 md:px-24 bg-[var(--background)] min-h-screen"
    >
      {/* Background large faded text - wrapped to prevent horizontal overflow without breaking sticky */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.05 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute top-10 left-10"
        >
          <h1 className="text-[50px] md:text-[100px] lg:text-[150px] font-black uppercase tracking-widest bg-gradient-to-r from-[var(--accent)] to-gray-500 bg-clip-text text-transparent whitespace-nowrap blur-[2px]">
            PROJECTS
          </h1>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col pt-4 md:pt-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 z-10 relative"
        >
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold uppercase tracking-tight text-gray-900 dark:text-gray-300 leading-[1.1] mb-6">
            Turning Ideas Into <br className="hidden md:block" />
            <span className="text-gray-400 dark:text-gray-500">
              Production-Ready Software.
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 font-medium max-w-2xl leading-relaxed">
            A curated selection of my technical work, focusing on solving complex problems with scalable engineering solutions.
          </p>
        </motion.div>

        {/* Sticky Stacking Cards */}
        <div
          ref={containerRef}
          className="flex flex-col items-center w-full mx-auto relative pb-[20vh]"
        >
          {projects.map((project, index) => {
            return (
              <motion.div
                key={index}
                style={{
                  top: `calc(15vh + ${index * 40}px)`,
                  zIndex: index + 1,
                }}
                className="w-full max-w-5xl sticky flex justify-center mb-[40vh]"
              >
                <div className="w-full transition-all duration-300">
                  <ProjectCard project={project} index={index} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;