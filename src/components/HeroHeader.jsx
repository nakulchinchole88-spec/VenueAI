import React from 'react';
import { motion } from 'framer-motion';

const HeroHeader = ({ activeMode, setActiveMode }) => {
  return (
    <header className="relative w-full border-b border-white/5 bg-void/60 backdrop-blur-md z-40">
      <div className="absolute inset-0 bg-gradient-to-r from-plasma/5 to-transparent pointer-events-none"></div>
      
      <div className="max-w-[1800px] mx-auto px-6 h-24 flex items-center justify-between">
        
        {/* LOGO AREA */}
        <div className="flex items-center gap-6 group cursor-default">
          <div className="relative w-14 h-14 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 group-hover:border-neon/50 transition-colors duration-500 overflow-hidden shadow-core">
             <div className="absolute inset-0 border-2 border-neon/30 border-t-neon rounded-xl animate-rotate-slow"></div>
             <span className="text-2xl drop-shadow-glow-primary">🏟️</span>
          </div>
          <div>
            <h1 className="font-display font-black text-3xl tracking-[0.2em] text-white uppercase m-0 leading-none group-hover:text-neon transition-colors duration-500">
              Venue<span className="text-neon">AI</span>
            </h1>
            <p className="font-mono text-[10px] text-zinc-500 tracking-[0.3em] uppercase mt-1">Spatial Intelligence Core</p>
          </div>
        </div>

        {/* MODE TOGGLE (FUTURISTIC PILL) */}
        <div className="hidden md:grid grid-cols-2 relative p-1.5 bg-black/50 border border-white/10 rounded-full shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] w-[320px]">
          <button
            onClick={() => setActiveMode('attendee')}
            className={`relative z-10 py-2.5 rounded-full font-mono text-[11px] tracking-widest font-bold transition-colors duration-300 w-full text-center ${activeMode === 'attendee' ? 'text-void' : 'text-zinc-500 hover:text-white'}`}
          >
            FIELD OPERATIVE
          </button>
          
          <button
            onClick={() => setActiveMode('staff')}
            className={`relative z-10 py-2.5 rounded-full font-mono text-[11px] tracking-widest font-bold transition-colors duration-300 w-full text-center ${activeMode === 'staff' ? 'text-void' : 'text-zinc-500 hover:text-white'}`}
          >
            SYSTEM ADMIN
          </button>

          {/* Animated Gliding Background */}
          <motion.div
            className="absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-neon rounded-full z-0 shadow-[0_0_15px_rgba(0,240,255,0.8)] pointer-events-none"
            initial={false}
            animate={{
              left: activeMode === 'attendee' ? '6px' : 'calc(50% + 0px)'
            }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        </div>

        {/* STATUS READOUTS */}
        <div className="flex gap-12 text-right">
          <div className="hidden lg:block">
            <div className="font-mono text-[9px] text-zinc-600 tracking-widest mb-1">SYSTEM LINK</div>
            <div className="flex items-center gap-2 justify-end text-neon font-mono text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse border border-neon drop-shadow-glow-primary"></div>
              Q-SYNC ENGAGED
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};

export default HeroHeader;
