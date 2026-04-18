import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RadarMap({ zones }) {
  // We'll generate random dots to look like people/nodes on the radar.
  const [nodes, setNodes] = useState([]);
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    // Generate initial random dots
    const generateNodes = () => {
      const newNodes = [];
      const sectors = ['A', 'B', 'C', 'D'];
      for (let i = 0; i < 40; i++) {
        // Random angle and distance from center
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 45; // up to 45% of the radius
        const intensity = Math.random();
        
        let colorClass = 'bg-safe';
        let riskLabel = 'Nominal';
        let density = Math.floor(intensity * 100);
        
        if (intensity > 0.8) {
          colorClass = 'bg-alert';
          riskLabel = 'CRITICAL';
        } else if (intensity > 0.5) {
          colorClass = 'bg-warning';
          riskLabel = 'ELEVATED';
        } else if (intensity > 0.3) {
          colorClass = 'bg-neon';
          riskLabel = 'STABLE';
        }

        // Determine sector based on angle
        let sectorIndex = Math.floor(((angle + Math.PI) / (Math.PI * 2)) * 4) % 4;

        newNodes.push({
          id: i,
          name: `Unit ${i+100}-${sectors[sectorIndex]}`,
          x: 50 + radius * Math.cos(angle),
          y: 50 + radius * Math.sin(angle),
          colorClass,
          intensity,
          density,
          riskLabel
        });
      }
      return newNodes;
    };
    
    setNodes(generateNodes());

    // Periodically update some nodes to simulate movement
    const interval = setInterval(() => {
      setNodes(current => current.map(node => {
        if (Math.random() > 0.7) {
          const jitterX = (Math.random() - 0.5) * 2;
          const jitterY = (Math.random() - 0.5) * 2;
          return {
             ...node,
             x: Math.max(5, Math.min(95, node.x + jitterX)),
             y: Math.max(5, Math.min(95, node.y + jitterY))
          };
        }
        return node;
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="panel flex items-center justify-center relative overflow-visible w-full py-12 pb-16 px-4">
       <div className="absolute top-6 left-6 z-10">
          <h2 className="font-display font-medium text-lg tracking-widest text-white/90">LIVE RADAR</h2>
          <p className="font-mono text-xs text-neon tracking-widest mt-1 uppercase animate-pulse">Scanning Sector 7G</p>
       </div>

       <div className="flex-1 w-full max-w-[500px] aspect-square mx-auto overflow-visible relative flex items-center justify-center mt-10">
         <div className="radar-core shadow-core w-full h-full mx-auto">
            {/* Sector Labels */}
          <div className="absolute -top-6 font-mono text-xs text-white/30 tracking-widest">SECTOR A</div>
          <div className="absolute -right-12 font-mono text-xs text-white/30 tracking-widest rotate-90">SECTOR B</div>
          <div className="absolute -bottom-6 font-mono text-xs text-white/30 tracking-widest">SECTOR C</div>
          <div className="absolute -left-12 font-mono text-xs text-white/30 tracking-widest -rotate-90">SECTOR D</div>

          {/* Radar Rings */}
          <div className="radar-ring w-[100%] h-[100%]"></div>
          <div className="radar-ring w-[75%] h-[75%]"></div>
          <div className="radar-ring w-[50%] h-[50%]"></div>
          <div className="radar-ring w-[25%] h-[25%]"></div>
          
          {/* Crosshairs */}
          <div className="absolute w-[1px] h-full bg-neon/20"></div>
          <div className="absolute h-[1px] w-full bg-neon/20"></div>

          {/* Sweeper */}
          <div className="radar-sweep animate-sweep pointer-events-none"></div>
          
          {/* Map Nodes */}
          {nodes.map(node => (
             <motion.div
               key={node.id}
               animate={{ left: `${node.x}%`, top: `${node.y}%` }}
               transition={{ type: "spring", stiffness: 50, damping: 20 }}
               className={`absolute w-2 h-2 rounded-full ${node.colorClass} shadow-[0_0_8px_currentColor] cursor-crosshair z-20 hover:scale-150 transition-transform`}
               style={{ transform: 'translate(-50%, -50%)' }}
               onMouseEnter={() => setHoveredNode(node)}
               onMouseLeave={() => setHoveredNode(null)}
             />
          ))}

          {/* Tooltip */}
          <AnimatePresence>
            {hoveredNode && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                style={{ left: `${hoveredNode.x}%`, top: `${hoveredNode.y}%`, transform: 'translate(10px, -50%)' }}
                className="absolute z-50 pointer-events-none ml-3"
              >
                <div className="bg-black/80 backdrop-blur-md border border-white/10 p-2 rounded-md font-mono text-[10px] w-32 shadow-xl">
                   <div className="text-white mb-1 font-bold">{hoveredNode.name}</div>
                   <div className="flex justify-between text-white/60">
                     <span>Density:</span>
                     <span className="text-white">{hoveredNode.density}%</span>
                   </div>
                   <div className="flex justify-between text-white/60">
                     <span>Risk:</span>
                     <span className={`text-${hoveredNode.colorClass.split('-')[1]} font-bold`}>{hoveredNode.riskLabel}</span>
                   </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

            {/* Core Pulse */}
            <div className="absolute w-4 h-4 rounded-full bg-plasma shadow-glow-secondary flex items-center justify-center animate-ping-slow pointer-events-none"></div>
         </div>
       </div>

       {/* Map overlay elements */}
       <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-10 pointer-events-none">
           <div className="flex items-center gap-2 text-xs font-mono text-white/50">
               <span className="w-2 h-2 rounded-full bg-alert shadow-glow-critical"></span> High Density
           </div>
           <div className="flex items-center gap-2 text-xs font-mono text-white/50">
               <span className="w-2 h-2 rounded-full bg-neon shadow-glow-primary"></span> Nominal
           </div>
       </div>
    </div>
  );
}
