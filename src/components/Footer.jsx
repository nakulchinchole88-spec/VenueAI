import { Bot, ShieldCheck, Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full mt-auto py-6 px-4 max-w-7xl mx-auto flex flex-col items-center">
      {/* Glowing Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-electric-purple/50 to-transparent mb-6 neon-glow"></div>
      
      <div className="flex flex-col md:flex-row justify-between items-center w-full text-sm text-text-secondary gap-4">
        <div className="flex items-center gap-2 font-medium">
          <span>🏟️</span> VenueAI - Built for PromptWars Hackathon
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 glass-panel rounded-full text-xs">
            <Bot size={14} className="text-electric-purple" /> Gemini Powered
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 glass-panel rounded-full text-xs">
            <ShieldCheck size={14} className="text-cyan-blue" /> AI Secured
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 glass-panel rounded-full text-xs">
            <Zap size={14} className="text-neon-green" /> Real-Time Intelligence
          </div>
        </div>
        
        <div className="text-xs text-electric-purple/60 font-mono">
          Powered by Google Gemini AI + Google AI Studio
        </div>
      </div>
    </footer>
  );
}
