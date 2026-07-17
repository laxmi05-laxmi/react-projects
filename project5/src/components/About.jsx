import React, { useEffect, useRef, useState } from 'react';

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 } // Triggers when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const stats = [
    { number: "10+", label: "Years Experience", delay: "delay-100" },
    { number: "12+", label: "Luxury Awards", delay: "delay-300" },
    { number: "20+", label: "Expert Agents", delay: "delay-500" },
    { number: "25+", label: "Premium Projects", delay: "delay-700" },
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* CENTERED HEADING & SUBTITLE */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-amber-500 uppercase tracking-widest mb-2">
            Our Legacy
          </h2>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            About Our Brand
          </h1>
          <p className="text-slate-400 text-lg">
            We don't just build structures; we craft environments where memories flourish and architectural dreams transform into reality.
          </p>
        </div>

        {/* MAIN CONTENT SPLIT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* LEFT SIDE: IMAGE & TEXT STORY */}
          <div className={`space-y-6 transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" 
                alt="Luxury Home Interior" 
                className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
            </div>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-amber-400">Crafting Homes with Passion</h3>
              <p className="text-slate-300 leading-relaxed">
                For over a decade, EstateCo has stood at the absolute forefront of premium real estate development. We design properties centered around functional luxury, modern aesthetics, and timeless structural integrity. Your ideal space is curated specifically to match the life you live.
              </p>
              <button className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-6 py-3 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-amber-500/10 group">
                Read More
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: 2 COLUMNS x 2 ROWS CARD GRID */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-center items-center text-center shadow-xl hover:border-amber-500/40 hover:bg-white/10 transition-all duration-700 transform ${stat.delay} ${
                  isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-20 scale-90'
                }`}
              >
                <span className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-amber-400 to-orange-500 mb-2">
                  {stat.number}
                </span>
                <span className="text-xs sm:text-sm font-medium tracking-wider text-slate-400 uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}