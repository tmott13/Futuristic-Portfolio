
import React from 'react';
import { HOBBIES } from '../constants';

const HobbiesSection: React.FC = () => {
  return (
    <div className="py-24 relative overflow-hidden">
      {/* Kinetic Background Text */}
      <div className="absolute top-1/2 left-0 w-full font-mono text-[20vw] font-black text-white/[0.01] uppercase select-none pointer-events-none -translate-y-1/2 whitespace-nowrap">
        Background Processes // Background Processes // Background Processes
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center mb-24 text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-mono mb-6 uppercase tracking-[0.4em] backdrop-blur-md">
            System_Idle_Protocols
          </div>
          {/* Reduced spacing between 'Background' and 'Processes' */}
          <h2 className="text-3xl md:text-5xl font-black text-white italic tracking-tight mb-6 leading-none px-4 md:px-8 overflow-visible flex items-center justify-center">
            <span className="mr-3 md:mr-4">Background</span> 
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 pr-12 md:pr-16">Processes</span>{'\u00A0'}
          </h2>
          <p className="text-slate-400 font-light max-w-xl mx-auto text-xl leading-relaxed">
            Optimizing human hardware through creative hobbies and high-stamina off-duty activities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOBBIES.map((hobby, idx) => (
            <div 
              key={idx} 
              className="group relative bg-[#030014]/50 backdrop-blur-xl border border-white/5 rounded-[3rem] p-10 hover:border-blue-500/40 transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-2xl"
            >
              {/* Decorative scanline inside the card */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
                 <div className="w-full h-px bg-blue-500/20 animate-scan absolute top-0 left-0"></div>
              </div>

              <div className="flex flex-col h-full relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-4xl mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500">
                   <span className="drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">{hobby.icon}</span>
                </div>
                
                {/* Word spacing for individual hobby titles */}
                <h3 className="text-xl font-bold text-white mb-4 tracking-tight group-hover:text-blue-400 transition-colors uppercase italic pr-8 overflow-visible">
                  {hobby.name.split(' ').map((word, i, arr) => (
                    <span key={i} className={i !== arr.length - 1 ? 'mr-1.5' : ''}>{word}</span>
                  ))}
                  {'\u00A0'}
                </h3>
                <p className="text-slate-400 text-base font-light leading-relaxed mb-10 flex-1">
                  {hobby.description}
                </p>

                <div className="space-y-4 pt-8 border-t border-white/5">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{hobby.metric.label}</span>
                    <span className="text-[11px] font-mono text-blue-400 font-bold tracking-widest">{hobby.metric.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-1000 ease-out delay-300" 
                      style={{ width: `${hobby.metric.value}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="absolute top-10 right-10 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                <span className="text-[9px] font-mono text-blue-500/50 uppercase tracking-widest">Idle</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HobbiesSection;
