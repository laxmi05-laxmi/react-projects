import React, { useState, useEffect } from 'react';

export default function ProfessionalHero() {
  const [startAnimate, setStartAnimate] = useState(false);

  // Trigger the staggered structural entry sequence right after mounting
  useEffect(() => {
    setStartAnimate(true);
  }, []);

  const cardsData = [
    {
      id: 1,
      title: "Premium Strategy Frameworks",
      desc: "Tailored institutional strategies engineered to maximize your operational workflow and development deployment speed.",
      delayClass: "delay-500", // Enters at 500ms
      icon: (
        <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Computational Data Analytics",
      desc: "Real-time pipeline analytics telemetry providing complete monitoring control and predictive forecasting algorithms.",
      delayClass: "delay-1000", // Enters at 1000ms
      icon: (
        <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
        </svg>
      )
    }
  ];

  return (
    <section className="w-full bg-gradient-to-br from-slate-50 via-gray-50 to-zinc-100 py-12 px-4 sm:px-8 lg:px-16 overflow-hidden">
      <div className="max-w-6xl w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT SIDE CONTENT INFRASTRUCTURE */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* STEP 1: Main Header Text Show - Immediate Entry */}
            <div className={`transition-all duration-700 ease-out transform ${
              startAnimate ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Professionals <span className="text-blue-600">Service</span>
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Explore our dual system engineered structures built for modern business scaling.
              </p>
            </div>

            {/* STAGGERED CARDS MATRIX LINK */}
            <div className="space-y-4 flex-1">
              {cardsData.map((card) => (
                /* STEP 2 & 3: Staggered entry via delay-500 and delay-1000 */
                <div 
                  key={card.id}
                  className={`bg-white border border-slate-200/90 rounded-2xl p-4 shadow-xs hover:shadow-md flex items-start gap-4 group transition-all duration-700 ease-out transform ${card.delayClass} ${
                    startAnimate ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                  }`}
                >
                  {/* Card Icon Frame */}
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shadow-xs group-hover:bg-blue-50 transition-colors">
                    {card.icon}
                  </div>

                  {/* Card Structural Info (H1 & P Tag) */}
                  <div className="space-y-1">
                    <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                      {card.title}
                    </h2>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {card.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Actions Button */}
            <div className={`transition-all duration-700 ease-out delay-1000 transform ${
              startAnimate ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}>
              <button className="bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold px-6 py-3 rounded-xl transition-colors shadow-sm">
                Get Started
              </button>
            </div>

          </div>

          {/* RIGHT SIDE IMAGE BOX: STEP 4 - Shows Last at 1500ms delay */}
          <div className={`md:col-span-5 relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[300px] md:min-h-0 shadow-xs transition-all duration-1000 ease-out delay-[1500ms] transform ${
            startAnimate ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-105 translate-x-8'
          }`}>
            <img 
              src="../src/assets/hm1.jpg"
                     alt="Professional Business Strategy" 
              className="w-full h-full object-cover absolute inset-0 transform hover:scale-105 transition-transform duration-700 ease-out"
            />
            
            {/* Clean Architectural Grid Layer Overlays */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/10 via-transparent to-transparent pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}