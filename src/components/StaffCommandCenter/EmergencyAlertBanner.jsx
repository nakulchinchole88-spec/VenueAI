import { AlertTriangle, X } from 'lucide-react';

export default function EmergencyAlertBanner({ count, onDismiss }) {
  return (
    <div className="w-full relative overflow-hidden rounded-2xl animate-[fadeInDown_0.5s_ease-out] mb-2">
      {/* Animated warning stripes background */}
      <div className="absolute inset-0 bg-red-alert/20 border-2 border-red-alert/50"></div>
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wLDQwIEw0MCwwIEg0MCBWNDAiIGZpbGw9IiNmZmYiLz4KPC9zdmc+')] bg-[length:20px_20px] animate-[slide_1s_linear_infinite]"></div>
      
      <div className="relative z-10 backdrop-blur-md p-4 flex justify-between items-center shadow-[0_0_30px_rgba(244,63,94,0.3)]">
        <div className="flex flex-row items-center gap-4">
          <div className="p-3 bg-red-alert/20 rounded-xl text-red-alert border border-red-alert/40 shadow-inner">
            <AlertTriangle size={24} strokeWidth={2.5} className="animate-pulse" />
          </div>
          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-sm drop-shadow-md flex items-center gap-2">
              🚨 Critical Alert
            </h4>
            <p className="text-[13px] font-semibold text-red-100 mt-0.5 opacity-90 drop-shadow-sn leading-tight">
              {count} zones require immediate intervention. Redirect crowds immediately.
            </p>
          </div>
        </div>
        <button 
          onClick={onDismiss}
          className="p-2 rounded-lg bg-black/20 text-red-100 hover:bg-black/40 hover:text-white border border-transparent hover:border-white/10 transition-all focus:outline-none"
          aria-label="Dismiss alert"
        >
          <X size={20} />
        </button>
      </div>

      <style jsx>{`
        @keyframes slide {
          from { background-position: 0 0; }
          to { background-position: -20px 0; }
        }
      `}</style>
    </div>
  );
}
