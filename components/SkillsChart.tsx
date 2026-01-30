
import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { SKILLS } from '../constants';

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#030014]/95 backdrop-blur-2xl border border-pink-500/30 p-5 rounded-2xl shadow-2xl max-w-[300px] animate-in fade-in zoom-in duration-200 z-50">
        <div className="flex items-center justify-between mb-3">
          <span className="text-white font-bold font-mono text-sm tracking-tighter uppercase">{data.name}</span>
          <span className="text-pink-400 font-mono text-xs font-black bg-pink-500/10 px-2 py-0.5 rounded-full">{data.level}%</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden mb-4">
          <div 
            className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500" 
            style={{ width: `${data.level}%` }}
          ></div>
        </div>
        <p className="text-slate-300 text-[11px] leading-relaxed font-light">
          {data.description}
        </p>
      </div>
    );
  }
  return null;
};

const SkillsChart: React.FC = () => {
  const [activeBarIndex, setActiveBarIndex] = useState<number | null>(null);

  const data = SKILLS.map(s => ({
    name: s.name,
    level: s.level,
    category: s.category,
    description: s.description
  }));

  const getCategoryColor = (category: string, isActive: boolean) => {
    let baseColor = '';
    switch(category) {
      case 'Frontend': baseColor = '#ec4899'; break; // Pink
      case 'Backend': baseColor = '#8b5cf6'; break;  // Purple
      case 'DevOps': baseColor = '#3b82f6'; break;   // Blue
      case 'AI/ML': baseColor = '#6366f1'; break;    // Indigo
      default: baseColor = '#94a3b8';
    }
    
    if (activeBarIndex !== null && !isActive) {
      return `${baseColor}33`; 
    }
    return baseColor;
  };

  return (
    <div className="w-full h-[500px] md:h-[600px] mt-8 bg-[#0a0a1a]/40 p-4 md:p-10 rounded-[2.5rem] border border-white/5 backdrop-blur-2xl group relative overflow-visible shadow-2xl">
      {/* Decorative inner glow */}
      <div className="absolute inset-px rounded-[2.5rem] bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none"></div>
      
      {/* Background glow decoration */}
      <div className="absolute -top-10 -right-10 w-64 h-64 bg-pink-500/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4 relative z-10">
        <div>
          <h3 className="text-xl font-bold text-white font-mono tracking-tighter uppercase flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.8)] animate-pulse"></span>
              Core Systems Matrix
          </h3>
          <p className="text-slate-500 text-[10px] font-mono mt-1 uppercase tracking-widest">Skill Proficiency Analysis // v4.0</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
            {['Frontend', 'Backend', 'DevOps'].map(cat => (
                <div key={cat} className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-sm rotate-45 ${
                        cat === 'Frontend' ? 'bg-pink-500' : 
                        cat === 'Backend' ? 'bg-purple-500' : 'bg-blue-500'
                    }`}></div>
                    <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">{cat}</span>
                </div>
            ))}
        </div>
      </div>

      <div className="h-[calc(100%-100px)] w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 0, right: 40, left: 10, bottom: 0 }}
            onMouseMove={(state) => {
              // Fix: Added type check for activeTooltipIndex to handle potential string/number union from Recharts and match useState type
              if (typeof state.activeTooltipIndex === 'number') {
                setActiveBarIndex(state.activeTooltipIndex);
              } else {
                setActiveBarIndex(null);
              }
            }}
            onMouseLeave={() => setActiveBarIndex(null)}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis type="number" domain={[0, 100]} hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 500, fontFamily: 'JetBrains Mono' }} 
              width={140}
              axisLine={false}
              tickLine={false}
              interval={0}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.03)', radius: 8 }}
              content={<CustomTooltip />}
              offset={20}
              allowEscapeViewBox={{ x: false, y: true }}
            />
            <Bar 
              dataKey="level" 
              radius={[0, 10, 10, 0]} 
              barSize={12}
              animationDuration={2000}
              animationEasing="ease-in-out"
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={getCategoryColor(entry.category, activeBarIndex === index)} 
                  className="transition-all duration-500"
                  style={{
                    filter: activeBarIndex === index ? 'brightness(1.2) drop-shadow(0 0 12px currentColor)' : 'none',
                    cursor: 'pointer'
                  }}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Visual scanning line effect */}
      <div className="absolute left-0 bottom-0 w-full h-px bg-gradient-to-r from-transparent via-pink-500/20 to-transparent animate-[pulse_3s_infinite] pointer-events-none"></div>
    </div>
  );
};

export default SkillsChart;
