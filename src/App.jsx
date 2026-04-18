import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroHeader from './components/HeroHeader';
import AttendeeMode from './components/AttendeeMode/AttendeeMode';
import StaffCommandCenter from './components/StaffCommandCenter/StaffCommandCenter';

export const GEMINI_API_KEY = "YOUR_API_KEY_HERE";

export const INITIAL_ZONES = [
  { id: 'Z-01', name: "NORTH GATE A", type: "ENTRY", value: 96 },
  { id: 'Z-02', name: "SOUTH GATE B", type: "ENTRY", value: 41 },
  { id: 'Z-03', name: "EAST GATE C", type: "ENTRY", value: 74 },
  { id: 'Z-04', name: "WEST GATE D", type: "ENTRY", value: 50 },
  { id: 'Z-05', name: "FOOD COURT L1", type: "COMM", value: 82 },
  { id: 'Z-06', name: "FOOD COURT L2", type: "COMM", value: 36 },
  { id: 'Z-07', name: "RESTROOM BLK-A", type: "FACIL", value: 88 },
  { id: 'Z-08', name: "RESTROOM BLK-B", type: "FACIL", value: 34 },
];

function App() {
  const [activeMode, setActiveMode] = useState('staff');
  const [booting, setBooting] = useState(true);
  const [bootStep, setBootStep] = useState(0);

  const BOOT_STAGES = [
    "Initializing VenueAI Core...",
    "Syncing Nodes...",
    "Q-Sync Engaged"
  ];

  // Simulated futuristic loading screen
  useEffect(() => {
    const stepTimer1 = setTimeout(() => setBootStep(1), 800);
    const stepTimer2 = setTimeout(() => setBootStep(2), 1600);
    const finishTimer = setTimeout(() => setBooting(false), 2400);
    return () => {
      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      clearTimeout(finishTimer);
    }
  }, []);

  if (booting) {
    return (
      <div className="h-screen w-screen bg-void flex flex-col items-center justify-center relative overflow-hidden">
        <div className="scanlines z-50"></div>
        <div className="absolute inset-0 bg-radial-gradient from-plasma/5 to-transparent pointer-events-none"></div>

        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "circOut" }}
          className="relative w-40 h-40 flex items-center justify-center mb-8"
        >
          <div className="absolute inset-0 border-t-2 border-neon rounded-full animate-rotate-slow"></div>
          <div className="absolute inset-4 border-b-2 border-plasma rounded-full animate-rotate-slow" style={{ animationDirection: 'reverse', animationDuration: '10s' }}></div>
          <span className="text-6xl drop-shadow-glow-primary">🏟️</span>
        </motion.div>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5, duration: 0.8 }}
           className="text-center flex flex-col items-center"
        >
          <h1 className="font-display font-black text-4xl tracking-[0.3em] text-white uppercase mb-6">Venue<span className="text-neon">AI</span></h1>
          
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mb-4 relative drop-shadow-glow-primary">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-neon shadow-[0_0_10px_#00F0FF]"
              initial={{ width: "0%" }}
              animate={{ width: bootStep === 0 ? "33%" : bootStep === 1 ? "66%" : "100%" }}
              transition={{ ease: "linear", duration: 0.8 }}
            />
          </div>

          <div className="flex items-center gap-4 justify-center">
             <p className="font-mono text-xs text-neon tracking-[0.4em] uppercase animate-pulse">
               {BOOT_STAGES[bootStep]}
             </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col relative overflow-x-hidden font-sans text-white bg-void">
      <div className="scanlines"></div>
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] rounded-full bg-plasma/10 blur-[120px] mix-blend-screen animate-float"></div>
        <div className="absolute bottom-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-neon/10 blur-[100px] mix-blend-screen animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="flex-1 flex flex-col z-10 relative">
        <HeroHeader activeMode={activeMode} setActiveMode={setActiveMode} />
        
        <main className="flex-1 w-full max-w-[1800px] mx-auto p-4 sm:p-6 lg:p-8 flex flex-col relative">
          <AnimatePresence mode="wait">
            {activeMode === 'attendee' ? (
              <motion.div 
                key="attendee"
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                transition={{ duration: 0.4 }}
                className="w-full flex-1 flex flex-col"
              >
                <AttendeeMode />
              </motion.div>
            ) : (
              <motion.div 
                key="admin"
                initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                transition={{ duration: 0.4 }}
                className="w-full flex-1 flex flex-col"
              >
                <StaffCommandCenter />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

export default App
