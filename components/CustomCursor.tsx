
import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [onDarkOverlay, setOnDarkOverlay] = useState(false);

  const cursorX = useSpring(0, { stiffness: 400, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 400, damping: 28 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('.hover-target') ||
        target.onclick
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [cursorX, cursorY]);

  // The fullscreen menu paints solid black over everything. Navbar flags it on <html>
  // so the cursor can switch to an explicit light dot instead of relying on blending.
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setOnDarkOverlay(root.hasAttribute('data-menu-open'));

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-menu-open'] });

    return () => observer.disconnect();
  }, []);

  const scale = isClicking ? 0.8 : isHovering ? 2.5 : 1;

  return (
    <motion.div
      // Over the menu the cursor is drawn light with no blending, which is unambiguous
      // on solid black. Everywhere else difference-blending keeps it readable on both
      // the light sections and the dark ones.
      className={`fixed top-0 left-0 pointer-events-none z-[9999] ${onDarkOverlay ? '' : 'mix-blend-difference'}`}
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div
        animate={{
          scale: onDarkOverlay ? scale * 1.2 : scale,
          backgroundColor: isHovering ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 1)',
          border: isHovering ? '1px solid rgba(255,255,255,0.85)' : '0px solid transparent',
          boxShadow: onDarkOverlay ? '0 0 12px rgba(255,255,255,0.5)' : '0 0 0 rgba(0,0,0,0)',
        }}
        className="w-3 h-3 rounded-full"
      />
    </motion.div>
  );
};

export default CustomCursor;
