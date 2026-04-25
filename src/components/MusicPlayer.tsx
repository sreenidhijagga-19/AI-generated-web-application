import React, { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const TRACKS = [
  { id: 1, title: "Digital Dreams", artist: "Neural Net Ensemble", duration: "3:42", cover: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=100&h=100&fit=crop" },
  { id: 2, title: "Cybernetic Flux", artist: "Kernel P4nic", duration: "4:15", cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop" },
  { id: 3, title: "Synthetic Soul", artist: "Logic Byt3", duration: "2:58", cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=100&h=100&fit=crop" },
];

interface MusicStateProps {
  currentTrackIndex: number;
  setCurrentTrackIndex: (i: number) => void;
  isPlaying: boolean;
  setIsPlaying: (p: boolean) => void;
}

export const MusicQueue: React.FC<MusicStateProps> = ({ currentTrackIndex, setCurrentTrackIndex }) => {
  return (
    <div className="space-y-3 pr-2 overflow-y-auto">
      {TRACKS.map((track, i) => (
        <div 
          key={track.id}
          onClick={() => setCurrentTrackIndex(i)}
          className={`p-4 rounded-xl transition-all cursor-pointer flex items-center gap-3 border ${
            i === currentTrackIndex 
              ? 'bg-white/10 border-white/20 backdrop-blur-xl' 
              : 'bg-white/5 border-white/10 hover:bg-white/10'
          }`}
        >
          <div className={`w-10 h-10 rounded-md border flex items-center justify-center overflow-hidden ${
            i === currentTrackIndex ? 'bg-cyan-900/50 border-cyan-400/30' : 'bg-slate-800 border-white/10'
          }`}>
             {i === currentTrackIndex ? (
               <div className="flex items-end gap-0.5 h-4">
                 {[1, 2, 3].map(j => (
                   <motion.div 
                     key={j}
                     animate={{ height: ["40%", "100%", "40%"] }}
                     transition={{ repeat: Infinity, duration: 0.6, delay: j * 0.1 }}
                     className="w-1 bg-cyan-400"
                   />
                 ))}
               </div>
             ) : (
               <img src={track.cover} className="w-full h-full object-cover opacity-50 grayscale" alt="" />
             )}
          </div>
          <div>
            <p className={`text-sm font-bold ${i === currentTrackIndex ? 'text-white' : 'opacity-80'}`}>{track.title}</p>
            <p className={`text-[10px] uppercase tracking-tighter ${i === currentTrackIndex ? 'text-cyan-400' : 'text-slate-500'}`}>
              {track.artist} • {track.duration}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export const MusicPlayer: React.FC<MusicStateProps> = ({ currentTrackIndex, setCurrentTrackIndex, isPlaying, setIsPlaying }) => {
  const track = TRACKS[currentTrackIndex];

  return (
    <div className="px-10 py-6 backdrop-blur-2xl bg-slate-950/80 border-t border-white/10 flex items-center justify-between">
      {/* Current Track Info */}
      <div className="flex items-center gap-4 w-1/4">
        <div className="w-12 h-12 bg-slate-800 rounded-lg shadow-lg border border-white/10 overflow-hidden">
          <img src={track.cover} className="w-full h-full object-cover" alt="" />
        </div>
        <div>
          <p className="font-bold text-sm truncate">{track.title}</p>
          <p className="text-xs text-slate-500 uppercase tracking-tighter">{track.artist}</p>
        </div>
      </div>

      {/* Main Controls */}
      <div className="flex flex-col items-center gap-3 w-2/4">
        <div className="flex items-center gap-8">
          <button 
             onClick={() => setCurrentTrackIndex((currentTrackIndex - 1 + TRACKS.length) % TRACKS.length)}
             className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <SkipBack size={20} />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 rounded-full bg-white text-slate-950 flex items-center justify-center text-xl shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
          <button 
            onClick={() => setCurrentTrackIndex((currentTrackIndex + 1) % TRACKS.length)}
            className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <SkipForward size={20} />
          </button>
        </div>
        
        <div className="w-full flex items-center gap-3 px-8">
          <span className="text-[10px] font-mono text-slate-500">1:24</span>
          <div className="flex-1 h-1 bg-slate-800 rounded-full relative">
            <motion.div 
               animate={{ width: isPlaying ? "80%" : "30%" }}
               className="absolute left-0 top-0 h-full bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]" 
            />
            <motion.div 
               animate={{ left: isPlaying ? "80%" : "30%" }}
               className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg" 
            />
          </div>
          <span className="text-[10px] font-mono text-slate-500">{track.duration}</span>
        </div>
      </div>

      {/* Volume & Quality Info */}
      <div className="flex items-center justify-end gap-6 w-1/4">
        <div className="flex items-center gap-3">
          <Volume2 size={16} className="text-slate-500" />
          <div className="w-20 h-1 bg-slate-800 rounded-full">
            <div className="w-3/4 h-full bg-slate-400 rounded-full"></div>
          </div>
        </div>
        <div className="px-3 py-1 border border-white/20 rounded-md text-[9px] uppercase tracking-tighter text-slate-400">
          HQ Audio
        </div>
      </div>
    </div>
  );
};

