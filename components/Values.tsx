
import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(eased * target);

      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, target]);

  return (
    <div ref={ref} className="text-8xl md:text-9xl font-syne font-bold tracking-tighter">
      {count}{suffix}
    </div>
  );
};

const Values: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const arcY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={sectionRef} className="relative bg-[#e5e5e5] py-40 px-8 lg:px-24 overflow-hidden">
      {/* Refined Decorative Arc with Parallax */}
      <motion.svg style={{ y: arcY }} className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] pointer-events-none z-0 opacity-60" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          d="M0,800 C300,700 700,900 1000,500"
          stroke="#d9ff3f"
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
        />
      </motion.svg>

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true, margin: "-80px" }}
            className="text-3xl md:text-5xl font-inter font-medium leading-[1.2] text-black tracking-tight"
          >
            Turning complex ideas into clean, scalable web applications that users love.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true, margin: "-80px" }}
            className="text-lg text-black/50 leading-relaxed font-light"
          >
            Every application I build starts with understanding the user's needs and translating them into performant, maintainable code. From architecture to deployment, I focus on delivering real value: clean UI, fast load times, and seamless functionality.
          </motion.p>
        </div>

        <div className="border-t border-black/10 pt-16 grid grid-cols-1 md:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30 block mb-6">YEARS OF EXPERIENCE</span>
            <AnimatedCounter target={7} suffix="+" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true }}
            className="md:border-l md:border-black/10 md:pl-20"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30 block mb-6">PROJECTS DELIVERED</span>
            <AnimatedCounter target={50} suffix="+" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Values;
