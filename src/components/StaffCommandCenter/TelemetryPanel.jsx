import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function TelemetryPanel() {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Generate initial history
    const initialData = [];
    const now = new Date();
    for (let i = 20; i >= 0; i--) {
       initialData.push({
          time: new Date(now.getTime() - i * 5000).toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }),
          load: 40 + Math.random() * 20 + (Math.sin(i / 2) * 10),
          anomalies: Math.random() > 0.8 ? Math.random() * 10 : 0
       });
    }
    setData(initialData);

    const interval = setInterval(() => {
      setData(currentData => {
         const newData = [...currentData.slice(1)];
         newData.push({
            time: new Date().toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }),
            load: 40 + Math.random() * 20 + (Math.sin(Date.now() / 10000) * 10),
            anomalies: Math.random() > 0.85 ? Math.random() * 15 : 0
         });
         return newData;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="panel p-6 flex flex-col flex-1 min-h-[300px] relative overflow-hidden group">
      <div className="flex justify-between items-start mb-6 z-10">
        <div>
          <h2 className="font-display font-medium text-lg tracking-widest text-white/90">SYSTEM TELEMETRY</h2>
          <p className="font-mono text-xs text-white/40 mt-1 uppercase">Network & Crowd Load</p>
        </div>
        <div className="flex gap-4 font-mono text-xs text-right">
           <div>
              <div className="text-white/40 mb-1">PEAK</div>
              <div className="text-plasma drop-shadow-glow-secondary">87.4%</div>
           </div>
           <div>
              <div className="text-white/40 mb-1">STABLE</div>
              <div className="text-neon drop-shadow-glow-primary">SYS_OK</div>
           </div>
        </div>
      </div>

      <div className="flex-1 w-full relative z-0 min-h-[200px] mt-2 mb-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 15, right: 10, left: -20, bottom: 10 }}>
            <defs>
              <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#00F0FF" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorAnomalies" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF003C" stopOpacity={0.6}/>
                <stop offset="95%" stopColor="#FF003C" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="time" stroke="rgba(255,255,255,0.1)" tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontFamily: 'monospace'}} tickMargin={10} minTickGap={30} />
            <YAxis stroke="rgba(255,255,255,0.1)" tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontFamily: 'monospace'}} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(0, 240, 255, 0.2)', borderRadius: '8px', backdropFilter: 'blur(10px)' }}
              itemStyle={{ color: '#00F0FF', fontFamily: 'monospace', fontSize: '12px' }}
              labelStyle={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace', fontSize: '10px', marginBottom: '4px' }}
            />
            <Area type="monotone" dataKey="load" stroke="#00F0FF" strokeWidth={2} fillOpacity={1} fill="url(#colorLoad)" animationDuration={500} />
            <Area type="monotone" dataKey="anomalies" stroke="#FF003C" strokeWidth={1} fillOpacity={1} fill="url(#colorAnomalies)" animationDuration={500} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/10 rounded-tl-xl pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-white/10 rounded-tr-xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-white/10 rounded-bl-xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/10 rounded-br-xl pointer-events-none"></div>
    </div>
  );
}
