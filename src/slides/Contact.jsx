import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Instagram, Send } from 'lucide-react';
import SocialMedia from '../components/SocialMedia';

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    
    window.location.href = `mailto:bhartisawli@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-24 px-6 md:px-12 lg:px-24 bg-[#FCFCFD] dark:bg-[var(--background)] min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Content */}
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-[5.5rem] font-black tracking-tighter text-[var(--text)] leading-[1.05] mb-8">
            Let's Build <br/> Something <br/>
            <span className="text-[#A3A6AF] dark:text-gray-500">Meaningful.</span>
          </h2>
          
          <p className="text-lg md:text-xl text-[#5E6271] dark:text-gray-400 mb-12 max-w-md font-medium leading-relaxed">
            Whether it's a collaboration, an internship opportunity, or just a conversation about building better software — my inbox is always open.
          </p>

          <div className="inline-flex items-center gap-5 px-6 py-4 bg-[var(--bg)]  rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none   mb-14">
            <div className="  p-3 rounded-xl">
              <Mail className="w-6 h-6 text-[var(--text)]" strokeWidth={2} />
            </div>
            <span className="text-lg text-bold text-[var(--text)] tracking-wide">
              bhartisawli@gmail.com
            </span>
          </div>

          <div className="flex gap-4">
            <SocialMedia/>
          </div>
        </motion.div>

        {/* Right Content - Form Card */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="bg-[var(--card)] p-10 md:p-14 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]  w-full max-w-xl mx-auto lg:ml-auto"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex flex-col">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name" 
                  required
                  className="bg-transparent border-b border-[#E5E7EB] dark:border-zinc-800 py-3 text-[#1C1D20] dark:text-white placeholder-[#A3A6AF] dark:placeholder-gray-500 font-semibold focus:outline-none focus:border-[#1C1D20] dark:focus:border-white transition-colors"
                />
              </div>
              <div className="flex flex-col">
                <input 
                  type="email" 
                  name="email"
                  placeholder="Your Email" 
                  required
                  className="bg-transparent border-b border-[#E5E7EB] dark:border-zinc-800 py-3 text-[#1C1D20] dark:text-white placeholder-[#A3A6AF] dark:placeholder-gray-500 font-semibold focus:outline-none focus:border-[#1C1D20] dark:focus:border-white transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col mt-4">
              <textarea 
                name="message"
                placeholder="Tell me about your project..." 
                required
                rows={3}
                className="bg-transparent border-b border-[#E5E7EB] dark:border-zinc-800 py-3 text-[#1C1D20] dark:text-white placeholder-[#A3A6AF] dark:placeholder-gray-500 font-semibold focus:outline-none focus:border-[#1C1D20] dark:focus:border-white transition-colors resize-none"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="mt-6 self-start flex items-center justify-center gap-3 bg-[#13151A] dark:bg-white text-white dark:text-black px-8 py-5 rounded-full font-black text-xs tracking-widest uppercase transition-transform hover:scale-105 shadow-xl"
            >
              SEND MESSAGE
              <Send className="w-4 h-4 ml-1" strokeWidth={2.5} />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;