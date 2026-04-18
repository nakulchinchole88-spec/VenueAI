import { useState, useEffect } from 'react';
import { AlertCircle, MapPin, Clock, Users, CloudSun, Target } from 'lucide-react';

const ALERTS_POOL = [
  { text: "Gate A overcrowded - use Gate B or C", type: 'red' },
  { text: "Food Court L1 busy - Level 2 has shorter queues", type: 'amber' },
  { text: "Section P restrooms now available", type: 'green' },
  { text: "Medical team deployed near Gate D", type: 'amber' },
  { text: "Merchandise stall at South Entry 50% off", type: 'green' },
  { text: "Parking P1 is full, please navigate to P2", type: 'red' },
  { text: "Halftime approaching. Expect queues at L1 Food", type: 'amber' },
  { text: "VIP Lounge is now serving dinner", type: 'green' }
];

export default function LiveVenueInfo() {
  const [waitTimes, setWaitTimes] = useState([
    { id: 'gateA', name: '🚪 Gate A North', fill: 92, statusText: '45 min wait', color: 'alert' },
    { id: 'gateB', name: '🚪 Gate B South', fill: 34, statusText: '5 min wait', color: 'safe' },
    { id: 'foodL1', name: '🍔 Food Court L1', fill: 78, statusText: '25 min wait', color: 'warning' },
    { id: 'restroomC', name: '🚻 Restroom C', fill: 85, statusText: '30 min wait', color: 'alert' },
    { id: 'parking1', name: '🚗 Parking P1', fill: 45, statusText: '10 min wait', color: 'safe' }
  ]);

  const [alerts, setAlerts] = useState(ALERTS_POOL.slice(0, 3));

  useEffect(() => {
    const interval = setInterval(() => {
      setWaitTimes(prev => prev.map(item => {
        const diff = Math.floor(Math.random() * 21) - 10;
        let newFill = Math.max(10, Math.min(98, item.fill + diff));
        
        let newColor = 'safe';
        let statusText = '5 min wait';
        if (newFill > 80) {
           newColor = 'alert';
           statusText = `${Math.floor(newFill/2)} min wait`;
        } else if (newFill > 60) {
           newColor = 'warning';
           statusText = `${Math.floor(newFill/3)} min wait`;
        } else {
           statusText = `${Math.max(2, Math.floor(newFill/6))} min wait`;
        }

        return { ...item, fill: newFill, color: newColor, statusText };
      }));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let index = 3;
    const interval = setInterval(() => {
      setAlerts(prev => {
        const nextAlert = ALERTS_POOL[index % ALERTS_POOL.length];
        index++;
        return [nextAlert, prev[0], prev[1]];
      });
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-6 h-full mt-2 lg:mt-16">
      
      {/* Match Info Bento Card */}
      <div className="panel p-6 flex flex-col gap-4 relative group hover:border-white/20 transition-all duration-300">
        <div className="absolute top-0 right-0 w-40 h-40 bg-neon/20 rounded-full blur-[40px] -mr-10 -mt-10 group-hover:bg-neon/30 transition-colors duration-500"></div>
        <div className="flex justify-between items-start z-10">
          <div>
            <h3 className="font-black text-xl flex items-center gap-3 drop-shadow-md">
              🏏 India vs Australia
            </h3>
            <p className="text-sm text-white/50 font-medium flex items-center gap-1.5 mt-2 opacity-80">
              <MapPin size={14} className="text-neon" /> Narendra Modi Stadium
            </p>
          </div>
          <div className="px-3 py-1 bg-alert/10 border border-alert/30 text-alert text-[10px] font-black tracking-widest rounded-full animate-pulse shadow-[0_0_15px_rgba(255,0,60,0.3)]">
            LIVE
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mt-3 z-10">
          <div className="bg-black/20 backdrop-blur-md p-3 rounded-2xl border border-white/5 flex flex-col gap-1">
            <div className="text-[10px] font-bold text-white/50 uppercase tracking-wider flex items-center gap-1.5"><CloudSun size={12} className="text-warning" />Weather</div>
            <div className="font-bold text-[15px] text-white">28°C, Clear</div>
          </div>
          <div className="bg-black/20 backdrop-blur-md p-3 rounded-2xl border border-white/5 flex flex-col gap-1">
            <div className="text-[10px] font-bold text-white/50 uppercase tracking-wider flex items-center gap-1.5"><Users size={12} className="text-plasma" />Attendance</div>
            <div className="font-bold text-[15px] text-white">78,432 <span className="text-[10px] font-normal text-white/50">/ 80k</span></div>
          </div>
        </div>
      </div>

      {/* Live Wait Times Bento Card */}
      <div className="panel p-6 flex flex-col gap-5 flex-1 hover:border-white/20 transition-all duration-300">
        <h3 className="font-bold flex items-center gap-2 text-sm tracking-wide uppercase text-white/80">
          <Clock size={16} className="text-plasma drop-shadow-glow-secondary" />
          Live Wait Times
        </h3>
        
        <div className="flex flex-col justify-between h-full gap-4">
          {waitTimes.map((zone, idx) => (
            <div key={zone.id} className="flex flex-col gap-2 relative group">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-white/90 flex items-center gap-1">
                  {zone.name}
                </span>
                <span className={`text-${zone.color} font-bold tracking-wide`}>{zone.statusText}</span>
              </div>
              <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                <div 
                  className={`h-full bg-${zone.color} transition-all duration-700 ease-out relative`}
                  style={{ width: `${zone.fill}%` }}
                >
                  {/* Glossy overlay on bar */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent"></div>
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iMiIgaGVpZ2h0PSI0IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz4KPC9zdmc+')] opacity-30"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Venue Alerts Bento */}
      <div className="panel p-6 min-h-[160px] flex flex-col justify-center">
        <h3 className="font-bold flex items-center gap-2 text-sm uppercase tracking-wide text-white/80 mb-4">
          <Target size={16} className="text-warning drop-shadow-glow-secondary" />
          Venue Alerts
        </h3>
        
        <div className="flex flex-col gap-3 relative h-[100px] overflow-hidden">
          {alerts.map((alert, i) => {
            const isLatest = i === 0;
            const colors = {
              'red': 'border-alert/50 bg-alert/10 text-white shadow-[0_0_15px_rgba(255,0,60,0.15)]',
              'amber': 'border-warning/50 bg-warning/10 text-white shadow-[0_0_15px_rgba(245,158,11,0.15)]',
              'green': 'border-safe/50 bg-safe/10 text-white shadow-[0_0_15px_rgba(0,255,163,0.15)]'
            };
            
            return (
              <div 
                key={i + alert.text} 
                className={`absolute w-full text-[12px] font-medium px-4 py-3 border-l-4 ${colors[alert.type]} rounded-r-xl backdrop-blur-sm transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]`}
                style={{ 
                  transform: `translateY(${i * 48}px) scale(${1 - i * 0.05})`,
                  opacity: 1 - i * 0.3,
                  zIndex: 3 - i
                }}
              >
                {alert.text}
              </div>
            );
          })}
          
          <div className="absolute bottom-0 w-full h-8 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none"></div>
        </div>
      </div>

    </div>
  );
}
