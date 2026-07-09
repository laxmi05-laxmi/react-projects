import React, { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission animation
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* CENTERED HEADING & SUBTITLE */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-[fadeIn_1s_ease-out]">
          <h2 className="text-base font-semibold text-amber-500 uppercase tracking-widest mb-2">
            Get In Touch
          </h2>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Contact With Us
          </h1>
          <p className="text-slate-400 text-lg">
            Have questions about our premium projects? Reach out today, and let's start building your legacy.
          </p>
        </div>

        {/* MODERN SPLIT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: INFO BLOCKS */}
          <div className="lg:col-span-5 space-y-6 animate-[slideUp_1s_ease-out]">
            <div className="p-6 bg-slate-950/40 rounded-2xl border border-white/10 hover:border-amber-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold">Our Office Location</h4>
                  <p className="text-slate-400 text-sm mt-1">742 Evergreen Terrace, Luxury District, NY</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-950/40 rounded-2xl border border-white/10 hover:border-amber-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold">Call Us Directly</h4>
                  <p className="text-slate-400 text-sm mt-1">+1 (555) 234-5678</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-950/40 rounded-2xl border border-white/10 hover:border-amber-500/30 transition-all group">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L22 8m-9 5a2 2 0 01-2 0L3 8m0 11h18a2 2 0 002-2V7a2 2 0 00-2-2H3a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-bold">Email Support</h4>
                  <p className="text-slate-400 text-sm mt-1">contact@estateco.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: ANIMATED CONTACT FORM */}
          <div className="lg:col-span-7 bg-slate-950/50 border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden animate-[slideUp_1.2s_ease-out]">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* NAME INPUT */}
              <div className="relative group">
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-500 outline-none transition-all focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 peer"
                  placeholder="Your Full Name"
                />
              </div>

              {/* EMAIL INPUT */}
              <div className="relative group">
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-500 outline-none transition-all focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 peer"
                  placeholder="Your Email Address"
                />
              </div>

              {/* MESSAGE BOX */}
              <div className="relative group">
                <textarea 
                  rows="5" 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-slate-500 outline-none transition-all focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10 resize-none"
                  placeholder="Write your message here..."
                />
              </div>

              {/* SUBMIT MESSAGE BUTTON WITH ANIMATION STATES */}
              <button 
                type="submit"
                disabled={isSubmitted}
                className={`w-full py-4 rounded-xl font-bold tracking-wide transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 overflow-hidden shadow-lg ${
                  isSubmitted 
                    ? 'bg-emerald-500 text-white cursor-default' 
                    : 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-amber-500/10 hover:shadow-amber-500/25 hover:-translate-y-0.5'
                }`}
              >
                {isSubmitted ? (
                  <>
                    <svg className="w-5 h-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    Message Sent Successfully!
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}