
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PROJECTS, EDUCATION } from './constants';
import SkillsChart from './components/SkillsChart';
import ExperienceTimeline from './components/ExperienceTimeline';
import LogoShowcase from './components/LogoShowcase';
import DogMascots from './components/DogMascots';
import ContactForm from './components/ContactForm';
import PhilosophyLog from './components/PhilosophyLog';
import AiAssistant from './components/AiAssistant';
import HobbiesSection from './components/HobbiesSection';
import { imageService } from './services/imageService';

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const WebsiteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
);

const SectionHeader: React.FC<{ 
  title: string; 
  subtitle: string; 
  number: string; 
  align?: 'left' | 'center' 
}> = ({ title, subtitle, number, align = 'center' }) => (
  <div className={`relative mb-20 flex flex-col ${align === 'center' ? 'items-center text-center' : 'items-start text-left'}`}>
    {/* Background Trace Number */}
    <div className={`absolute -top-10 ${align === 'center' ? 'left-1/2 -translate-x-1/2' : 'left-0'} font-mono text-8xl font-black text-white/[0.02] select-none pointer-events-none tracking-tighter`}>
      {number}
    </div>
    
    {/* Corner Brackets */}
    <div className={`relative ${align === 'center' ? 'px-12' : 'pr-12'}`}>
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-pink-500/50"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-blue-500/50"></div>
      
      <div className="inline-block px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-slate-500 text-[9px] font-mono mb-3 tracking-[0.4em] backdrop-blur-sm">
        <span className="animate-pulse mr-2 text-pink-500/80">●</span> {subtitle}
      </div>
      
      {/* Balanced padding to ensure centering remains true while protecting clipped italic tails */}
      <h2 className={`text-4xl md:text-5xl font-black text-white italic tracking-tight leading-none relative overflow-visible ${align === 'center' ? 'px-4 md:px-8' : 'pr-20'}`}>
        {title.split(' ').map((word, i, arr) => {
          const isGradient = i % 2 !== 0;
          const isLast = i === arr.length - 1;
          return (
            <span 
              key={i} 
              className={`inline-block ${isGradient ? 'text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 pr-8' : 'pl-4'} ${!isLast ? 'mr-2' : ''}`}
            >
              {word}
            </span>
          );
        })}
        {'\u00A0'}
        {/* Underline Decoration */}
        <div className={`mt-3 h-0.5 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent ${align === 'left' ? 'w-1/2' : 'w-full'}`}></div>
      </h2>
    </div>
  </div>
);

