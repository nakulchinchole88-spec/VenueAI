import { useState, useEffect } from 'react';
import { Lightbulb, TerminalSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const INSIGHTS_POOL = [
  "Predictive Analysis: Peak crowd forming at Gate A in 15 mins. Pre-warm Gate C lanes.",
  "Logistics: Open additional beverage stall on Level 2 to decentralize Level 1 pressure by 40%.",
  "Crowd Flow: Reroute Sector P overflow to South Entry. Capacity available.",
  "Sanitation: Block A turnaround time exceeding 7 mins. Dispatch team.",
  "Parking Control: P1 nearing 80%. Trigger digital signage to direct inbound flow to P2."
];

const INITIAL_LOGS = [
  { id: 'log1', text: "[16:52:03] ✅ Team Alpha deployed to Gate A North" },
  { id: 'log2', text: "[16:51:45] 🚨 ZONE BREACH: Restrooms Block A exceeded 85% safe capacity." },
  { id: 'log3', text: "[16:51:20] 📊 Telemetry sync successful - 12 zone nodes responded" },
  { id: 'log4', text: "[16:50:58] 🤖 AI predictive routing protocol broadcasted to secure channel" },
  { id: 'log5', text: "[16:50:30] ✅ Gate B normalized. Flow rate stabilized." }
];

export default function InsightsAndLogs() {
  const [currentInsightIndex, setCurrentInsightIndex] = useState(0);
  const [insightFade, setInsightFade] = useState(true);
  const [logs, setLogs] = useState(INITIAL_LOGS);

  useEffect(() => {
    const interval = setInterval(() => {
      setInsightFade(false); 
      setTimeout(() => {
        setCurrentInsightIndex(prev => (prev + 1) % INSIGHTS_POOL.length);
        setInsightFade(true); 
      }, 600); 
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const logEvents = [
      "🤖 Predictive analysis generated",
      "📊 IoT gateway ping acknowledged",
      "🚨 Secondary congestion detected",
      "✅ Auto-gate balancing protocol executed"
    ];
    let counter = 0;
    const interval = setInterval(() => {
      const newEvent = logEvents[counter % logEvents.length];
      const time = new Date().toLocaleTimeString([], { hour12: false });
      const newLog = `[${time}] ${newEvent}`;
      
      setLogs(prev => [{ id: `log-${Date.now()}`, text: newLog }, ...prev].slice(0, 50));
      counter++;
    }, 8500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Premium Insights Bento */}
      <div className="panel p-6 relative overflow-hidden group hover:border-white/20 transition-all duration-300">
        <div className="absolute top-0 right-0 w-32 h-32 bg-plasma/20 rounded-full blur-[40px] -mr-16 -mt-16 z-0 group-hover:bg-plasma/30 transition-all duration-700 delay-100"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-neon/10 rounded-full blur-[40px] -ml-16 -mb-16 z-0 group-hover:bg-neon/20 transition-all duration-700"></div>
        
        <h3 className="font-black text-[13px] uppercase tracking-widest flex items-center gap-2 mb-4 text-white z-10 relative drop-shadow-md">
          <div className="p-1.5 bg-plasma/20 rounded-lg text-plasma border border-plasma/30">
            <Lightbulb size={16} strokeWidth={2.5} />
          </div>
          Live Intelligence
        </h3>
        
        <div className={`transition-all duration-700 min-h-[90px] flex items-center ${insightFade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'} z-10 relative`}>
          <p className="text-[14px] text-white/90 leading-relaxed font-medium bg-black/40 backdrop-blur-xl p-5 rounded-2xl border border-white/10 shadow-inner">
            {INSIGHTS_POOL[currentInsightIndex]}
          </p>
        </div>
        
        <div className="flex gap-2 justify-start mt-5 z-10 relative pl-1">
          {INSIGHTS_POOL.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 rounded-full transition-all duration-500 shadow-inner border border-white/5 ${idx === currentInsightIndex ? 'w-8 bg-gradient-to-r from-plasma to-neon shadow-[0_0_10px_rgba(143,0,255,0.5)]' : 'w-2 bg-white/10'}`}
            />
          ))}
        </div>
      </div>

      {/* Terminal Bento */}
      <div className="panel p-6 flex-1 flex flex-col min-h-[250px] bg-[#020205] hover:border-white/20 transition-all duration-300 relative group overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_4px] opacity-20 pointer-events-none"></div>

        <h3 className="font-black text-[13px] uppercase tracking-widest flex items-center gap-2 mb-5 text-zinc-400 z-10 pb-4 border-b border-white/10">
          <TerminalSquare size={16} />
          System Action Log
        </h3>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar font-mono text-[11px] pr-3 flex flex-col z-10">
          <AnimatePresence>
            {logs.map((log, index) => {
              let logColor = 'text-white/60';
              if (log.text.includes('🚨')) logColor = 'text-alert font-bold';
              if (log.text.includes('✅')) logColor = 'text-safe/90';
              if (log.text.includes('🤖')) logColor = 'text-plasma/90';
              if (log.text.includes('📊')) logColor = 'text-neon/90';

              return (
                <motion.div 
                  key={log.id} 
                  initial={{ opacity: 0, x: -20, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: 'auto' }}
                  exit={{ opacity: 0, scale: 0.9, height: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className={`flex gap-3 border-l-2 pl-3 mb-3.5 ${
                    index === 0 ? 'border-plasma opacity-100 shadow-[inset_2px_0px_10px_rgba(143,0,255,0.2)] bg-plasma/5 py-1' : 'border-white/5 opacity-60'
                  }`}
                >
                  <span className={`${logColor} tracking-wide leading-tight break-words`} dangerouslySetInnerHTML={{__html: log.text.replace(/\[(.*?)\]/, '<span class="text-white/30 mr-2">[$1]</span>')}}></span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
