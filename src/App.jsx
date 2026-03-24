import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import Navbar from './slides/Navbar';
import Hero from './slides/Hero';
import About from './slides/About';
import Skills from './slides/Skills';
import Projects from './slides/Projects';
import Certifications from './slides/Certifications';
import Achievements from './slides/Achievements';
import Contact from './slides/Contact';
import Loader from './components/Loader';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time (e.g., waiting for assets or just a sleek entrance)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 2 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-sans antialiased selection:bg-[var(--accent)] selection:text-white">
      <AnimatePresence>
        {isLoading && <Loader />}
      </AnimatePresence>

      <div className={isLoading ? "h-screen overflow-hidden" : ""}>
        <Navbar />
        <main className="flex flex-col">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Achievements />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;
