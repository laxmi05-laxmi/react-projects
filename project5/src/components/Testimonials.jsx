import React, { useState, useEffect } from 'react';

export default function TestimonialsSection() {
  // Array of 12 real-estate specific customer cards
  const testimonials = [
    { id: 1, name: "Sarah Jenkins", role: "Villa Owner", rating: 5, text: "Finding our dream home was effortless with EstateCo. The luxury design and flawless finish exceeded our expectations!", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80" },
    { id: 2, name: "David Miller", role: "Penthouse Buyer", rating: 5, text: "The architectural structure is mesmerizing. Panoramic view windows and high-end materials make our home feel absolute royalty.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80" },
    { id: 3, name: "Elena Rostova", role: "Investor", rating: 5, text: "I have purchased 3 premium assets through them. Timely project execution, premium finishes, and stellar customer care every time.", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80" },
    { id: 4, name: "Marcus Brody", role: "Homeowner", rating: 4, text: "Outstanding interior space layout. The dynamic ventilation and natural lighting systems fit our style of healthy modern living.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80" },
    { id: 5, name: "Aisha Rahman", role: "Mansion Owner", rating: 5, text: "From initial transparent consultation to final handover keys, the entire design journey felt bespoke and truly professional.", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80" },
    { id: 6, name: "Liam O'Connor", role: "Duplex Buyer", rating: 5, text: "Flawless luxury execution. The custom automated security setups and layout planning are exactly what my family needed.", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&q=80" },
    { id: 7, name: "Chloe Zhao", role: "Suite Owner", rating: 4, text: "Every inch of the penthouse tells a story of craftsmanship. The aesthetic accent panels and kitchen build are supreme.", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80" },
    { id: 8, name: "Robert Downey", role: "Villa Buyer", rating: 5, text: "Exceptional investment quality. The property valuation has already surged, and the neighborhood community is incredible.", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80" },
    { id: 9, name: "Nadia Gomez", role: "Beachfront Owner", rating: 5, text: "Waking up to this masterfully engineered modern layout is a daily luxury. Absolute value for money and transparent deals.", img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=150&q=80" },
    { id: 10, name: "Kenji Tanaka", role: "Estate Owner", rating: 5, text: "The sustainable architecture paired with dynamic smart home features makes this the absolute finest house I have owned.", img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&q=80" },
    { id: 11, name: "Sophia Martinez", role: "Townhouse Resident", rating: 4, text: "Beautiful landscape gardens and sleek living spaces. The post-purchase service response team is exceptionally fast too.", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80" },
    { id: 12, name: "James Wilson", role: "Luxury Investor", rating: 5, text: "Bespoke structural engineering at its finest. Their focus on micro-level premium finishes sets them apart globally.", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Total visible cards factor mapping
  // On desktop we move by jumps of 3, keeping loops safe
  const totalSlides = testimonials.length;

  // Infinite Cycle Logic (Autoplay every 4 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  // Handle Manual Navigation
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section id="testimonials" className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        
        {/* CENTERED HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-amber-500 uppercase tracking-widest mb-2">
            Reviews
          </h2>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Customer Testimonials
          </h1>
          <p className="text-slate-400 text-lg">
            Hear directly from our verified premium homeowners about their structural design journeys.
          </p>
        </div>

        {/* CARDS SLIDER CONTAINER */}
        <div className="relative w-full overflow-hidden px-2">
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{ 
              transform: `translateX(-${currentIndex * (100 / (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1))}%)` 
            }}
          >
            {testimonials.map((item) => (
              <div 
                key={item.id} 
                className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 p-4"
              >
                {/* Individual Card Wrapper */}
                <div className="bg-slate-950/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8 h-full flex flex-col justify-between hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 shadow-xl">
                  
                  <div>
                    {/* STAR RATING GENERATOR */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(item.rating)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* REVIEW TEXT */}
                    <p className="text-slate-300 leading-relaxed font-light italic mb-6">
                      "{item.text}"
                    </p>
                  </div>

                  {/* USER INFO PROFILE ROW */}
                  <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/30"
                    />
                    <div>
                      <h4 className="font-bold text-white tracking-wide">{item.name}</h4>
                      <p className="text-xs text-amber-500/80 font-medium">{item.role}</p>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CONTROLS ARROWS */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button 
            onClick={prevSlide}
            className="bg-white/5 hover:bg-amber-500 hover:text-slate-950 border border-white/10 p-3 rounded-full transition-all text-white"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={nextSlide}
            className="bg-white/5 hover:bg-amber-500 hover:text-slate-950 border border-white/10 p-3 rounded-full transition-all text-white"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </section>
  );
}