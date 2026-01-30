
import React from 'react';
import { EXPERIENCES } from '../constants';

const ExperienceTimeline: React.FC = () => {
  return (
    <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[1px] before:bg-gradient-to-b before:from-transparent before:via-pink-500/50 before:to-transparent">
      {EXPERIENCES.map((exp, index) => (
        <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
          {/* Icon/Node */}
          <div className="flex items-center justify-center w-12 h-12 rounded-full border border-pink-500/30 bg-[#030014] text-xl shadow-[0_0_15px_rgba(236,72,153,0.2)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-transform group-hover:scale-110 z-10">
            <span className="drop-shadow-[0_0_8px_rgba(236,72,153,0.8)]">{exp.icon}</span>
          </div>
          {/* Card */}
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-8 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl transition-all hover:bg-white/10 hover:border-pink-500/30">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div className="font-bold text-xl text-white tracking-tight">{exp.role}</div>
              <time className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20">{exp.period}</time>
            </div>
            <div className="text-purple-400 font-bold text-sm mb-4 tracking-widest uppercase">{exp.company}</div>
            <ul className="text-slate-400 text-sm space-y-3">
              {exp.description.map((item, i) => (
                <li key={i} className="flex gap-3">
                    <span className="text-pink-500 mt-1">•</span>
                    <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExperienceTimeline;
