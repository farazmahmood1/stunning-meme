
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import Magnetic from './Magnetic';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  // `to` values are absolute so the links work from /projects and /project/:id too.
  const menuItems = [
    { label: 'Home', to: '/#home' },
    { label: 'About', to: '/#about' },
    { label: 'Projects', to: '/projects' },
    { label: 'Experience', to: '/#journey' },
    { label: 'Expertise', to: '/#experience' },
    { label: 'Reviews', to: '/#reviews' },
    { label: 'Contact', to: '/#contact' },
  ];

  // The overlay is solid black, so the cursor has to know to render light on top of it.
  useEffect(() => {
    const root = document.documentElement;
    if (isOpen) {
      root.setAttribute('data-menu-open', 'true');
    } else {
      root.removeAttribute('data-menu-open');
    }
    return () => root.removeAttribute('data-menu-open');
  }, [isOpen]);

  return (
    <>
      <motion.nav
        animate={scrolled ? {
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: '10px',
          paddingBottom: '10px',
        } : {
          backgroundColor: 'rgba(255, 255, 255, 0)',
          backdropFilter: 'blur(0px) saturate(100%)',
          WebkitBackdropFilter: 'blur(0px) saturate(100%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0)',
          paddingTop: '32px',
          paddingBottom: '32px',
        }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 flex justify-between items-center mix-blend-difference"
        style={{ borderRadius: scrolled ? '0 0 20px 20px' : '0' }}
      >
        <motion.div
          animate={scrolled ? { fontSize: '18px' } : { fontSize: '24px' }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-syne font-black tracking-tighter text-white"
        >
          FM
        </motion.div>

        <div className="flex gap-8 items-center">
          <div className="hidden lg:flex gap-8 items-center text-white">
            {menuItems.slice(0, 3).map((item) => (
              <Magnetic key={item.label}>
                <Link to={item.to} className="text-sm font-medium hover-target opacity-70 hover:opacity-100 transition-opacity">
                  {item.label}
                </Link>
              </Magnetic>
            ))}
          </div>

          <Magnetic>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'w-8 h-8' : 'w-10 h-10'} bg-white/10 backdrop-blur-md border border-white/20 text-white flex flex-col gap-1 items-center justify-center rounded-full hover-target hover:bg-white/20 transition-all duration-400 cursor-pointer relative z-[110]`}
            >
              <motion.div
                animate={isOpen ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
                className="w-4 h-0.5 bg-white rounded-full transition-transform origin-center"
              />
              <motion.div
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-4 h-0.5 bg-white rounded-full transition-opacity"
              />
              <motion.div
                animate={isOpen ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
                className="w-4 h-0.5 bg-white rounded-full transition-transform origin-center"
              />
            </button>
          </Magnetic>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 90% 10%)' }}
            animate={{ clipPath: 'circle(150% at 90% 10%)' }}
            exit={{ clipPath: 'circle(0% at 90% 10%)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[105] bg-black flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-6">
              {menuItems.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx + 0.3 }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                    className="hover-target text-4xl md:text-6xl font-syne font-bold text-white/50 hover:text-[#d9ff3f] transition-colors tracking-tighter"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-20 flex gap-8"
              >
                <a href="https://www.linkedin.com/in/faraz-mahmood1/" target="_blank" rel="noopener noreferrer" className="text-[#d9ff3f] text-xs font-bold tracking-widest uppercase">LinkedIn</a>
                <a href="https://github.com/farazmahmood1" target="_blank" rel="noopener noreferrer" className="text-[#d9ff3f] text-xs font-bold tracking-widest uppercase">GitHub</a>
                <a href="https://www.instagram.com/faraz.mahmood.1/" target="_blank" rel="noopener noreferrer" className="text-[#d9ff3f] text-xs font-bold tracking-widest uppercase">Instagram</a>
                <a href="https://www.upwork.com/freelancers/~0137ad590c1151c545" target="_blank" rel="noopener noreferrer" className="text-[#d9ff3f] text-xs font-bold tracking-widest uppercase">Upwork</a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
