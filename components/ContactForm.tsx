
import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-12 animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        {/* Added pr-8 inside the gradient span */}
        <h3 className="text-xl font-black mb-3 font-mono uppercase tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-blue-400 italic pr-8 overflow-visible">Transmission Successful</h3>
        <p className="text-slate-400 font-light text-center text-base max-w-sm">Your message has been encrypted and routed to the destination successfully.</p>
        <button 
          onClick={() => setStatus('idle')}
          className="mt-8 text-xs font-mono text-pink-500 hover:text-pink-400 underline underline-offset-4"
        >
          SEND_ANOTHER_MESSAGE
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 w-full mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 px-4 block">Identifier_Tag</label>
          <input
            required
            id="name"
            type="text"
            placeholder="Full Name"
            value={formState.name}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-base text-white placeholder-slate-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/30 transition-all backdrop-blur-sm"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 px-4 block">Comms_Link</label>
          <input
            required
            id="email"
            type="email"
            placeholder="Email Address"
            value={formState.email}
            onChange={handleChange}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-base text-white placeholder-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all backdrop-blur-sm"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label htmlFor="subject" className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 px-4 block">Packet_Header</label>
        <input
          required
          id="subject"
          type="text"
          placeholder="Subject"
          value={formState.subject}
          onChange={handleChange}
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-base text-white placeholder-slate-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all backdrop-blur-sm"
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="message" className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500 px-4 block">Message_Payload</label>
        <textarea
          required
          id="message"
          rows={5}
          placeholder="How can we build the future together?"
          value={formState.message}
          onChange={handleChange}
          className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] px-6 py-4 text-base text-white placeholder-slate-600 focus:outline-none focus:border-pink-500/50 focus:ring-1 focus:ring-pink-500/30 transition-all backdrop-blur-sm resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="group relative w-full py-5 bg-white text-black font-black text-lg rounded-full overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:hover:scale-100 mt-4"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
        <span className="relative z-10 flex items-center justify-center gap-3">
          {status === 'sending' ? (
            <>
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              ENCRYPTING...
            </>
          ) : (
            <>
              SEND_TRANSMISSION
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </>
          )}
        </span>
      </button>
    </form>
  );
};

export default ContactForm;