const Footer: React.FC = () => (
  <footer className="bg-black/80 border-t border-purple-900/50 py-16 mt-20 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 to-transparent pointer-events-none"></div>
    <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
      <div className="flex flex-col items-center gap-10">
        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="https://github.com/tmott" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-pink-400 transition-all duration-300 shadow-lg hover:shadow-pink-500/20"
          >
            <GitHubIcon />
          </a>
          <a 
            href="https://linkedin.com/in/tanyamott" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-purple-400 transition-all duration-300 shadow-lg hover:shadow-purple-500/20"
          >
            <LinkedInIcon />
          </a>
          <a 
            href="https://www.tanyamott.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-blue-400 transition-all duration-300 shadow-lg hover:shadow-blue-500/20"
          >
            <WebsiteIcon />
          </a>
        </div>
        <p className="text-slate-500 text-sm font-mono tracking-tight">
          © {new Date().getFullYear()} <span className="text-pink-500 font-bold">Tanya Mott</span>. <span className="opacity-50">Operational Success Confirmed.</span>
        </p>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [isLogoLoading, setIsLogoLoading] = useState(false);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [isLogoQuotaExceeded, setIsLogoQuotaExceeded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const profileImageSrc = "./me.jpg";

  const generateLogo = async () => {
    setIsLogoLoading(true);
    setLogoError(null);
    setIsLogoQuotaExceeded(false);
    const result = await imageService.generateLogo("Tanya Mott");
    if (result.url) {
      setLogoUrl(result.url);
    } else {
      setLogoError(result.error || "Generation failed");
      setIsLogoQuotaExceeded(!!result.isQuotaExceeded);
    }
    setIsLogoLoading(false);
  };

  useEffect(() => {
    generateLogo();
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({
      x: (e.clientX / window.innerWidth) - 0.5,
      y: (e.clientY / window.innerHeight) - 0.5
    });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen relative">
      <style>{`
        @keyframes drift {
          0% { transform: translate(0, 0) scale(1) rotate(0deg); }
          50% { transform: translate(40px, -40px) scale(1.08) rotate(3deg); }
          100% { transform: translate(0, 0) scale(1) rotate(0deg); }
        }
        @keyframes color-cycle {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }
        .animate-nebula {
          animation: drift 45s ease-in-out infinite, color-cycle 150s linear infinite;
        }
        @keyframes scan-background {
            0% { transform: translateY(-100vh); opacity: 0; }
            5% { opacity: 0.3; }
            95% { opacity: 0.3; }
            100% { transform: translateY(100vh); opacity: 0; }
        }
        .bg-scanner {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 4px;
            background: linear-gradient(to right, transparent, var(--accent-blue), var(--accent-pink), var(--accent-blue), transparent);
            filter: blur(4px);
            z-index: -5;
            pointer-events: none;
            animation: scan-background 25s linear infinite;
        }
        @keyframes glitch {
          0% { transform: translate(0) }
          20% { transform: translate(-2px, 2px) }
          40% { transform: translate(-2px, -2px) }
          60% { transform: translate(2px, 2px) }
          80% { transform: translate(2px, -2px) }
          100% { transform: translate(0) }
        }
        .hover-glitch:hover {
          animation: glitch 0.3s cubic-bezier(.25,.46,.45,.94) both infinite;
        }
      `}</style>

      {/* Interactive Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-20">
        <div className="bg-scanner"></div>
        
        {/* Dynamic Cursor Spotlight - Reactive Glow */}
        <div 
          className="absolute w-[1200px] h-[1200px] bg-blue-500/5 blur-[200px] rounded-full transition-transform duration-1000 ease-out"
          style={{ 
            left: '0', 
            top: '0', 
            transform: `translate(calc(${(mousePos.x + 0.5) * 100}vw - 600px), calc(${(mousePos.y + 0.5) * 100}vh - 600px))`
          }}
        ></div>

        {/* Parallax Nebula Layers */}
        <div 
          className="absolute top-[-30%] left-[-25%] w-[90%] h-[90%] bg-pink-600/5 blur-[250px] rounded-full animate-nebula opacity-40"
          style={{ transform: `translate(${mousePos.x * -150}px, ${mousePos.y * -150}px)` }}
        ></div>
        <div 
          className="absolute bottom-[-25%] right-[-25%] w-[80%] h-[80%] bg-blue-600/5 blur-[220px] rounded-full animate-nebula opacity-40"
          style={{ 
            animationDelay: '-20s',
            transform: `translate(${mousePos.x * 120}px, ${mousePos.y * 120}px)` 
          }}
        ></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="max-w-7xl mx-auto px-4 relative flex flex-col items-center">
          <div className="mb-20 relative group">
            <div className="absolute -inset-16 bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 rounded-[5rem] blur-[100px] opacity-20 animate-pulse group-hover:opacity-40 transition-opacity"></div>
            <div className="relative w-72 h-72 md:w-[400px] md:h-[400px] p-[5px] rounded-[5rem] bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 shadow-[0_0_100px_rgba(236,72,153,0.12)] overflow-hidden transition-transform duration-1000 group-hover:scale-[1.03]">
              {isLogoLoading ? (
                <div className="w-full h-full bg-[#030014] rounded-[5rem] flex items-center justify-center">
                  <div className="w-20 h-20 border-3 border-pink-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                </div>
              ) : logoUrl ? (
                <img src={logoUrl} alt="Tanya Mott Logo" className="w-full h-full object-cover rounded-[4.8rem] bg-[#030014]" />
              ) : (
                <div className="w-full h-full bg-gradient-to-tr from-pink-600 to-purple-600 rounded-[4.8rem] flex items-center justify-center font-black text-8xl text-white">T</div>
              )}
            </div>
          </div>

          <div className="mb-10 flex flex-wrap justify-center gap-4">
             <div className="px-8 py-3 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-400 text-[10px] font-mono tracking-[0.4em] backdrop-blur-2xl shadow-[0_0_30px_rgba(236,72,153,0.08)]">
               Senior Software Engineer
             </div>
             <div className="hidden md:flex items-center gap-3 px-8 py-3 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[9px] font-mono uppercase tracking-[0.3em] backdrop-blur-2xl">
               <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.8)] animate-pulse"></span>
               System_v.3.0_Operational
             </div>
          </div>
          
          {/* Centered with symmetric pl/pr. Reduced margin between names while keeping pl/pr for slant protection. */}
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight italic leading-none drop-shadow-3xl hover-glitch cursor-default overflow-visible text-center w-full max-w-5xl mx-auto flex justify-center items-center whitespace-nowrap">
            <span className="inline-block pl-8">Tanya</span>
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 pr-12 md:pr-16 ml-3 md:ml-4">Mott</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-20 leading-relaxed font-light drop-shadow-2xl opacity-90 tracking-tight">
            Architecting high-performance reactive systems and orchestrating complex fintech ecosystems with full-stack precision.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <button 
              onClick={() => scrollToSection('ecosystem')}
              className="w-full sm:w-auto px-16 py-6 bg-white text-black font-black rounded-full hover:bg-pink-100 transition-all shadow-[0_20px_60px_rgba(255,255,255,0.1)] transform hover:-translate-y-2 text-center uppercase tracking-[0.3em] text-xs"
            >
              System Portfolio
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto px-16 py-6 bg-black/60 text-white font-black rounded-full border border-purple-500/40 backdrop-blur-3xl hover:bg-purple-900/40 transition-all transform hover:-translate-y-2 text-center uppercase tracking-[0.3em] text-xs"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* Brand Identity Management Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-5xl mx-auto px-4">
          <LogoShowcase 
            name="Tanya Mott" 
            logoUrl={logoUrl} 
            isLoading={isLogoLoading} 
            onGenerate={generateLogo}
            error={logoError}
            isQuotaExceeded={isLogoQuotaExceeded}
          />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 relative overflow-hidden z-10">
        <div className="max-w-4xl mx-auto px-4">
          <SectionHeader 
            title="Engineering Philosophy" 
            subtitle="Architectural Axioms" 
            number="01" 
          />
          <PhilosophyLog />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative overflow-hidden scroll-mt-32 z-10">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader 
            title="Professional Profile" 
            subtitle="Kernel History" 
            number="02" 
            align="left"
          />
          
          <div className="flex flex-col gap-32">
            <div className="grid lg:grid-cols-5 gap-24 items-center">
              <div className="lg:col-span-3">
                <p className="text-slate-400 mb-10 leading-relaxed text-2xl font-light tracking-tight">
                  Senior Software Engineer specializing in full-stack enterprise ecosystems, with a deep expertise in the Angular framework (v5 through 18). I bridge the gap between legacy .NET architectures and modern reactive frontends.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { title: 'Reactive Systems (RxJS/NgRx)', color: 'text-pink-400' },
                    { title: 'Fintech & Logistics APIs', color: 'text-purple-400' },
                    { title: 'Full-Stack .NET & Angular', color: 'text-blue-400' },
                    { title: 'Architectural Standards', color: 'text-indigo-400' }
                  ].map(item => (
                    <div key={item.title} className="p-6 rounded-[2rem] bg-white/[0.04] border border-white/10 flex items-center gap-6 hover:border-white/20 hover:bg-white/[0.08] transition-all cursor-default backdrop-blur-3xl shadow-xl">
                      <div className={`w-4 h-4 rounded-full bg-current ${item.color} shadow-[0_0_15px_rgba(255,255,255,0.3)]`}></div>
                      <span className="text-slate-200 font-bold tracking-tight text-sm">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="lg:col-span-2 relative group">
                <div className="absolute -inset-8 bg-gradient-to-tr from-pink-500/20 via-purple-500/20 to-blue-500/20 rounded-[4rem] blur-[60px] opacity-30 group-hover:opacity-60 transition-opacity"></div>
                <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 group-hover:border-pink-500/40 transition-all duration-1000 shadow-3xl">
                  <img 
                    src={profileImageSrc} 
                    alt="Tanya Mott" 
                    className="w-full h-full object-cover transition-all duration-1000 scale-105 group-hover:scale-100 grayscale group-hover:grayscale-0"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=800&auto=format&fit=crop";
                    }}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#010008] via-transparent to-transparent opacity-80"></div>
                  <div className="absolute top-8 left-8 px-4 py-2 bg-black/80 backdrop-blur-3xl rounded-full border border-pink-500/30 text-[10px] text-pink-400 font-mono tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-all transform -translate-y-4 group-hover:translate-y-0 uppercase">
                    ID: TANYA_MOTT
                  </div>
                  <div className="absolute bottom-8 right-8 px-4 py-2 bg-black/80 backdrop-blur-3xl rounded-full border border-blue-500/30 text-[10px] text-blue-400 font-mono tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 uppercase">
                    LOC: ARIZONA
                  </div>
                </div>
              </div>
            </div>

            <SkillsChart />
          </div>
        </div>
      </section>

      {/* Technical Ecosystem Section */}
      <section id="ecosystem" className="py-32 scroll-mt-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 relative">
          <SectionHeader 
            title="Technical Ecosystem" 
            subtitle="Core Contributions" 
            number="03" 
          />
          
          <div className="grid md:grid-cols-3 gap-12">
            {PROJECTS.map((project) => (
              <div key={project.id} className="group relative bg-white/[0.02] backdrop-blur-[40px] border border-white/5 rounded-[3rem] overflow-hidden hover:border-pink-500/30 transition-all duration-700 flex flex-col hover:shadow-[0_0_80px_rgba(236,72,153,0.1)]">
                <div className="h-64 overflow-hidden relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 opacity-50 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#010008] via-transparent to-transparent opacity-90"></div>
                </div>
                <div className="p-10 flex-1 flex flex-col relative">
                  {/* Balanced spacing for project titles */}
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white group-hover:text-pink-400 transition-colors tracking-tight italic pr-12 overflow-visible">
                    {project.title.split(' ').map((word, i, arr) => (
                      <span key={i} className={i !== arr.length - 1 ? 'mr-1.5' : ''}>{word}</span>
                    ))}
                    {'\u00A0'}
                  </h3>
                  <p className="text-slate-400 text-lg mb-8 leading-relaxed font-light">{project.description}</p>
                  
                  <div className="mb-8">
                    <p className="text-[11px] uppercase font-mono tracking-[0.4em] text-pink-500/80 mb-4 font-black">Protocol Metrics</p>
                    <div className="flex flex-wrap gap-3">
                      {project.challenges.map(challenge => (
                        <span key={challenge} className="text-[10px] font-mono px-4 py-2 bg-pink-500/10 text-pink-400 rounded-xl border border-pink-500/20 shadow-md">
                          {challenge}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 mt-auto pt-8 border-t border-white/5">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[9px] uppercase font-mono tracking-[0.2em] px-4 py-2 bg-white/5 text-slate-400 rounded-full border border-white/10 group-hover:border-white/20 transition-colors">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <HobbiesSection />

      {/* Mascot Section */}
      <DogMascots />

      {/* Experience Section */}
      <section id="experience" className="py-32 scroll-mt-32 relative z-10">
        <div className="max-w-5xl mx-auto px-4">
          <SectionHeader 
            title="Professional Timeline" 
            subtitle="Operational History" 
            number="04" 
          />
          <ExperienceTimeline />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-4 relative overflow-hidden scroll-mt-32 z-10">
        <div className="max-w-7xl mx-auto relative group">
          <SectionHeader 
            title="Initiate Collaboration" 
            subtitle="Secure Uplink" 
            number="05" 
          />
          <div className="relative bg-black/60 backdrop-blur-[80px] border border-white/10 rounded-[4rem] p-12 md:p-24 overflow-hidden shadow-[0_0_150px_rgba(0,0,0,0.6)]">
            <div className="grid lg:grid-cols-2 gap-24 items-start">
              <div>
                <p className="text-slate-400 mb-12 text-2xl font-light leading-relaxed tracking-tight">
                  I'm currently focused on engineering excellence at MyCarrier, but I'm always open to discussing architectural innovations and industry-leading patterns.
                </p>
                <div className="flex items-center gap-6 px-10 py-6 bg-white/[0.03] border border-white/10 rounded-full text-slate-300 backdrop-blur-3xl w-fit font-mono text-[10px] tracking-[0.4em] uppercase">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.7)]"></span>
                  STATUS: OPS_FOCUSED
                </div>
              </div>
              <div className="relative">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <AiAssistant />
    </div>
  );
};

export default App;
