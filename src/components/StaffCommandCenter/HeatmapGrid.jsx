import { useEffect, useState } from 'react';
import { Loader2, Activity } from 'lucide-react';

export default function HeatmapGrid({ zones, setZones }) {
  const [isUpdating, setIsUpdating] = useState(false);

  // Update logic: +/- 5% every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsUpdating(true);
      
      setTimeout(() => {
        setZones(prev => prev.map(zone => {
          const diff = Math.floor(Math.random() * 11) - 5;
          let newFill = Math.max(0, Math.min(100, zone.fill + diff));
          
          let statusStr = 'SAFE';
          if (newFill > 80) statusStr = 'CRITICAL';
          else if (newFill > 60) statusStr = 'WARNING';
          
          return { ...zone, fill: newFill, status: statusStr };
        }));
        setIsUpdating(false);
      }, 600); // Slight delay for the updating animation
      
    }, 6000);
    return () => clearInterval(interval);
  }, [setZones]);

  return (
    <div className="bento-card p-6 flex flex-col gap-6 relative">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-black text-xl flex items-center gap-3 drop-shadow-md">
          <Activity className="text-electric-purple" />
          Live Map Grid
        </h3>
        <div className="flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase">
          {isUpdating ? (
            <div className="flex items-center gap-2 text-cyan-blue bg-cyan-blue/10 px-3 py-1.5 rounded-full border border-cyan-blue/30 shadow-[0_0_10px_rgba(6,182,212,0.3)]">
              <Loader2 size={12} className="animate-spin" /> SYNCING
            </div>
          ) : (
            <div className="text-text-secondary/60 flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green/50"></span> STANDBY
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {zones.map((zone) => {
          let bgClass = 'bg-white/[0.02] border-white/5';
          let textColor = 'text-neon-green';
          let barColor = 'bg-gradient-to-r from-neon-green to-emerald-400';
          let aiText = "Continuously monitoring. No action needed.";
          let glowFX = 'hover:border-neon-green/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]';

          if (zone.status === 'CRITICAL') {
            bgClass = 'bg-red-alert/5 border-red-alert/40 animate-glow-pulse relative overflow-hidden';
            textColor = 'text-red-alert';
            barColor = 'bg-gradient-to-r from-red-alert to-orange-500';
            aiText = "Deploy 3 staff immediately. Redirect crowd overflow.";
            glowFX = ''; // Handled by animate-glow-pulse
          } else if (zone.status === 'WARNING') {
            bgClass = 'bg-amber-alert/5 border-amber-alert/30';
            textColor = 'text-amber-alert';
            barColor = 'bg-gradient-to-r from-amber-alert to-yellow-400';
            aiText = "Send 1 staff to monitor area closely.";
            glowFX = 'hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]';
          }

          return (
            <div 
              key={zone.id} 
              className={`rounded-2xl border ${bgClass} ${glowFX} p-5 flex flex-col gap-4 transition-all duration-500 transform hover:-translate-y-1 group backdrop-blur-xl`}
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3 font-bold text-[13px] tracking-wide text-white/90">
                  <span className="text-xl drop-shadow-md bg-black/20 p-2 rounded-xl border border-white/5">{zone.emoji}</span>
                  <span className="line-clamp-2 leading-tight">{zone.name}</span>
                </div>
                <div className={`text-[9px] font-black uppercase px-2 py-1 rounded border shadow-inner ${
                  zone.status === 'CRITICAL' ? 'bg-red-alert/20 text-red-alert border-red-alert/50' :
                  zone.status === 'WARNING' ? 'bg-amber-alert/20 text-amber-alert border-amber-alert/50' :
                  'bg-neon-green/10 text-neon-green border-neon-green/30'
                }`}>
                  {zone.status}
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-1">
                <div className="flex justify-between items-end text-xs mb-1">
                  <span className="text-[10px] uppercase font-bold text-text-secondary/60 tracking-wider">Capacity</span>
                  <span className={`text-xl font-black ${textColor} drop-shadow-sm leading-none`}>{zone.fill}<span className="text-sm">%</span></span>
                </div>
                {/* Advanced striped bar */}
                <div className="h-2.5 w-full bg-black/50 rounded-full overflow-hidden border border-white/5 shadow-inner relative">
                  <div 
                    className={`h-full ${barColor} transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] relative`}
                    style={{ width: `${zone.fill}%` }}
                  >
                     <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iMiIgaGVpZ2h0PSI0IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz4KPC9zdmc+')] opacity-20"></div>
                  </div>
                </div>
              </div>

              <div className="mt-2 p-3 bg-black/30 rounded-xl border border-white/5">
                <p className="text-[10px] text-text-secondary font-mono leading-relaxed group-hover:text-white/80 transition-colors">
                  <span className="text-electric-purple font-semibold uppercase tracking-wider mb-1 block">AI Action Required</span>
                  {aiText}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
