import React, { useState, useEffect } from 'react';

export default function TravelHero() {
  const [startAnimate, setStartAnimate] = useState(false);

  // Trigger smooth staggered slide-ins upon component loading
  useEffect(() => {
    setStartAnimate(true);
  }, []);

  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950 px-4 sm:px-6 lg:px-8">
      
      {/* 1. HERO BACKGROUND IMAGE LAYER WITH DARK GRADIENT OVERLAY */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80" 
          alt="Scenic Travel Horizon Destination" 
          className={`w-full h-full object-cover transition-transform duration-[2000ms] ease-out ${
            startAnimate ? 'scale-100' : 'scale-110'
          }`}
        />
        {/* Dynamic Dark Gradient Shading for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-900/60 to-slate-950/90 pointer-events-none" />
      </div>

      {/* 2. CENTERED CONTEXT LANDING MATRIX */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
        
        {/* STEP 1: Main Bold Traveling Headline with Interactivity */}
        <div className={`transition-all duration-1000 ease-out transform ${
          startAnimate ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
        }`}>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight uppercase leading-none font-sans select-none group cursor-default">
            <span className=" from-fuchsia-600 to-cyan-500  transition-colors duration-300 ease-in-out">Your Journey</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-600 to-cyan-500 block sm:inline brightness-110 hover:brightness-125 transition-all duration-300 ease-in-out">
              Your Story
            </span>
          </h1>
        </div>

        {/* STEP 2: Supporting Context Paragraph Tag with Fade-in Color Transition */}
        <div className={`max-w-xl mx-auto transition-all duration-1000 ease-out delay-300 transform ${
          startAnimate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}>
          <p className="text-sm sm:text-base text-slate-300 hover:text-white font-medium leading-relaxed drop-shadow-md transition-colors duration-300 ease-in-out cursor-default">
            Uncover raw landscapes, custom itineraries, and hidden global sanctuaries engineered around your personal pacing. Craft an unforgettable chapter today.
          </p>
        </div>

        {/* STEP 3: Action "Travel Plan" CTA Module */}
        <div className={`pt-4 transition-all duration-1000 ease-out delay-500 transform ${
          startAnimate ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
          <button className="group relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs sm:text-sm font-black tracking-widest text-white uppercase rounded-2xl bg-gradient-to-br from-fuchsia-600 to-cyan-500 text-white text-xsfocus:ring-2 focus:outline-none focus:ring-cyan-500 shadow-xl shadow-orange-950/20 transition-all duration-500">
            {/* Added explicit background color and opacity transitions below */}
            <span className="relative px-6 py-3.5 bg-slate-950/90 rounded-[14px] group-hover:bg-transparent flex items-center gap-2 transition-all duration-300 ease-in-out">
              Travel Plan
              {/* Micro Icon Arrow Asset with position adjustment */}
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300 ease-in-out" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </button>
        </div>

      </div>

      {/* Subtle Bottom Graphical Ambient Grid Element */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
}