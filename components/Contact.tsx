
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  const formFieldVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.3 + i * 0.1,
        ease: [0.76, 0, 0.24, 1]
      }
    })
  };

  return (
    <section id="contact" className="py-24 md:py-40 px-6 md:px-12 lg:px-24 bg-[#111111] text-white relative overflow-hidden rounded-t-[60px]">
      {/* Subtle Background Glow */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: [0.76, 0, 0.24, 1] }}
        viewport={{ once: true }}
        className="absolute top-1/2 left-0 -translate-y-1/2 w-48 h-48 sm:w-96 sm:h-96 bg-[#d9ff3f]/5 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none"
      />

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-20">

          {/* Left Column: Heading & Socials */}
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              viewport={{ once: true }}
              className="text-[10px] font-bold uppercase tracking-[0.6em] text-[#d9ff3f] mb-6 md:mb-8"
            >
              Contact
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl md:text-7xl font-syne font-bold leading-[0.95] tracking-tighter mb-10 md:mb-12"
            >
              Drop a message, <br />
              <span className="italic text-white/20">I won't ignore you.</span>
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
              viewport={{ once: true }}
              className="space-y-6 md:space-y-8 mt-12 md:mt-20"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-30 mb-2">Email Me</p>
                <Magnetic>
                  <a href="mailto:faraz.m4765@gmail.com" className="text-lg md:text-2xl font-medium hover:text-[#d9ff3f] transition-colors break-words">
                    faraz.m4765@gmail.com
                  </a>
                </Magnetic>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-30 mb-2">Location</p>
                <p className="text-lg md:text-2xl font-medium">Lahore, PK (GMT+5)</p>
              </div>
              <div className="flex flex-wrap gap-6 pt-6">
                <Magnetic>
                  <a href="https://www.linkedin.com/in/faraz-mahmood1/" target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile" className="text-[10px] font-bold tracking-[0.2em] opacity-40 hover:opacity-100 hover:text-[#d9ff3f] transition-all duration-500">LINKEDIN</a>
                </Magnetic>
                <Magnetic>
                  <a href="https://github.com/farazmahmood1" target="_blank" rel="noopener noreferrer" aria-label="Visit GitHub profile" className="text-[10px] font-bold tracking-[0.2em] opacity-40 hover:opacity-100 hover:text-[#d9ff3f] transition-all duration-500">GITHUB</a>
                </Magnetic>
                <Magnetic>
                  <a href="https://www.instagram.com/faraz.mahmood.1/" target="_blank" rel="noopener noreferrer" aria-label="Visit Instagram profile" className="text-[10px] font-bold tracking-[0.2em] opacity-40 hover:opacity-100 hover:text-[#d9ff3f] transition-all duration-500">INSTAGRAM</a>
                </Magnetic>
                <Magnetic>
                  <a href="https://www.upwork.com/freelancers/~0137ad590c1151c545" target="_blank" rel="noopener noreferrer" aria-label="Visit Upwork profile" className="text-[10px] font-bold tracking-[0.2em] opacity-40 hover:opacity-100 hover:text-[#d9ff3f] transition-all duration-500">UPWORK</a>
                </Magnetic>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Form with staggered fields */}
          <div className="lg:col-span-7">
            <form
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10"
              onSubmit={(e) => e.preventDefault()}
            >
              <motion.div
                custom={0}
                variants={formFieldVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col gap-3"
              >
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-30">Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  className="bg-transparent border-b border-white/10 py-4 focus:border-[#d9ff3f] outline-none transition-colors duration-500 text-base md:text-lg font-light placeholder:opacity-10"
                  onChange={handleChange}
                />
              </motion.div>

              <motion.div
                custom={1}
                variants={formFieldVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col gap-3"
              >
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-30">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  className="bg-transparent border-b border-white/10 py-4 focus:border-[#d9ff3f] outline-none transition-colors duration-500 text-base md:text-lg font-light placeholder:opacity-10"
                  onChange={handleChange}
                />
              </motion.div>

              <motion.div
                custom={2}
                variants={formFieldVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col gap-3 md:col-span-2"
              >
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-30">Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="I'm interested in..."
                  className="bg-transparent border-b border-white/10 py-4 focus:border-[#d9ff3f] outline-none transition-colors duration-500 text-base md:text-lg font-light placeholder:opacity-10"
                  onChange={handleChange}
                />
              </motion.div>

              <motion.div
                custom={3}
                variants={formFieldVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-col gap-3 md:col-span-2"
              >
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-30">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell me about your project"
                  className="bg-transparent border-b border-white/10 py-4 focus:border-[#d9ff3f] outline-none transition-colors duration-500 text-base md:text-lg font-light resize-none placeholder:opacity-10"
                  onChange={handleChange}
                />
              </motion.div>

              <motion.div
                custom={4}
                variants={formFieldVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="md:col-span-2 pt-6"
              >
                <Magnetic className="w-full md:w-auto">
                  <button
                    type="submit"
                    className="w-full md:w-auto group relative px-12 py-5 bg-[#d9ff3f] text-black rounded-full overflow-hidden font-bold uppercase tracking-widest text-[10px] transition-transform hover:scale-105 active:scale-95"
                  >
                    <span className="relative z-10">Send Message</span>
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ y: "100%" }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                    />
                  </button>
                </Magnetic>
              </motion.div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
