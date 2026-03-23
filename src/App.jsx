import React from 'react';
import './App.css';
import Navbar from './slides/Navbar';
import Hero from './slides/Hero';
import About from './slides/About';
import Skills from './slides/Skills';
import Projects from './slides/Projects';
import Certifications from './slides/Certifications';
import Contact from './slides/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-sans antialiased selection:bg-[var(--accent)] selection:text-white">
      <Navbar />
      <main className="flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
    </div>
  );
}

export default App;
