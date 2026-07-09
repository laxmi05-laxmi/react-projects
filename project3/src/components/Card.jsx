import React, { useState, useEffect } from 'react';

export default function RecentTrips() {
  const [reveal, setReveal] = useState(false);

  // Trigger loading state immediately when component mounts
  useEffect(() => {
    setReveal(true);
  }, []);

  const tripCards = [
    {
      id: 1,
      title: "El Nido Palawan Adventure",
      desc: "Navigated pristine crystalline waters, limestone cavern systems, and hidden secret lagoons over a 5-day custom aquatic expedition.",
      img: "https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=500&q=80",
      delay: "delay-0", // Card 1: Shows immediately
      tag: "Island Quest"
    },
    {
      id: 2,
      title: "Batanes Highlands Escape",
      desc: "Explored rolling emerald mountaintop hills, traditional stone houses, and deep coastal cliff-side roads facing the open Pacific ocean.",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80",
      delay: "delay-300", // Card 2: Appears 300ms after Card 1
      tag: "Mountain Trek"
    },
    {
      id: 3,
      title: "Siargao Island Surf Camp",
      desc: "Caught pristine world-class reef breaks, toured extensive mangrove channels, and spent quiet evenings in coconut forest glades.",
      img: "https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=500&q=80",
      delay: "delay-[600ms]", // Card 3: Appears 600ms after Card 1
      tag: "Surf Expedition"
    }
  ];

  return (
    <section className="w-full bg-slate-950 py-16 px-4 sm:px-8 lg:px-16 overflow-hidden border-b border-slate-900">
      <div className="max-w-6xl w-full mx-auto space-y-10">
        
        {/* TOP SECTION HEADER TEXT */}
        <div className={`space-y-2 transition-all duration-700 ease-out transform ${
          reveal ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`}>
          <h2 className="text-3xl font-black text-white tracking-tight uppercase">
            Recent <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-amber-400">Trips</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl leading-relaxed">
            Take a look through our freshly documented itineraries and global trail timelines recorded on location by world travelers.
          </p>
        </div>

        {/* THREE-COLUMN DYNAMIC TRIP CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tripCards.map((card) => (
            <div 
              key={card.id}
              className={`bg-slate-900/40 border border-slate-800 rounded-2xl p-3 flex flex-col justify-between group shadow-lg transition-all duration-1000 ease-out transform ${card.delay} ${
                reveal ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
            >
              {/* Card Image Display Layer */}
              <div className="w-full h-44 rounded-xl overflow-hidden relative mb-4 bg-slate-950">
                <img 
                  src={card.img} 
                  alt={card.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 left-3 bg-slate-950/80 border border-slate-800 text-[9px] text-cyan-400 tracking-wider uppercase font-semibold px-2 py-0.5 rounded-md backdrop-blur-xs">
                  {card.tag}
                </span>
              </div>

              {/* Title Header & Supporting Paragraph */}
              <div className="space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-white tracking-tight group-hover:text-amber-400 transition-colors duration-300">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-normal leading-relaxed line-clamp-3">
                    {card.desc}
                  </p>
                </div>

                {/* Footer Read More Link Meta */}
                <div className="pt-3 border-t border-slate-800/60 mt-4 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-medium font-mono">July 2026</span>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1 group-hover:text-white transition-colors duration-300 cursor-pointer">
                    Read Log
                    <svg className="w-3 h-3 transform group-hover:translate-x-0.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}