import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, Send, ChevronRight } from 'lucide-react';
import { GEMINI_API_KEY } from '../../App';

const SYSTEM_PROMPT = `You are a VenueAI Spatial Intelligence Operator. Reply in a concise, cyberpunk, military AI tone. Keep responses under 2 sentences. Use CAPS for emphasis on locations.`;

// Custom Typewriter Effect Component
const TypewriterMessage = ({ text, onComplete }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const intervalId = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(intervalId);
        if (onComplete) onComplete();
      }
    }, 15); // ms per character
    return () => clearInterval(intervalId);
  }, [text, onComplete]);

  return (
    <span className="whitespace-pre-wrap leading-relaxed tracking-wide">
      {displayedText}
      {displayedText.length < text.length && <span className="inline-block w-1.5 h-3 ml-0.5 bg-current animate-pulse"></span>}
    </span>
  );
};

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "TERMINAL ACTIVE. NODE SYNCHRONIZED.\nHOW CAN I DIRECT YOUR OPERATIONS?", isBot: true, fail: false, typed: true }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  // Smooth scroll - fires when typing starts or message finishes
  useEffect(() => {
    const timeout = setTimeout(() => {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 100);
    return () => clearTimeout(timeout);
  }, [messages, isTyping]);

  const handleSend = async (overrideText = null) => {
    const textToSubmit = overrideText || input;
    if (!textToSubmit.trim()) return;
    
    setMessages(prev => [...prev, { id: Date.now(), text: textToSubmit, isBot: false }]);
    setInput("");
    setIsTyping(true);

    try {
      if (GEMINI_API_KEY === "YOUR_API_KEY_HERE") {
         setTimeout(() => {
            setMessages(prev => [...prev, { id: Date.now()+1, text: "API UNAVAILABLE. DEFAULT DIRECTIVE: PROCEED TO GATE B FOR RAPID INGRESS.", isBot: true, fail: true }]);
            setIsTyping(false);
         }, 1400); // realistic delay even for failure
         return;
      }

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: SYSTEM_PROMPT + "\n\nUser: " + textToSubmit }] }],
          generationConfig: { temperature: 0.7 }
        })
      });
      const data = await res.json();
      const reply = data.candidates[0].content.parts[0].text;
      
      // Add realistic delay for processing simulation
      setTimeout(() => {
        setMessages(prev => [...prev, { id: Date.now()+1, text: reply, isBot: true }]);
        setIsTyping(false);
      }, 700);

    } catch(e) {
      setTimeout(() => {
        setMessages(prev => [...prev, { id: Date.now()+1, text: "FATAL ERROR. COMMS SEVERED.", isBot: true, fail: true }]);
        setIsTyping(false);
      }, 700);
    }
  };

  const suggestions = [
    "LOCATE NEAREST EXIT", "QUEUE STATUS FOR FOOD L1", "REQUEST MAIN GATE CAPACITY"
  ];

  return (
    <div className="flex flex-col h-full panel filter drop-shadow-2xl overflow-hidden relative border border-white/5 bg-void/50">
      {/* HEADER */}
      <div className="p-6 border-b border-white/5 bg-black/60 flex items-center justify-between z-10 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 border border-neon/50 bg-neon/10 rounded-md flex items-center justify-center text-neon shadow-[0_0_20px_rgba(0,240,255,0.2)]">
            <Bot size={24} className="animate-pulse" />
          </div>
          <div>
            <h2 className="font-mono text-sm tracking-[0.3em] text-white">EXTERNAL COMMS LINK</h2>
            <div className="font-mono text-[10px] text-safe flex items-center gap-2 mt-1">
               SECURE // ENCRYPTED
               <span className="w-1.5 h-1.5 rounded-full bg-safe animate-ping"></span>
            </div>
          </div>
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto p-8 z-10 custom-scrollbar font-mono text-xs md:text-sm relative space-y-8 min-h-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-50 z-[-1] pointer-events-none"></div>
        
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div 
              key={m.id}
              initial={{ opacity: 0, x: m.isBot ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex flex-col w-full ${m.isBot ? 'items-start' : 'items-end'}`}
            >
              {m.isBot ? (
                <div className={`max-w-[85%] ${m.fail ? 'text-alert' : 'text-neon'} drop-shadow-[0_0_8px_currentColor]`}>
                  <div className="text-[10px] opacity-70 mb-1.5 tracking-widest">&gt; SYSTEM RESPONSE</div>
                  {m.fail && <span className="bg-alert/20 px-2 border border-alert/50 mb-1 text-[10px]">ERR_API_MISSING</span>}
                  <div className="bg-transparent border-l-2 border-currentColor pl-4 py-2 bg-gradient-to-r from-currentColor/10 to-transparent">
                     {m.typed ? m.text : <TypewriterMessage text={m.text} onComplete={() => {
                        setMessages(curr => curr.map(oldM => oldM.id === m.id ? {...oldM, typed: true} : oldM));
                        // Re-scroll when typing finishes
                        setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
                     }}/>}
                  </div>
                </div>
              ) : (
                <div className="max-w-[75%]">
                  <div className="text-[10px] text-white/50 mb-1.5 text-right tracking-widest">FIELD OPERATIVE &lt;</div>
                  <div className="bg-white/5 border border-white/10 text-white rounded-md p-4 leading-relaxed backdrop-blur-md">
                    {m.text}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-neon flex gap-3 items-center pl-4 font-mono text-sm pb-4">
             &gt; COMPILING PROTOCOL
             <span className="w-2 h-4 bg-neon inline-block animate-pulse"></span>
          </motion.div>
        )}
        <div ref={endRef} className="h-4 w-full shrink-0" />
      </div>

      {/* INPUT AREA */}
      <div className="p-4 border-t border-white/5 bg-black/60 z-10 backdrop-blur-md shrink-0">
        <div className="flex gap-2 mb-4 overflow-x-auto custom-scrollbar pb-2">
          {suggestions.map((s, i) => (
            <button key={i} onClick={() => handleSend(s)} className="flex-shrink-0 px-4 py-2 border border-white/10 rounded text-[10px] font-mono text-white/50 hover:text-white hover:border-plasma hover:bg-plasma/10 hover:shadow-[0_0_10px_rgba(143,0,255,0.3)] transition-all flex items-center gap-2">
               <ChevronRight size={12} className="text-plasma" /> {s}
            </button>
          ))}
        </div>
        
        <div className="flex bg-void border border-white/10 rounded-lg p-2 focus-within:border-neon focus-within:shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all">
          <div className="text-neon font-mono font-bold flex items-center px-4">&gt;</div>
          <input 
            type="text" 
            className="flex-1 bg-transparent border-none text-white font-mono placeholder-white/20 focus:outline-none" 
            placeholder="AWAITING INPUT COMMAND..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
          />
          <button onClick={() => handleSend()} className="px-6 py-3 bg-neon/10 text-neon font-mono text-xs hover:bg-neon hover:text-black hover:shadow-[0_0_15px_#00F0FF] transition-all rounded-md font-bold uppercase tracking-widest">
            Execute
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
