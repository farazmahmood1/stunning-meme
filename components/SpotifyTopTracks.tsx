
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Track {
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  previewUrl: string | null;
  spotifyUrl: string;
}

const SpotifyTopTracks: React.FC = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressInterval = useRef<number | null>(null);

  useEffect(() => {
    fetch('/api/top-tracks')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setTracks(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    };
  }, []);

  const togglePlay = (index: number, previewUrl: string) => {
    if (playingIndex === index) {
      audioRef.current?.pause();
      setPlayingIndex(null);
      setProgress(0);
      if (progressInterval.current) clearInterval(progressInterval.current);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (progressInterval.current) clearInterval(progressInterval.current);

      const audio = new Audio(previewUrl);
      audioRef.current = audio;
      audio.play();
      setPlayingIndex(index);
      setProgress(0);

      progressInterval.current = window.setInterval(() => {
        if (audio.duration) {
          setProgress((audio.currentTime / audio.duration) * 100);
        }
      }, 100);

      audio.onended = () => {
        setPlayingIndex(null);
        setProgress(0);
        if (progressInterval.current) clearInterval(progressInterval.current);
      };
    }
  };

  if (loading || error || tracks.length === 0) return null;

  return (
    <section className="py-32 px-8 lg:px-24 bg-[#e5e5e5]">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="text-[10px] font-bold uppercase tracking-[0.5em] opacity-30 mb-6 text-center"
        >
          On Repeat
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-syne font-bold text-center mb-24 tracking-tighter"
        >
          What I'm vibing to.
        </motion.h3>

        {/* Track Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {tracks.map((track, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: idx * 0.15, ease: [0.76, 0, 0.24, 1] }}
              viewport={{ once: true, margin: "-50px" }}
              className="group relative p-8 border border-black/5 bg-white/40 backdrop-blur-sm rounded-3xl hover:bg-white transition-all duration-700 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.08)]"
            >
              {/* Track Number */}
              <div className="absolute top-6 right-8 text-[10px] font-bold uppercase tracking-[0.3em] opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                #{idx + 1}
              </div>

              {/* Album Art */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-8 bg-black/5">
                <img
                  src={track.albumArt}
                  alt={track.album}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Play/Pause Overlay */}
                {track.previewUrl && (
                  <button
                    onClick={() => togglePlay(idx, track.previewUrl!)}
                    className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/20 transition-all duration-500"
                    aria-label={playingIndex === idx ? 'Pause preview' : 'Play preview'}
                  >
                    <div
                      className={`w-16 h-16 rounded-full bg-white/90 backdrop-blur flex items-center justify-center transform ${
                        playingIndex === idx ? 'scale-100' : 'scale-0 group-hover:scale-100'
                      } transition-transform duration-500`}
                    >
                      {playingIndex === idx ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
                          <rect x="6" y="4" width="4" height="16" rx="1" />
                          <rect x="14" y="4" width="4" height="16" rx="1" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="black">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      )}
                    </div>
                  </button>
                )}

                {/* Progress Bar */}
                <AnimatePresence>
                  {playingIndex === idx && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute bottom-0 left-0 right-0 h-1 bg-black/10"
                    >
                      <motion.div
                        className="h-full bg-[#1DB954]"
                        style={{ width: `${progress}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Track Info */}
              <div className="space-y-2 mb-6">
                <h4 className="font-syne font-bold text-xl tracking-tight truncate group-hover:pl-1 transition-all duration-500">
                  {track.title}
                </h4>
                <p className="text-sm text-black/50 font-medium truncate">
                  {track.artist}
                </p>
              </div>

              {/* Spotify Link */}
              <a
                href={track.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black/30 hover:text-[#1DB954] transition-colors duration-300"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
                Listen on Spotify
              </a>

              {/* Now Playing Indicator */}
              <AnimatePresence>
                {playingIndex === idx && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute bottom-8 right-8 flex items-center gap-1"
                  >
                    {[0, 1, 2, 3].map(i => (
                      <motion.div
                        key={i}
                        className="w-1 bg-[#1DB954] rounded-full"
                        animate={{ height: [4, 16, 4] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Spotify Attribution */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-20">
            Powered by Spotify
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default SpotifyTopTracks;
