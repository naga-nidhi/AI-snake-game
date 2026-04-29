import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github } from 'lucide-react';

export default function App() {
  const [highScore, setHighScore] = useState(0);

  const handleScoreUpdate = (score: number) => {
    if (score > highScore) setHighScore(score);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 lg:p-8 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#9d00ff]/10 via-transparent to-transparent overflow-hidden selection:bg-[#ff007f]/30">
      
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12 relative"
      >
        <div className="inline-block relative">
          <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] via-white to-[#ff007f] glow-text-cyan py-2">
            RHYTHM RACER
          </h1>
          <div className="absolute -bottom-2 right-0 flex gap-1 items-center text-[10px] font-mono tracking-widest text-white/40">
            <span className="w-12 h-[1px] bg-white/20" />
            0.1 BETA _ NEON EDITION
          </div>
        </div>
      </motion.header>

      {/* Main Content Area */}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[1fr_500px_1fr] gap-8 items-start relative z-10">
        
        {/* Left Side: Stats & Info */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="hidden lg:flex flex-col gap-6"
        >
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-white/40 text-xs font-mono mb-4 uppercase tracking-[0.2em]">High Scores</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#00f3ff] font-mono">ROOT_ADMIN</span>
                <span className="text-white/60 font-mono">12,500</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#ff007f] font-mono">GHOST_SHELL</span>
                <span className="text-white/60 font-mono">08,420</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-white/10 text-xs">
                <span className="text-white font-bold font-mono">LOCAL_USER</span>
                <span className="text-[#00f3ff] font-mono">{highScore.toString().padStart(5, '0')}</span>
              </div>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl bg-[#9d00ff]/5 border-[#9d00ff]/20">
            <h3 className="text-[#9d00ff] text-xs font-mono mb-2 uppercase">Core System</h3>
            <p className="text-white/60 text-sm leading-relaxed font-light italic">
              Audio-reactive navigation enabled. Neural interface status: <span className="text-[#00f3ff] underline decoration-dotted">OPTIMAL</span>. 
              Avoid lattice collision to maintain synchronization.
            </p>
          </div>
        </motion.div>

        {/* Center: The Game */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center"
        >
          <SnakeGame onUpdateScore={handleScoreUpdate} />
        </motion.div>

        {/* Right Side: Music Player */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center lg:justify-start"
        >
          <MusicPlayer />
        </motion.div>

      </div>

      {/* Footer */}
      <footer className="mt-auto pt-12 pb-6 flex flex-col items-center gap-4 text-white/20 text-[10px] font-mono uppercase tracking-[0.4em]">
        <div className="flex gap-8">
          <span>Latency: 14ms</span>
          <span>Frame: 60fps</span>
          <span>Network: Secured</span>
        </div>
        <div className="flex items-center gap-2">
          <Github className="w-3 h-3" />
          Neural Link Active
        </div>
      </footer>

      {/* Ambient Decorations */}
      <div className="fixed top-20 -left-20 w-64 h-64 bg-[#00f3ff]/5 blur-[100px] pointer-events-none" />
      <div className="fixed bottom-20 -right-20 w-64 h-64 bg-[#ff007f]/5 blur-[100px] pointer-events-none" />
    </div>
  );
}
