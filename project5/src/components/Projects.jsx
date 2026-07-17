import React, { useState } from 'react';

export default function ProjectsSection() {
  // Mock data for completed projects with multiple images for the slider
  const projectsData = [
    {
      id: 1,
      name: "Serene Villa",
      images: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80", // Exterior
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80", // Living room
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80"  // Kitchen
      ]
    },
    {
      id: 2,
      name: "Skyline Penthouse",
      images: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80", // Exterior
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80", // Modern Lounge
        "https://images.unsplash.com/photo-1502005229762-fc1b2b812ca5?auto=format&fit=crop&w=600&q=80"  // Bedroom
      ]
    },
    {
      id: 3,
      name: "Majestic Heights",
      images: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80", // Exterior
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80", // Pool deck
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80"  // Dining Area
      ]
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* CENTERED HEADING & P TAG */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-amber-500 uppercase tracking-widest mb-2">
            Our Portfolio
          </h2>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Projects Completed
          </h1>
          <p className="text-slate-400 text-lg">
            Explore our curated gallery of premium residential spaces crafted with flawless architecture and design.
          </p>
        </div>

        {/* 3-COLUMN RESPONSIVE CARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </section>
  );
}

// INNER CARD COMPONENT WITH INTEGRATED SLIDER STATE
function ProjectCard({ project }) {
  const [currentIdx, setCurrentIdx] = useState(0);

  const prevSlide = (e) => {
    e.stopPropagation(); // Prevents link/click interference
    setCurrentIdx((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="group bg-slate-950 rounded-2xl overflow-hidden border border-white/10 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/5">
      
      {/* SLIDER WRAPPER */}
      <div className="relative h-72 w-full overflow-hidden">
        
        {/* Active Image Track */}
        <div 
          className="flex h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIdx * 100}%)` }}
        >
          {project.images.map((imgSrc, i) => (
            <img
              key={i}
              src={imgSrc}
              alt={`${project.name} view ${i + 1}`}
              className="w-full h-full object-cover flex-shrink-0"
            />
          ))}
        </div>

        {/* Floating Slider Navigation Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
          {project.images.map((_, i) => (
            <span 
              key={i} 
              className={`h-1.5 rounded-full transition-all ${
                currentIdx === i ? 'w-4 bg-amber-500' : 'w-1.5 bg-white/40'
              }`}
            />
          ))}
        </div>

        {/* Hover Slider Controls Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-amber-500 hover:text-slate-950 backdrop-blur-sm p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all z-10"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button 
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-amber-500 hover:text-slate-950 backdrop-blur-sm p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all z-10"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* CARD DETAIL CENTER CONTENT */}
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-white transition-colors group-hover:text-amber-400">
          {project.name}
        </h3>
        <p className="text-xs tracking-wider text-slate-500 font-medium uppercase mt-1">
          Luxury Living Space
        </p>
      </div>

    </div>
  );
}