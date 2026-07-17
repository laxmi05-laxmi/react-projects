import React, { useState, useEffect } from 'react';

export default function ProductShowcase() {
  const functionalProducts = [
    {
      cardId: 1,
      slides: [
        { name: "Pro Spatial Headphones", price: "$299", star: "⭐⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80" },
        { name: "Classic Studio Beats", price: "$249", star: "⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=500&q=80" }
      ]
    },
    {
      cardId: 2,
      slides: [
        { name: "Titanium Fitness Watch", price: "$199", star: "⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80" },
        { name: "Minimalist Leather Time", price: "$159", star: "⭐⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=500&q=80" }
      ]
    },
    {
      cardId: 3,
      slides: [
        { name: "Aero-Knit Red Sneakers", price: "$129", star: "⭐⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80" },
        { name: "Retro Mustard Suede", price: "$110", star: "⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=500&q=80" }
      ]
    },
    {
      cardId: 4,
      slides: [
        { name: "4K Intelligent Projector", price: "$799", star: "⭐⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=500&q=80" },
        { name: "HD Pocket Projector", price: "$349", star: "⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1601944179066-29786cb9d32a?auto=format&fit=crop&w=500&q=80" }
      ]
    },
    {
      cardId: 5,
      slides: [
        { name: "RGB Mechanical Keyboard", price: "$89", star: "⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80" },
        { name: "Retro Typewriter Board", price: "$145", star: "⭐⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1512756290469-ec064b0f6350?auto=format&fit=crop&w=500&q=80" }
      ]
    },
    {
      cardId: 6,
      slides: [
        { name: "Ergonomic Studio Mouse", price: "$79", star: "⭐⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=80" },
        { name: "Wireless Precision Wand", price: "$99", star: "⭐⭐⭐⭐", img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=500&q=80" }
      ]
    }
  ];

  const [activeToggle, setActiveToggle] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const mainInterval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActiveToggle((prev) => (prev === 0 ? 1 : 0));
        setAnimating(false);
      }, 450);
    }, 3000);

    return () => clearInterval(mainInterval);
  }, []);

  return (
    <section className="relative min-h-screen w-full bg-gradient-to-b from-slate-50 via-gray-100 to-zinc-50 text-slate-800 py-16 overflow-hidden">
      
      {/* LOCKED STATIC BACKGROUND IMAGE LAYER */}
      <div 
        className="absolute inset-0 opacity-[0.04] bg-cover bg-center bg-no-repeat pointer-events-none mix-blend-overlay fixed"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1920&auto=format&fit=crop')` }}
      />

      <div className="w-full max-w-[100vw] mx-auto relative z-10 space-y-12">
        
        {/* SECTION HEADER BLOCK */}
        <div className="text-center space-y-3 px-4">
          <span className="text-xs font-extrabold tracking-widest uppercase bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
            Live Collection
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Trending Shopping Hub
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
            Watch live item updates flip instantly on your panel view below every 3 seconds.
          </p>
        </div>

        {/* 6 CARDS FORCED INTO A SINGLE ROW */}
        <div className="flex flex-nowrap gap-6 overflow-x-auto px-4 sm:px-8 lg:px-16 pb-6 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {functionalProducts.map((item) => {
            const currentItem = item.slides[activeToggle];

            return (
              <div 
                key={item.cardId}
                className="w-[280px] sm:w-[320px] shrink-0 snap-start bg-white border border-slate-200 rounded-3xl p-5 shadow-lg shadow-slate-200/50 flex flex-col justify-between overflow-hidden group hover:shadow-xl transition-shadow duration-300 relative"
              >
                
                {/* 1. DYNAMIC PRODUCT IMAGE SLIDE ZONE */}
                <div className="w-full aspect-square bg-slate-50 rounded-2xl overflow-hidden mb-4 border border-slate-100 relative">
                  <img 
                    src={currentItem.img} 
                    alt={currentItem.name}
                    className={`w-full h-full object-cover transition-all duration-500 ease-out transform ${
                      animating ? 'opacity-0 translate-x-24 scale-95 blur-xs' : 'opacity-100 translate-x-0 scale-100 blur-0'
                    }`}
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-1 rounded-md">
                    Card #{item.cardId}
                  </span>
                </div>

                {/* 2. CARD METADATA BLOCK (NAME, STARS, PRICE) */}
                <div className="space-y-2 flex-1 flex flex-col justify-between">
                  
                  <div className="space-y-1">
                    {/* Dynamic Rating Line */}
                    <div className={`text-xs transition-all duration-500 transform ${
                      animating ? 'opacity-0 -translate-x-6' : 'opacity-100 translate-x-0'
                    }`}>
                      {currentItem.star}
                    </div>

                    {/* Dynamic H1-Style Product Name Heading */}
                    <h3 className={`text-lg font-bold text-slate-900 tracking-tight transition-all duration-500 ease-out transform ${
                      animating ? 'opacity-0 -translate-x-10' : 'opacity-100 translate-x-0'
                    }`}>
                      {currentItem.name}
                    </h3>
                    
                    {/* Dynamic P Tag Context Area */}
                    <p className={`text-xs text-slate-400 font-normal transition-all duration-500 delay-70 transform ${
                      animating ? 'opacity-0 -translate-x-12' : 'opacity-100 translate-x-0'
                    }`}>
                      Available for immediate delivery. Includes standard structural retail warranty packaging.
                    </p>
                  </div>

                  {/* Pricing and Action Layer */}
                  <div className="flex items-center justify-between pt-4 mt-2 border-t border-slate-100">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-bold">Price</span>
                      <span className={`text-xl font-black text-blue-600 transition-all duration-500 transform ${
                        animating ? 'opacity-0 scale-75' : 'opacity-100 scale-100'
                      }`}>
                        {currentItem.price}
                      </span>
                    </div>

                    <button className="bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-md shadow-slate-900/10">
                      <span>Buy</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 110 4 2 2 0 010-4z" />
                      </svg>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        {/* PROGRESS CYCLE INDICATOR BAR */}
        <div className="flex justify-center pt-4">
          <div className="w-24 bg-slate-200 h-1 rounded-full overflow-hidden">
            <div className={`h-full bg-blue-600 transition-all rounded-full ${
              animating ? 'w-0 duration-0' : 'w-full duration-[3000ms] ease-linear'
            }`} />
          </div>
        </div>

      </div>
    </section>
  );
}