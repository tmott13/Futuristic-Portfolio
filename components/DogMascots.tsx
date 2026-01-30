
import React, { useState } from 'react';
import { imageService } from '../services/imageService';

interface DogUnit {
  url: string;
  role: string;
  name: string;
  id: string;
  metrics: { efficiency: string; loyalty: string };
}

interface DogState {
  currentUrl: string;
  hasError: boolean;
  isGenerating: boolean;
  isQuotaExceeded: boolean;
  errorMessage?: string;
}

const DogMascots: React.FC = () => {
  const [dogStates, setDogStates] = useState<Record<string, DogState>>({
    'UNIT_01': { currentUrl: 'rocky.jpg', hasError: false, isGenerating: false, isQuotaExceeded: false },
    'UNIT_02': { currentUrl: 'hershey.jpg', hasError: false, isGenerating: false, isQuotaExceeded: false }
  });

  const dogs: DogUnit[] = [
    { 
      url: 'rocky.jpg', 
      role: "Chief Security Officer", 
      name: "Rocky", 
      id: "UNIT_01",
      metrics: { efficiency: "100%", loyalty: "MAX" }
    },
    { 
      url: 'hershey.jpg', 
      role: "Emotional Support Lead", 
      name: "Hershey", 
      id: "UNIT_02",
      metrics: { efficiency: "98.5%", loyalty: "MAX" }
    }
  ];

  const handleImageError = (id: string) => {
    setDogStates(prev => ({
      ...prev,
      [id]: { ...prev[id], hasError: true }
    }));
  };

  const handleGenerateMascot = async (dog: DogUnit) => {
    setDogStates(prev => ({
      ...prev,
      [dog.id]: { ...prev[dog.id], isGenerating: true, isQuotaExceeded: false, hasError: false }
    }));

    const result = await imageService.generateDog(dog.name, dog.role);

    if (result.url) {
      setDogStates(prev => ({
        ...prev,
        [dog.id]: { 
          currentUrl: result.url!, 
          hasError: false, 
          isGenerating: false,
          isQuotaExceeded: false
        }
      }));
    } else {
      setDogStates(prev => ({
        ...prev,
        [dog.id]: { 
          ...prev[dog.id], 
          isGenerating: false,
          isQuotaExceeded: !!result.isQuotaExceeded,
          hasError: true,
          errorMessage: result.error
        }
      }));
    }
  };

  return (
    <div className="py-20 bg-white/[0.02] border-y border-white/5 backdrop-blur-3xl relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 via-transparent to-blue-500/5 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-500 text-[10px] font-mono mb-4 uppercase tracking-[0.3em]">
            Security_Protocol_Active
          </div>
          {/* Substantial padding to ensure long italic slants aren't cut */}
          <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tight mb-4 pr-16 overflow-visible">Canine Deployment Units{'\u00A0'}</h2>
          <p className="text-slate-400 font-light max-w-xl mx-auto">
            Operational success is maintained by our elite local security and morale optimization specialists.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {dogs.map((dog) => {
            const state = dogStates[dog.id];
            return (
              <div key={dog.id} className="group relative bg-[#030014] border border-white/10 rounded-[3rem] p-8 overflow-hidden hover:border-pink-500/50 transition-all duration-500 shadow-2xl">
                <div className="flex flex-col items-center gap-8">
                  <div className="relative w-48 h-48">
                    <div className="absolute -inset-4 bg-gradient-to-tr from-pink-500 to-blue-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <div className="relative w-full h-full rounded-full border-2 border-white/10 p-1 bg-black overflow-hidden group-hover:border-pink-500/50 transition-colors flex items-center justify-center">
                      {state.isGenerating ? (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 animate-pulse">
                          <div className="w-8 h-8 border-2 border-pink-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                          <span className="text-[8px] font-mono text-pink-500">SYNTHESIZING...</span>
                        </div>
                      ) : state.isQuotaExceeded ? (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900/50 p-6 text-center">
                          <span className="text-[10px] font-mono text-red-500 mb-2 font-bold uppercase">QUOTA_LIMIT</span>
                          <p className="text-[8px] text-slate-500 leading-tight mb-2">Daily generation limit reached.</p>
                          <button 
                            onClick={() => handleGenerateMascot(dog)}
                            className="px-3 py-1 bg-pink-500/20 border border-pink-500 text-pink-500 font-bold text-[8px] font-mono rounded-full hover:bg-pink-500 hover:text-black transition-colors"
                          >
                            RETRY_UPLINK
                          </button>
                        </div>
                      ) : state.hasError ? (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900/50 p-4 text-center">
                          <span className="text-[10px] font-mono text-red-500 mb-2 animate-pulse">SIGNAL_LOST</span>
                          <button 
                            onClick={() => handleGenerateMascot(dog)}
                            className="px-4 py-2 bg-pink-500 text-black font-black text-[9px] font-mono rounded-full hover:scale-105 transition-transform"
                          >
                            RECONSTRUCT_ASSET
                          </button>
                        </div>
                      ) : (
                        <img 
                          src={state.currentUrl} 
                          alt={dog.name} 
                          className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-700"
                          onError={() => handleImageError(dog.id)}
                        />
                      )}
                    </div>
                    {/* Unit Label Overlay */}
                    <div className="absolute bottom-0 right-0 px-3 py-1 bg-pink-500 text-black font-black text-[9px] font-mono rounded-lg shadow-lg rotate-12 group-hover:rotate-0 transition-transform">
                      {dog.id}
                    </div>
                  </div>

                  <div className="text-center">
                    {/* pr-12 to dog name */}
                    <h3 className="text-3xl font-black text-white mb-1 group-hover:text-pink-400 transition-colors italic tracking-tight uppercase pr-12 overflow-visible">{dog.name}{'\u00A0'}</h3>
                    <p className="text-blue-400 font-mono text-[11px] uppercase tracking-widest mb-6">{dog.role}</p>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/5 text-[9px] font-mono text-slate-400 uppercase tracking-tighter">
                        Efficiency: <span className="text-pink-500">{dog.metrics.efficiency}</span>
                      </div>
                      <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/5 text-[9px] font-mono text-slate-400 uppercase tracking-tighter">
                        Loyalty: <span className="text-blue-500">{dog.metrics.loyalty}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative scan line */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-pink-500 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-y-[400px] transition-all duration-[3000ms] pointer-events-none"></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DogMascots;
