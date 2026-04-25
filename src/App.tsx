/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { SnakeGame } from "./components/SnakeGame";
import { MusicPlayer, MusicQueue } from "./components/MusicPlayer";
import { motion } from "motion/react";
import { Activity, LayoutGrid, Trophy, Settings } from "lucide-react";

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const musicProps = {
    currentTrackIndex,
    setCurrentTrackIndex,
    isPlaying,
    setIsPlaying,
  };

  return (
    <div className="w-full h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden relative flex flex-col">
      {/* Ambient Mesh Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="purple-blob top-[-10%] left-[-10%]" />
        <div className="cyan-blob bottom-[-10%] right-[-10%]" />
        <div className="pink-blob top-[30%] left-[40%]" />
      </div>

      {/* Top Navigation */}
      <nav className="relative z-10 flex justify-between items-center px-10 py-6 backdrop-blur-md bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
            <span className="font-black text-slate-950 text-xl">N</span>
          </div>
          <h1 className="text-xl font-bold tracking-tighter uppercase">NEON<span className="text-cyan-400">PULSE</span> // ARCADE</h1>
        </div>
        <div className="flex items-center gap-8 text-[10px] font-semibold uppercase tracking-widest">
          <div className="flex items-center gap-2 text-cyan-400">
            <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
            Live Session
          </div>
          <span className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer flex items-center gap-2"><Trophy size={14} /> Leaderboard</span>
          <span className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer flex items-center gap-2"><Settings size={14} /> Settings</span>
        </div>
      </nav>

      <main className="relative z-10 flex-1 grid grid-cols-12 gap-6 p-8 overflow-hidden">
        {/* Left Column: UI Info / Queue */}
        <div className="col-span-3 flex flex-col gap-6 h-full overflow-hidden">
          <div className="flex flex-col gap-2">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2 font-mono">
              <Activity size={12} /> System Status
            </h2>
            <div className="glass-card p-4 rounded-xl space-y-3 font-mono text-[10px]">
              <div className="flex justify-between">
                <span className="opacity-50 uppercase">Neural_Core</span>
                <span className="text-cyan-400">88.4%</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-50 uppercase">Buffer_State</span>
                <span className="text-purple-400">STABLE</span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "88%" }}
                  className="h-full bg-cyan-400"
                />
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-4 overflow-hidden">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-2 font-mono">
              <LayoutGrid size={12} /> Sequence_Queue
            </h2>
            <div className="flex-1 overflow-hidden">
              <MusicQueue {...musicProps} />
            </div>
          </div>
        </div>

        {/* Center: Snake Game Window */}
        <div className="col-span-6 flex items-center justify-center">
          <SnakeGame />
        </div>

        {/* Right Sidebar: Stats & Info */}
        <div className="col-span-3 flex flex-col gap-6 h-full">
           <div className="p-6 rounded-2xl glass-card">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">Neural Controller</h3>
              <div className="grid grid-cols-3 gap-2">
                {['Q', 'W', 'E', 'A', 'S', 'D'].map((key) => (
                  <div key={key} className={`w-full aspect-square flex items-center justify-center rounded-lg border text-sm font-bold transition-all ${['W', 'A', 'S', 'D'].includes(key) ? 'bg-white/10 border-white/30 text-white' : 'bg-white/5 border-white/10 text-slate-500 opacity-50'}`}>
                    {key}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[9px] text-center text-slate-500 uppercase tracking-widest font-mono">WASD to navigate</p>
           </div>

           <div className="p-6 rounded-2xl glass-card flex-1 flex flex-col overflow-hidden">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6 font-mono">Spectral Analysis</h3>
              <div className="flex items-end justify-between flex-1 gap-1.5 pb-4">
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div 
                    key={i}
                    animate={{ height: [`${20 + Math.random() * 80}%`, `${20 + Math.random() * 80}%`] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.1 }}
                    className="flex-1 bg-cyan-400/80 rounded-t-sm"
                  />
                ))}
              </div>
           </div>
        </div>
      </main>

      {/* Bottom Bar: Player Controls */}
      <footer className="relative z-10 w-full">
        <MusicPlayer {...musicProps} />
      </footer>
    </div>
  );
}


