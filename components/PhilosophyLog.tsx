
import React from 'react';
import { PHILOSOPHY_LOGS } from '../constants';

const PhilosophyLog: React.FC = () => {
  return (
    <div className="bg-black/80 rounded-[2rem] border border-white/10 p-8 font-mono overflow-hidden relative group">
      <div className="absolute top-4 right-8 flex gap-2">
        <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
        <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
        <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
      </div>
      
      <div className="mb-6 pb-4 border-b border-white/5 flex items-center justify-between">
        <span className="text-xs text-slate-500 tracking-[0.3em] uppercase">Architecture_Manifesto.log</span>
        <span className="text-[10px] text-pink-500 animate-pulse">● LIVE_KERNEL</span>
      </div>

      <div className="space-y-4">
        {PHILOSOPHY_LOGS.map((log, i) => (
          <div key={i} className="flex gap-4 text-sm animate-in fade-in slide-in-from-left duration-700" style={{ animationDelay: `${i * 200}ms` }}>
            <span className="text-slate-600 shrink-0">[{log.timestamp}]</span>
            <span className={`shrink-0 font-bold ${
              log.level === 'CORE' ? 'text-blue-400' :
              log.level === 'TYPE' ? 'text-purple-400' :
              log.level === 'DATA' ? 'text-pink-400' : 'text-indigo-400'
            }`}>
              {log.level}
            </span>
            <span className="text-slate-300 italic">"{log.message}"</span>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2">
        <span className="text-blue-500 animate-pulse">></span>
        <div className="h-4 w-2 bg-blue-500/50 animate-pulse"></div>
        <span className="text-[10px] text-slate-500 uppercase tracking-widest ml-auto">End of Transmission</span>
      </div>
    </div>
  );
};

export default PhilosophyLog;
