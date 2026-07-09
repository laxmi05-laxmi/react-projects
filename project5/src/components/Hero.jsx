import React, { useState, useEffect } from 'react';

export default function HeroSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Changes navbar background depth when user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-900 font-sans">
      
      {/* BACKGROUND IMAGE WITH DARK OVERLAY */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-[subtle-zoom_20s_infinite_alternate]"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80')` 
        }}
      >
        {/* Gradients to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      </div>

      {/* --- STICKY TRANSPARENT NAVBAR --- */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-xl' : 'bg-transparent'
      } text-white`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold tracking-wider uppercase text-amber-500">
                Estate<span className="text-white font-light">Co</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 font-medium">
              <a href="#home" className="hover:text-amber-400 transition-colors">Home</a>
              <a href="#about" className="hover:text-amber-400 transition-colors">About</a>
              <a href="#projects" className="hover:text-amber-400 transition-colors">Projects</a>
              <a href="#testimonials" className="hover:text-amber-400 transition-colors">Testimonials</a>
            </div>

            {/* Desktop Sign Up Button */}
            <div className="hidden md:block">
              <button className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-6 py-2.5 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/20">
                Sign Up
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md hover:text-amber-400 hover:bg-white/10 focus:outline-none transition-colors"
              >
                {isOpen ? (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                ) : (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        <div className={`md:hidden transition-all duration-300 ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="px-6 pt-2 pb-6 space-y-3 bg-slate-950/95 backdrop-blur-lg border-b border-white/10">
            <a href="#home" onClick={() => setIsOpen(false)} className="block py-2 rounded-md font-medium hover:text-amber-400">Home</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block py-2 rounded-md font-medium hover:text-amber-400">About</a>
            <a href="#projects" onClick={() => setIsOpen(false)} className="block py-2 rounded-md font-medium hover:text-amber-400">Projects</a>
            <a href="#testimonials" onClick={() => setIsOpen(false)} className="block py-2 rounded-md font-medium hover:text-amber-400">Testimonials</a>
            <div className="pt-4 border-t border-white/10">
              <button className="w-full bg-amber-500 text-slate-950 font-semibold py-2.5 rounded-lg">Sign Up</button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- HERO CONTENT HERO --- */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 h-[calc(100vh-80px)] flex items-center">
        <div className="max-w-3xl text-white space-y-6">
          
          {/* Animated Accent Line / Tag */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 animate-[fadeIn_1s_ease-out]">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">Premium Real Estate</span>
          </div>

          {/* H1 Heading with Subtle Slide Up Animation */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight animate-[slideUp_1.2s_ease-out]">
            Explore homes that <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200">
              fit your dreams
            </span>
          </h1>

          {/* Subtext Paragraph */}
          <p className="text-lg sm:text-xl text-slate-300/90 font-light max-w-2xl leading-relaxed delay-200 animate-[slideUp_1.4s_ease-out]">
            Discover architectural masterpieces tailored to your legacy. Your journey toward luxury living, seamless design, and perfect spaces begins here.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 delay-300 animate-[slideUp_1.6s_ease-out]">
            {/* Projects Button */}
            <button className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-1 active:translate-y-0">
              View Projects
            </button>

            {/* Transparent Contact Us Button */}
            <button className="bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 backdrop-blur-sm transition-all transform hover:-translate-y-1 active:translate-y-0 hover:border-white/40">
              Contact Us
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}