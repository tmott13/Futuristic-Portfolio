
import React, { useState } from 'react';

interface LogoShowcaseProps {
  name: string;
  logoUrl: string | null;
  isLoading: boolean;
  onGenerate: () => void;
  error?: string | null;
  isQuotaExceeded?: boolean;
}

const LogoShowcase: React.FC<LogoShowcaseProps> = ({ name, logoUrl, isLoading, onGenerate, error, isQuotaExceeded }) => {
  return (
    <div className="bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20 border border-white/10 rounded-[3rem] p-10 md:p-16 backdrop-blur-2xl relative overflow-hidden group">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-pink-500 rounded-tl-3xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-blue-500 rounded-br-3xl opacity-50 group-hover:opacity-100 transition-opacity"></div>

      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 relative z-10">
        <div className="w-64 h-64 md:w-80 md:h-80 relative shrink-0">
          <div className="absolute -inset-6 bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 rounded-[3rem] blur opacity-30 animate-pulse"></div>
          <div className="relative w-full h-full p-[3px] rounded-[3rem] bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 shadow-2xl">
            {isLoading ? (
              <div className="w-full h-full bg-[#030014] rounded-[3rem] flex flex-col items-center justify-center animate-pulse border border-white/5">
                <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <span className="text-pink-500 text-xs font-mono tracking-tighter uppercase">Initializing...</span>
              </div>
            ) : isQuotaExceeded ? (
              <div className="w-full h-full bg-[#030014] rounded-[3rem] border border-red-500/50 flex flex-col items-center justify-center p-6 text-center">
                <svg className="w-10 h-10 text-red-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-red-500 text-[10px] font-mono font-bold mb-2">QUOTA_EXHAUSTED</span>
                <p className="text-slate-500 text-[10px] leading-tight mb-4">You have exceeded your Gemini API free tier limits.</p>
                <a 
                  href="https://ai.google.dev/gemini-api/docs/billing" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[9px] font-mono text-blue-400 hover:underline"
                >
                  UPGRADE_PLAN
                </a>
              </div>
            ) : logoUrl ? (
              <img 
                src={logoUrl} 
                alt="Generated Logo" 
                className="w-full h-full object-cover rounded-[2.8rem] border border-white/10 shadow-2xl shadow-purple-500/20 transition-transform duration-500 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="w-full h-full bg-[#030014] rounded-[3rem] border border-white/5 flex items-center justify-center">
                <span className="text-slate-500 text-sm font-mono">NO_SIGNAL</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="text-center lg:text-left flex-1">
          <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-mono mb-4">VISUAL_AI_CORE_02</div>
          {/* Increased pr to 16 */}
          <h3 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-tight uppercase italic pr-16 overflow-visible">Neural Brand Identity{'\u00A0'}</h3>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed font-light max-w-2xl">
            My portfolio features a dedicated <span className="text-pink-400 font-bold">Multimodal Pipeline</span> utilizing <strong>Gemini 2.5 Flash Image</strong>. 
            This brandmark is synthetically generated to reflect a futuristic engineering aesthetic.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button 
              onClick={onGenerate}
              disabled={isLoading}
              className="group relative flex items-center gap-3 px-10 py-5 bg-white/5 hover:bg-white/10 disabled:opacity-50 text-white rounded-full text-sm font-bold transition-all border border-white/10 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-blue-500/10 opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <svg className={`w-5 h-5 text-pink-500 ${isLoading ? 'animate-spin' : ''}`} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9-9 9 9 0 0 1 9 9Z"/><path d="m9 12 2 2 4-4"/>
              </svg>
              <span className="relative z-10">RE-SEQUENCE BRAND IDENTITY</span>
            </button>
            
            {isQuotaExceeded && (
              <p className="text-[10px] font-mono text-red-400 max-w-[200px] leading-tight self-center">
                Warning: Rate limit or daily quota reached for this API key.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoShowcase;
