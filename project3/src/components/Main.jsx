import React, { useState, useEffect } from 'react';

export default function PopularDestinations() {
  const [reveal, setReveal] = useState(false);

  // Initialize presentation transition states on component load
  useEffect(() => {
    setReveal(true);
  }, []);

  return (
    <section className="w-full bg-slate-950 py-16 px-4 sm:px-8 lg:px-16 overflow-hidden border-b border-slate-900">
      <div className="max-w-6xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT SIDE: DESTINATION HEADER AND DESCRIPTION CONTEXT */}
          <div className={`lg:col-span-5 space-y-4 transition-all duration-1000 ease-out transform ${
            reveal ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}>
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-800/30 px-2.5 py-1 rounded-md w-fit block">
                Featured Location
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase leading-tight mt-2">
                Taal Volcano <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                  Batangas
                </span>
              </h2>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal transition-colors duration-300 hover:text-slate-300">
              Experience the breathtaking panoramic views of one of the world's smallest active volcanoes. Nested within a scenic caldera lake, Batangas offers a majestic combination of rugged volcanic terrains, sulfur ridges, and refreshing high-altitude lake breezes.
            </p>

            <div className="pt-2">
              <button className="text-xs font-bold tracking-wider text-amber-400 hover:text-white transition-colors duration-300 flex items-center gap-1.5 uppercase group">
                <span>View Tour Details</span>
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: TWO IMAGES STACK (IMAGE 1 SHIFTED UPWARD, IMAGE 2 SHIFTED DOWNWARD) */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 items-center min-h-[380px] relative group/container">
            
            {/* IMAGE 1: SHIFTED SLIGHTLY UPWARD (-translate-y-4) */}
            <div className={`relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-xl transition-all duration-1000 ease-out transform -translate-y-4 group-hover/container:translate-y-0 ${
              reveal ? 'opacity-100 scale-100' : 'opacity-0 scale-95 translate-y-4'
            }`}>
              <img 
                src="https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=500&q=80" 
                alt="Taal Volcano Batangas Landscape Look" 
                className="w-full h-64 sm:h-72 object-cover transform hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              {/* Dark shading layer */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-3 left-3 bg-slate-950/80 text-[9px] text-slate-300 tracking-widest uppercase font-mono px-2 py-0.5 rounded-sm backdrop-blur-xs">
                Lake View
              </span>
            </div>

            {/* IMAGE 2: SHIFTED SLIGHTLY DOWNWARD (translate-y-4) */}
            <div className={`relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-xl transition-all duration-1000 ease-out transform translate-y-4 group-hover/container:translate-y-0 delay-200 ${
              reveal ? 'opacity-100 scale-100' : 'opacity-0 scale-95 -translate-y-4'
            }`}>
              <img 
                src="https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=500&q=80" 
                alt="Batangas Ridge Tropical Island Shore" 
                className="w-full h-64 sm:h-72 object-cover transform hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              {/* Dark shading layer */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-3 left-3 bg-slate-950/80 text-[9px] text-slate-300 tracking-widest uppercase font-mono px-2 py-0.5 rounded-sm backdrop-blur-xs">
                Ridge Trail
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}