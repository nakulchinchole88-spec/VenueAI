import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { INITIAL_ZONES } from '../../App';
import RadarMap from './RadarMap';
import TelemetryPanel from './TelemetryPanel';
import InsightsAndLogs from './InsightsAndLogs';
import TopStats from './TopStats';

const StaffCommandCenter = () => {
  const [zones, setZones] = useState(INITIAL_ZONES);

  useEffect(() => {
    const sim = setInterval(() => {
      setZones(prev => prev.map(z => ({
        ...z, value: Math.min(99, Math.max(10, z.value + (Math.floor(Math.random() * 9) - 4)))
      })));
    }, 4000);
    return () => clearInterval(sim);
  }, []);

  const criticalCount = zones.filter(z => z.value > 80).length;
  const warningCount = zones.filter(z => z.value > 60 && z.value <= 80).length;
  const safeCount = zones.filter(z => z.value <= 60).length;

  return (
    <div className="flex flex-col w-full text-white pt-4 pb-12 mt-4 min-h-screen">
      {/* Top row: Stats */}
      <div className="w-full mb-6">
        <TopStats critical={criticalCount} warning={warningCount} safe={safeCount} />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
        {/* Left Panel */}
        <div className="lg:col-span-3 flex flex-col space-y-6 w-full">
          <InsightsAndLogs />
        </div>

        {/* Center Panel (Radar) */}
        <div className="lg:col-span-6 flex flex-col w-full">
          <RadarMap zones={zones} />
        </div>

        {/* Right Panel (Telemetry & Nodes) */}
        <div className="lg:col-span-3 flex flex-col gap-6 w-full">
          <div className="w-full">
            <TelemetryPanel />
          </div>
          <div className="w-full">
             <motion.div 
               initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
               className="panel panel-glowing border-0 flex flex-col min-h-[350px]"
             >
               <div className="p-4 border-b border-white/5 bg-white/[0.02]">
                 <h3 className="font-mono text-[10px] text-zinc-500 tracking-[0.2em] uppercase">Node Status</h3>
               </div>
               <div className="flex-col px-5 py-4 space-y-4">
                 {zones.sort((a,b) => b.value - a.value).map((z) => {
                   const color = z.value > 80 ? '#FF003C' : (z.value > 60 ? '#f59e0b' : '#00FFA3');
                   return (
                     <div key={z.id} className="group cursor-default">
                       <div className="flex justify-between items-end mb-1.5">
                         <div>
                           <div className="font-mono text-[8px] text-zinc-600 tracking-wider mb-0.5">{z.id}</div>
                           <div className="font-mono text-[10px] text-zinc-400 group-hover:text-white transition-colors">{z.name}</div>
                         </div>
                         <div className="font-display font-light text-lg" style={{color, textShadow: z.value>80 ? `0 0 10px ${color}` : 'none'}}>
                           {z.value}<span className="text-[10px] opacity-50 ml-0.5">%</span>
                         </div>
                       </div>
                       <div className="cyber-bar">
                         <div className="cyber-fill rounded-r-full" style={{width: `${z.value}%`, backgroundColor: color, boxShadow: `0 0 10px ${color}`}}></div>
                       </div>
                     </div>
                   );
                 })}
               </div>
             </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffCommandCenter;
