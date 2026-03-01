
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="pt-20 pb-20 px-8 lg:px-24 bg-[#111111] text-white relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-16 pt-20 border-t border-white/5"
        >
          <div className="text-left">
            <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-30 mb-4">Location</h4>
            <p className="text-sm font-medium opacity-60">Lahore, Punjab, PK</p>
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true }}
            className="flex justify-center items-center"
          >
            <div className="text-2xl font-syne font-black tracking-tighter">FM</div>
          </motion.div>

          <div className="text-right">
            <h4 className="text-[10px] uppercase font-bold tracking-widest opacity-30 mb-4">Clock</h4>
            <p className="text-sm font-medium opacity-60">{new Date().toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit' })} GMT+5</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="mt-12 text-[10px] uppercase tracking-[0.5em]"
        >
          &copy; {new Date().getFullYear()} Faraz Mahmood. All Rights Reserved.
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
