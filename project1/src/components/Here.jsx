import React, { useState, useEffect } from 'react';

export default function ShoppingHero() {
  const slidesData = [
    {
      id: 1,
      title: "Next-Gen Spatial Audio Headphones",
      desc: "Immerse yourself in pure acoustic perfection. Featuring active hybrid noise cancellation, 60-hour battery runtime, and premium memory foam earcups.",
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "Ultra Cellular Fitness Smartwatch",
      desc: "Track every beat, step, and milestone. Packed with a standalone dual-band GPS tracker, custom sapphire glass panel, and rugged titanium structural build.",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      title: "Aero-Knit Premium Comfort Sneakers",
      desc: "Engineered for daily speed, agility, and premium lifestyle comfort. Responsive foam mid-soles deliver exceptional structural bounce with every step.",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      title: "4K Cinema Intelligent Smart Projector",
      desc: "Transform your living room wall into a flagship theater house. Houses built-in surround sound speakers, 2500 ANSI lumens, and dynamic smart streaming apps.",
      img: "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      title: "Ergonomic Mechanical Studio Keyboard",
      desc: "Upgrade your productivity layout. Hot-swappable linear switches paired with dynamic custom RGB backlighting channels for the ultimate tactile workflow.",
      img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActiveIdx((prevIdx) => (prevIdx + 1) % slidesData.length);
        setAnimating(false);
      }, 350); 
    }, 3000);

    return () => clearInterval(slideInterval);
  }, [slidesData.length]);

  const handleManualChange = (idx) => {
    if (idx === activeIdx || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveIdx(idx);
      setAnimating(false);
    }, 300);
  };

  return (
    // COMPACT VERTICAL WINDOW WITH REDUCED PADDING
    <section className="relative w-full bg-gradient-to-br from-slate-50 via-gray-100 to-blue-50 text-slate-900 flex items-center overflow-hidden py-6">
      
      {/* STATIC BACKGROUND PATTERN/IMAGE COVER */}
      <div 
        className="absolute inset-0 opacity-[0.02] bg-cover bg-center bg-no-repeat pointer-events-none mix-blend-overlay"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1920&auto=format&fit=crop')` 
        }}
      />
      
      {/* Scaled Down Ambient Glow Effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[300px] h-[300px] bg-blue-400/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 w-[300px] h-[300px] bg-indigo-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-[100vw] px-4 sm:px-8 lg:px-16 relative z-10 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* LEFT COLUMN: COMPACT SHOPPING DETAILS */}
          <div className="lg:col-span-7 space-y-3 order-2 lg:order-1">
            
            {/* Pill Tag */}
            <div className={`inline-flex items-center gap-1.5 bg-slate-200/60 border border-slate-300/80 px-3 py-1 rounded-full text-[10px] text-blue-600 font-bold tracking-widest uppercase transition-all duration-500 ${
              animating ? 'opacity-0 translate-x-6' : 'opacity-100 translate-x-0'
            }`}>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
              <span>Trending Gear 0{slidesData[activeIdx].id}</span>
            </div>

            {/* Title Heading */}
            <h1 className={`text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight transition-all duration-500 ease-out transform ${
              animating ? 'opacity-0 -translate-x-8' : 'opacity-100 translate-x-0 text-slate-900'
            }`}>
              {slidesData[activeIdx].title}
            </h1>

            {/* Description Text */}
            <p className={`text-xs sm:text-sm text-slate-600 font-normal leading-relaxed max-w-xl transition-all duration-500 delay-70 ease-out transform ${
              animating ? 'opacity-0 -translate-x-8' : 'opacity-100 translate-x-0'
            }`}>
              {slidesData[activeIdx].desc}
            </p>

            {/* Action Buttons */}
            <div className={`flex items-center gap-3 pt-1 transition-all duration-500 delay-100 ease-out transform ${
              animating ? 'opacity-0 -translate-x-8' : 'opacity-100 translate-x-0'
            }`}>
              <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-2.5 rounded-lg shadow-md shadow-blue-600/10 transition-all flex items-center gap-1.5 group">
                <span>Shop Now</span>
                <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              <button className="bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs font-semibold px-4 py-2.5 rounded-lg border border-slate-300/40 transition-colors">
                View Details
              </button>
            </div>

          </div>

          {/* RIGHT COLUMN: SHORT LANDSCAPE DISPLAY CONTAINER */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md h-48 sm:h-56 lg:h-64 bg-white border border-slate-200 rounded-2xl shadow-md p-3 flex items-center justify-center overflow-hidden">
              
              <img 
                src={slidesData[activeIdx].img} 
                alt={slidesData[activeIdx].title} 
                className={`w-full h-full object-cover rounded-xl shadow-xs transition-all duration-500 ease-out transform ${
                  animating ? 'opacity-0 translate-x-12 scale-95' : 'opacity-100 translate-x-0 scale-100'
                }`}
              />

              {/* Grid Overlays */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] bg-[size:20px_20px] rounded-2xl pointer-events-none" />
            </div>
          </div>

        </div>

        {/* BOTTOM DOT INDICATORS WITH COMPACT GAP */}
        <div className="flex gap-2 justify-center lg:justify-start pt-3 border-t border-slate-200/60">
          {slidesData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleManualChange(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                activeIdx === idx ? 'w-8 bg-blue-600' : 'w-1.5 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to product slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}