
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const arcY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section ref={sectionRef} className="relative bg-[#e5e5e5] py-40 px-8 lg:px-24 overflow-hidden border-t border-black/5">
      {/* Refined Decorative Arc with Parallax */}
      <motion.svg style={{ y: arcY }} className="absolute bottom-0 right-[-10%] w-[120%] h-[80%] pointer-events-none z-0 opacity-40" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          d="M0,400 C300,200 700,600 1000,300"
          stroke="#d9ff3f"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
        />
      </motion.svg>

      <div className="max-w-[1440px] mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-4xl md:text-5xl font-inter font-medium leading-tight text-black tracking-tight mb-24 max-w-3xl"
        >
          AI development, full-stack engineering, product management, and social media marketing. Built to scale your business.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-l border-t border-black/10">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: idx * 0.12, ease: [0.76, 0, 0.24, 1] }}
              viewport={{ once: true, margin: "-50px" }}
              className="p-10 border-r border-b border-black/10 group hover:bg-white/40 transition-all duration-700 relative"
            >
              <span className="absolute top-8 right-8 text-xs font-bold opacity-20">{service.id}</span>

              <motion.div
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                className="w-16 h-16 bg-[#d9ff3f] rounded-full flex items-center justify-center mb-12 shadow-sm"
              >
                {service.icon}
              </motion.div>

              <h3 className="text-2xl font-syne font-bold mb-8 leading-tight group-hover:translate-x-2 transition-transform duration-500">
                {service.title}
              </h3>

              <p className="text-black/50 font-light leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
