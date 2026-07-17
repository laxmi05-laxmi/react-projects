import React from 'react';

export default function TrippyFooter() {
  const versionHistory = [
    { version: "v2.4.0-beta", status: "Stable Deployment", color: "text-emerald-400" },
    { version: "v2.3.1", status: "Legacy Patch", color: "text-slate-500" },
    { version: "v2.0.0", status: "Archived Rollout", color: "text-slate-500" }
  ];

  return (
    <footer className="w-full bg-slate-950 border-t border-purple-500/10 pt-12 pb-6 px-4 sm:px-8 lg:px-16 relative overflow-hidden">
      
      {/* BACKGROUND GLOW: Subtle trippy ambient gradient backing blur */}
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gradient-to-tr from-fuchsia-600/5 via-purple-600/0 to-cyan-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-10 w-48 h-48 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto space-y-8 relative z-10">
        
        {/* MAIN UTILITY MATRIX GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* COLUMN 1: TRIPPY PROJECT CHANGE LOG METRICS */}
          <div className="space-y-3">
            <h3 className="text-xs font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 uppercase">
              Project Changes
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed max-w-xs">
              Continuous live integration pipelines delivering core ecosystem infrastructure restructuring and localized theme modifiers daily.
            </p>
            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-fuchsia-400 bg-fuchsia-950/40 border border-fuchsia-900/30 px-2 py-0.5 rounded-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-400 animate-ping" />
                Refactored UI Core Assets
              </span>
            </div>
          </div>

          {/* COLUMN 2: REAL-TIME ENGINE STATUS TELEMETRY */}
          <div className="space-y-3">
            <h3 className="text-xs font-black tracking-widest text-slate-200 uppercase">
              System Status
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-800/60 p-2 rounded-xl">
                <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-xs shadow-emerald-400/50" />
                <div className="text-[11px]">
                  <p className="text-slate-200 font-bold leading-none">All Systems Nominal</p>
                  <p className="text-[9px] text-slate-500 mt-0.5">API Edge Uptime: 99.98%</p>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 font-mono">Cluster Location: Asia-East (Batangas Hub)</p>
            </div>
          </div>

          {/* COLUMN 3: LEGAL REPOSITORY & LICENSE PARADIGMS */}
          <div className="space-y-3">
            <h3 className="text-xs font-black tracking-widest text-slate-200 uppercase">
              Licensing Rules
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Distributed under the open-source <span className="text-amber-400 font-mono font-bold">MIT Protocol Architecture</span>. Commercial usage allowed with explicit dependency attribution.
            </p>
            <a href="#" className="text-[10px] text-cyan-400 hover:text-white underline transition-colors duration-300 block w-fit font-semibold tracking-wider uppercase">
              Review License Terms
            </a>
          </div>

          {/* COLUMN 4: COMMUNITY DISTRIBUTION MATRIX (ALL VERSIONS) */}
          <div className="space-y-3">
            <h3 className="text-xs font-black tracking-widest text-slate-200 uppercase">
              Community Versions
            </h3>
            <div className="divide-y divide-slate-900 border-b border-slate-900">
              {versionHistory.map((item, idx) => (
                <div key={idx} className="py-1.5 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-slate-300 font-bold hover:text-cyan-400 transition-colors duration-300 cursor-pointer">
                    {item.version}
                  </span>
                  <span className={`${item.color} text-[10px]`}>{item.status}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* BOTTOM REVOLUTION STRIP DIVISIONAL ELEMENT */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo element wrapper alignment */}
          <div className="flex items-center gap-2 group cursor-pointer select-none">
            <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-fuchsia-600 to-cyan-400 p-[1px] transition-transform duration-500 group-hover:rotate-6">
              <div className="w-full h-full bg-slate-950 rounded-[5px] flex items-center justify-center text-[10px] font-black text-white">
                NW
              </div>
            </div>
            <span className="text-xs font-black text-slate-400 tracking-widest uppercase font-mono transition-colors duration-300 group-hover:text-white">
              Neon<span className="text-cyan-400">Wave</span> Labs
            </span>
          </div>

          {/* Legal global claim text */}
          <p className="text-[10px] font-mono text-slate-500 text-center sm:text-right">
            © 2026 NeonWave Engineering. Global Community Led Project.
          </p>

        </div>

      </div>
    </footer>
  );
}