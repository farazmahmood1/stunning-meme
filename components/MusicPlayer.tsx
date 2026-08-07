
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MEDIA = import.meta.env.VITE_SERVER || 'https://dev.gemseeroo.com';
const TRACK = import.meta.env.VITE_MUSIC_URL || `${MEDIA}/space-440026.mp3`;

const TARGET_VOLUME = 0.5;
const FADE_STEP = 0.05;
const FADE_INTERVAL = 40;

const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);

  useEffect(() => {
    const audio = new Audio(TRACK);
    audio.loop = true;
    audio.volume = 0;
    audio.preload = 'none';
    audioRef.current = audio;

    return () => {
      if (fadeRef.current) window.clearInterval(fadeRef.current);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, []);

  const fadeTo = (target: number, onDone?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRef.current) window.clearInterval(fadeRef.current);

    fadeRef.current = window.setInterval(() => {
      if (!audioRef.current) return;
      const current = audioRef.current.volume;
      const next = current < target
        ? Math.min(target, current + FADE_STEP)
        : Math.max(target, current - FADE_STEP);
      audioRef.current.volume = next;

      if (Math.abs(next - target) < 0.001) {
        if (fadeRef.current) window.clearInterval(fadeRef.current);
        fadeRef.current = null;
        onDone?.();
      }
    }, FADE_INTERVAL);
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      setIsPlaying(false);
      fadeTo(0, () => audioRef.current?.pause());
      return;
    }

    audio.play()
      .then(() => {
        setIsPlaying(true);
        fadeTo(TARGET_VOLUME);
      })
      .catch(() => {
        // Autoplay policy or a network failure — leave the button in its idle state.
        setIsPlaying(false);
      });
  };

  return (
    <div
      className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[100] flex items-center gap-3"
      onMouseEnter={() => setShowHint(true)}
      onMouseLeave={() => setShowHint(false)}
    >
      <AnimatePresence>
        {showHint && (
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
            className="hidden md:block text-[10px] font-bold uppercase tracking-[0.3em] text-black/40 whitespace-nowrap"
          >
            {isPlaying ? 'Pause' : 'Play'} Ambience
          </motion.span>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={togglePlay}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        className="hover-target relative w-14 h-14 md:w-16 md:h-16 bg-black/10 backdrop-blur-md border border-black/5 rounded-full flex items-center justify-center hover:bg-black/20 transition-colors duration-300 cursor-pointer"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <AnimatePresence mode="wait" initial={false}>
            {isPlaying ? (
              // Playing: two sine waves scrolling left. Each path spans two full periods
              // past the viewBox, so translating by exactly one period loops seamlessly.
              <motion.g
                key="waves"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <motion.path
                  d="M0 9 Q 3 6, 6 9 T 12 9 T 18 9 T 24 9 T 30 9 T 36 9 T 42 9 T 48 9"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ x: [0, -12] }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                <motion.path
                  d="M0 15 Q 3 18, 6 15 T 12 15 T 18 15 T 24 15 T 30 15 T 36 15 T 42 15 T 48 15"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  animate={{ x: [0, -12] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />
              </motion.g>
            ) : (
              <motion.g
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <path
                  d="M4 12C4 12 7 9 12 12C17 15 20 12 20 12"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 17C4 17 7 14 12 17C17 20 20 17 20 17"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        {/* Pulsing ring while the track is playing */}
        {isPlaying && (
          <motion.span
            className="absolute inset-0 rounded-full border border-black/20 pointer-events-none"
            animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </motion.button>
    </div>
  );
};

export default MusicPlayer;
