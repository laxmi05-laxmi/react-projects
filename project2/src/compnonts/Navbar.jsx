import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Home", href: "#" },
    { label: "Features", href: "#" },
    { label: "Products", href: "#" },
    { label: "Pricing", href: "#" }
  ];

  return (
    <nav className="w-full bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* 1. BRAND LOGO */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shadow-md shadow-blue-600/20">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-lg font-black tracking-tight text-slate-900">
              SHOP<span className="text-blue-600">HUB</span>
            </span>
          </div>

          {/* 2. DESKTOP MENU BUTTONS / LINKS */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <a 
                key={index} 
                href={item.href} 
                className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* 3. DESKTOP "GET STARTED" ACTION BUTTON */}
          <div className="hidden md:flex items-center">
            <button className="bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-sm">
              Get Started
            </button>
          </div>

          {/* 4. MOBILE HAMBURGER MENU BUTTON */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 p-2 rounded-lg hover:bg-slate-50 transition-colors"
              aria-label="Toggle Menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DROPDOWN DRAWER */}
      <div className={`md:hidden bg-white border-t border-slate-100 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
        <div className="px-4 pt-2 pb-4 space-y-3 shadow-inner bg-slate-50/50">
          {menuItems.map((item, index) => (
            <a 
              key={index} 
              href={item.href} 
              className="block text-sm font-semibold text-slate-700 hover:text-blue-600 py-1"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-200">
            <button className="w-full bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold py-3 rounded-xl transition-all text-center block shadow-sm">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}