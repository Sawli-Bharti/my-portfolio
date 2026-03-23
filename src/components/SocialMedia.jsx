import React from 'react'
import { Linkedin, Github } from 'lucide-react';
import { LeetCodeIcon } from "../assets/LeetCodeIcon.jsx";

function SocialMedia() {
  return (
    <>
    <a href="https://github.com/Sawli-Bharti" className="p-3 bg-[var(--card)] rounded-full hover:text-[var(--accent)] hover:-translate-y-1 transition-all shadow-md">
          <Github className="w-6 h-6" />
        </a>
        <a href="https://www.linkedin.com/in/sawli-bharti/" className="p-3 bg-[var(--card)] rounded-full hover:text-[var(--accent)] hover:-translate-y-1 transition-all shadow-md">
          <Linkedin className="w-6 h-6" />
        </a>
        <a href="https://leetcode.com/u/sawlibharti/" className="p-3 bg-[var(--card)] rounded-full hover:text-[var(--accent)] hover:-translate-y-1 transition-all shadow-md">
          <LeetCodeIcon />
        </a>
    </>
  )
}

export default SocialMedia