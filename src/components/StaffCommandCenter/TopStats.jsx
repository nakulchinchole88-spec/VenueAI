import { AlertTriangle, AlertCircle, ShieldCheck, Users } from 'lucide-react';

export default function TopStats({ critical, warning, safe }) {
  // Simulating an overall static total for now, could also be prop-driven.
  const totalFormat = "78.4";

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
      {/* Critical Bento */}
      <div className="panel p-6 flex items-center justify-between border-alert/30 hover:border-alert/60 hover:shadow-[0_0_30px_rgba(255,0,60,0.15)] transition-all duration-500 transform hover:-translate-y-1 relative group h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-alert/5 to-transparent z-0"></div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-alert/20 rounded-full blur-[30px] translate-x-1/3 -translate-y-1/3 group-hover:bg-alert/30 transition-all z-0"></div>

        <div className="z-10 flex flex-col gap-1">
          <p className="text-[11px] text-alert/80 font-bold uppercase tracking-widest flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-alert animate-ping-slow"></span>
            Critical Zones
          </p>
          <div className="text-4xl font-black text-white tracking-tighter">
            {critical}
          </div>
        </div>

        <div className="p-3.5 bg-alert/10 border border-alert/20 rounded-2xl text-alert z-10 shadow-[0_0_15px_rgba(255,0,60,0.3)] backdrop-blur-md">
          <AlertTriangle size={26} strokeWidth={2.5} />
        </div>
      </div>

      {/* Warning Bento */}
      <div className="panel p-6 flex items-center justify-between border-warning/30 hover:border-warning/60 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] transition-all duration-500 transform hover:-translate-y-1 relative group h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-warning/5 to-transparent z-0"></div>
        <div className="absolute top-0 right-0 w-24 h-24 bg-warning/15 rounded-full blur-[30px] translate-x-1/3 -translate-y-1/3 group-hover:bg-warning/25 transition-all z-0"></div>

        <div className="z-10 flex flex-col gap-1">
          <p className="text-[11px] text-warning/80 font-bold uppercase tracking-widest flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-warning"></span>
            Warning Zones
          </p>
          <div className="text-4xl font-black text-white tracking-tighter">
            {warning}
          </div>
        </div>

        <div className="p-3.5 bg-warning/10 border border-warning/20 rounded-2xl text-warning z-10 shadow-[0_0_15px_rgba(245,158,11,0.3)] backdrop-blur-md">
          <AlertCircle size={26} strokeWidth={2.5} />
        </div>
      </div>

      {/* Safe Bento */}
      <div className="panel p-6 flex items-center justify-between border-safe/30 hover:border-safe/60 hover:shadow-[0_0_30px_rgba(0,255,163,0.1)] transition-all duration-500 transform hover:-translate-y-1 relative group h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-safe/5 to-transparent z-0"></div>

        <div className="z-10 flex flex-col gap-1">
          <p className="text-[11px] text-safe/80 font-bold uppercase tracking-widest flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-safe"></span>
            Safe Zones
          </p>
          <div className="text-4xl font-black text-white tracking-tighter">
            {safe}
          </div>
        </div>

        <div className="p-3.5 bg-safe/10 border border-safe/20 rounded-2xl text-safe z-10 shadow-[0_0_15px_rgba(0,255,163,0.3)] backdrop-blur-md">
          <ShieldCheck size={26} strokeWidth={2.5} />
        </div>
      </div>

      {/* Total Bento */}
      <div className="panel p-6 flex items-center justify-between border-plasma/30 hover:border-plasma/60 hover:shadow-[0_0_30px_rgba(143,0,255,0.15)] transition-all duration-500 transform hover:-translate-y-1 relative group h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-plasma/5 to-transparent z-0"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-plasma/15 rounded-full blur-[40px] translate-x-1/4 translate-y-1/4 group-hover:bg-plasma/25 transition-all z-0"></div>

        <div className="z-10 flex flex-col gap-1">
          <p className="text-[11px] text-plasma/80 font-bold uppercase tracking-widest flex items-center gap-1.5">
            Overall Attendance
          </p>
          <div className="text-4xl font-black text-white tracking-tighter flex items-end gap-1">
            {totalFormat}<span className="text-xl text-white/50 pb-1">k</span>
          </div>
        </div>

        <div className="p-3.5 bg-plasma/10 border border-plasma/20 rounded-2xl text-plasma z-10 shadow-[0_0_15px_rgba(143,0,255,0.3)] backdrop-blur-md">
          <Users size={26} strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
}
