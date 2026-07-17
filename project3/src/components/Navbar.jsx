import React, { useState } from 'react';

export default function TrippyNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Home", href: "#" },
    { label: "About", href: "#" },
    { label: "Service", href: "#" },
    { label: "Contact", href: "#" }
  ];

  return (
    <nav className="w-full bg-slate-950 border-b border-purple-500/10 sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* 1. TRIPPY GRADIENT LOGO ICON */}
          <div className="flex-shrink-0 flex items-center gap-2.5 cursor-pointer group">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-fuchsia-600 via-purple-600 to-cyan-400 p-[2px] shadow-lg shadow-purple-500/20 transition-transform duration-500 group-hover:rotate-12">
              {/* Dynamic Abstract Trippy Center Element */}
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center overflow-hidden relative">
                <div className="absolute w-5 h-5 bg-gradient-to-br from-pink-500 to-cyan-400 rounded-full mix-blend-screen animate-pulse blur-[1px]" />
                <div className="absolute w-3 h-3 bg-indigo-500 rounded-full animate-ping opacity-70" />
                <svg className="w-4 h-4 text-white relative z-10 mix-blend-difference" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              {/* Micro Ambient Glow behind the logo */}
              <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-600 to-cyan-400 rounded-xl blur-md opacity-40 group-hover:opacity-100 transition-opacity" />
            </div>
            
            <span className="text-base font-black tracking-wider text-white uppercase font-mono">
              NEON<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">WAVE</span>
            </span>
          </div>

          {/* 2. MENU BUTTONS LINKS (DESKTOP) */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item, index) => (
              <a 
                key={index} 
                href={item.href} 
                className="text-xs font-bold text-slate-400 hover:text-cyan-400 tracking-widest uppercase transition-colors relative group py-1"
              >
                {item.label}
                {/* Trippy Hover Underline Effect */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-fuchsia-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* 3. SIGN UP ACTION BUTTON (DESKTOP) */}
          <div className="hidden md:flex items-center">
            <button className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-bold tracking-wider text-white uppercase rounded-xl group bg-gradient-to-br from-fuchsia-600 to-cyan-500 group-hover:from-fuchsia-600 group-hover:to-cyan-500 hover:text-white dark:text-white focus:ring-2 focus:outline-none focus:ring-cyan-800 transition-all">
              <span className="relative px-5 py-2 transition-all ease-in duration-700 bg-slate-950 rounded-[10px] group-hover:bg-opacity-0">
                Sign Up
              </span>
            </button>
          </div>

          {/* 4. MOBILE HAMBURGER BUTTON */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 hover:text-white p-2 rounded-lg transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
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

      {/* MOBILE DROPDOWN SCREEN DRAWER */}
      <div className={`md:hidden bg-slate-950 border-t border-purple-500/10 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
        <div className="px-4 pt-3 pb-5 space-y-3 bg-gradient-to-b from-slate-950 to-slate-900">
          {menuItems.map((item, index) => (
            <a 
              key={index} 
              href={item.href} 
              className="block text-xs font-bold tracking-widest text-slate-400 hover:text-fuchsia-400 uppercase py-2 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-800">
            <button className="w-full bg-gradient-to-r from-fuchsia-600 to-cyan-500 text-white text-xs font-bold tracking-widest uppercase py-3 rounded-xl shadow-lg shadow-fuchsia-500/10">
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}