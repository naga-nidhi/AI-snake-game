import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "Synthwave AI",
    color: "var(--color-neon-cyan)",
    duration: "2:45"
  },
  {
    id: 2,
    title: "Cyber Rush",
    artist: "Digital Dreams",
    color: "var(--color-neon-pink)",
    duration: "3:12"
  },
  {
    id: 3,
    title: "Techno Bloom",
    artist: "Deep Field",
    color: "var(--color-neon-purple)",
    duration: "2:58"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(p => (p + 1) % 100);
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    setCurrentTrackIndex(prev => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="glass p-6 rounded-2xl w-full max-w-[400px]">
      <div className="flex items-center gap-6">
        {/* Album Art Placeholder */}
        <motion.div 
          animate={isPlaying ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="w-24 h-24 rounded-full border-4 flex items-center justify-center relative"
          style={{ borderColor: currentTrack.color, boxShadow: `0 0 20px ${currentTrack.color}40` }}
        >
           <Music className="w-10 h-10" style={{ color: currentTrack.color }} />
           {/* Pulsing Visualizer Effect */}
           {isPlaying && (
              <div className="absolute inset-0 rounded-full border-2 border-white/20 animate-ping" />
           )}
        </motion.div>

        <div className="flex-1">
          <h3 className="text-xl font-bold tracking-tight glow-text-cyan">{currentTrack.title}</h3>
          <p className="text-white/50 text-sm">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-8">
        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-neon-cyan glow-cyan"
            initial={false}
            animate={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-[10px] font-mono text-white/30">
          <span>0:{progress.toString().padStart(2, '0')}</span>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-center gap-8">
        <button onClick={prevTrack} className="text-white/60 hover:text-white transition-colors">
          <SkipBack className="w-6 h-6" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-black hover:scale-110 active:scale-95 transition-transform"
        >
          {isPlaying ? <Pause className="fill-current" /> : <Play className="fill-current ml-1" />}
        </button>

        <button onClick={nextTrack} className="text-white/60 hover:text-white transition-colors">
          <SkipForward className="w-6 h-6" />
        </button>
      </div>

      {/* Volume Visualizer Mockup */}
      <div className="mt-8 flex items-end gap-1 px-4 h-8">
         {Array.from({ length: 20 }).map((_, i) => (
           <motion.div
             key={i}
             className="flex-1 bg-neon-cyan/40 rounded-t-sm"
             animate={isPlaying ? {
               height: [`20%`, `${Math.random() * 80 + 20}%`, `20%`]
             } : { height: '10%' }}
             transition={{
               repeat: Infinity,
               duration: 0.5 + Math.random(),
               ease: "easeInOut"
             }}
           />
         ))}
      </div>
    </div>
  );
}
