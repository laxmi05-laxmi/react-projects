import React, { useState } from 'react';

export default function AppNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Dynamic Array for Drag and Drop Categories
  const [categories, setCategories] = useState([
    { id: '1', name: 'Home', url: '#home' },
    { id: '2', name: 'Top Rated', url: '#top-rated' },
    { id: '3', name: 'Kids Wear', url: '#kids-wear' },
    { id: '4', name: 'Menswear', url: '#menswear' },
    { id: '5', name: 'Electronics', url: '#electronics' },
    { id: '6', name: 'Women Trending', url: '#women-trending' },
    { id: '7', name: 'Products', url: '#products' },
  ]);

  // Drag and Drop State Handlers
  const [draggedItemId, setDraggedItemId] = useState(null);

  const handleDragStart = (e, id) => {
    setDraggedItemId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, index) => {
    e.preventDefault(); // Required to allow dropping
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (draggedItemId === null) return;

    const sourceIndex = categories.findIndex(item => item.id === draggedItemId);
    if (sourceIndex === targetIndex) return;

    const updatedCategories = [...categories];
    const [removedItem] = updatedCategories.splice(sourceIndex, 1);
    updatedCategories.splice(targetIndex, 0, removedItem);

    setCategories(updatedCategories);
    setDraggedItemId(null);
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      
      {/* =========================================================
          NAVBAR 1: MAIN UTILITY BAR (Top Row)
          ========================================================= */}
      <div className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-black tracking-tight text-amber-500">
              Shop<span className="text-white font-light">Hub</span>
            </span>
          </div>

          {/* Global Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <input 
              type="text" 
              placeholder="Search for items, styles, or brands..." 
              className="w-full bg-slate-800 text-sm rounded-xl pl-4 pr-10 py-2 border border-transparent focus:border-amber-500 outline-none transition-colors"
            />
            <svg className="w-5 h-5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Utility Buttons */}
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors relative">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full"></span>
            </button>

            {/* Mobile Burger Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="md:hidden p-2 hover:bg-slate-800 rounded-lg"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* =========================================================
          NAVBAR 2: DRAG & DROP CATEGORY NAVIGATION BAR (Bottom Row)
          ========================================================= */}
      <div className="hidden md:block bg-white text-slate-700 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-12 flex items-center justify-between">
          
          {/* Draggable Category Container */}
          <div className="flex items-center space-x-1 overflow-x-auto py-1 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-3 flex items-center gap-1 select-none">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M10 9h4V5h3l-5-5-5 5h3v4zm0 6H7v3H4l5 5 5-5h-4v-3zm6-1h4v-4h3l-5-5-5 5h3v4zM2 10h4V6h3l-5-5-5 5h3v4z"/></svg>
              Arrange:
            </span>

            {categories.map((category, index) => (
              <div
                key={category.id}
                draggable
                onDragStart={(e) => handleDragStart(e, category.id)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border border-transparent transition-all cursor-grab active:cursor-grabbing hover:bg-amber-50 hover:text-amber-700 select-none ${
                  draggedItemId === category.id 
                    ? 'opacity-40 bg-slate-100 border-dashed border-slate-400 shadow-inner' 
                    : ''
                }`}
              >
                {/* Visual indicator handle for drag accessibility */}
                <span className="text-slate-300 group-hover:text-amber-400 font-bold text-xs">⋮⋮</span>
                <a href={category.url} onClick={(e) => e.preventDefault()}>
                  {category.name}
                </a>
              </div>
            ))}
          </div>

          {/* Quick Notice Tag */}
          <span className="text-[11px] font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-md hidden lg:inline-block">
            💡 Drag links to reorder your priority menu
          </span>

        </div>
      </div>

      {/* =========================================================
          RESPONSIVE MOBILE OVERLAY DRAWER
          ========================================================= */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 text-white px-4 py-4 space-y-3">
          <div className="relative mb-4">
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full bg-slate-800 text-sm rounded-xl pl-4 pr-10 py-2.5 outline-none"
            />
          </div>
          {categories.map((category) => (
            <a 
              key={category.id} 
              href={category.url} 
              className="block py-2 px-3 text-sm font-medium hover:bg-slate-800 rounded-lg text-slate-300 hover:text-amber-400"
            >
              {category.name}
            </a>
          ))}
        </div>
      )}

    </header>
  );
}