import React, { useState } from 'react';

export default function FooterSection() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Thank you for subscribing with: ${email}`);
    setEmail('');
  };

  return (
    <footer className="bg-slate-950 text-white border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* FOUR-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* COLUMN 1: BRAND LOGO & DESCRIPTION */}
          <div className="space-y-4">
            <span className="text-2xl font-bold tracking-wider uppercase text-amber-500">
              Estate<span className="text-white font-light">Co</span>
            </span>
            <p className="text-slate-400 text-sm leading-relaxed">
              We engineer luxury real estate structures tailored to modern lifestyles. Your structural legacy begins with flawless designs.
            </p>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-amber-400 tracking-wide">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* COLUMN 3: NEWSLETTER SUBSCRIBE */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-amber-400 tracking-wide">Subscribe</h4>
            <p className="text-slate-400 text-sm">
              Stay updated with our latest luxury property openings and investment deals.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input 
                type="email" 
                required
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500 transition-colors"
              />
              <button 
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2.5 rounded-xl text-sm transition-colors whitespace-nowrap"
              >
                Join
              </button>
            </form>
          </div>

          {/* COLUMN 4: DISCOVER MORE CONTENT */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-amber-400 tracking-wide">Our Mission</h4>
            <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
              We prioritize sustainable materials and luxury layout optimizations to yield premium properties with globally recognized architectural prestige.
            </p>
            <a 
              href="#about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-500 hover:text-amber-400 transition-colors group"
            >
              Read More
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

        </div>

        {/* SINGLE-LINE BOTTOM ROW */}
        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-slate-500 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} EstateCo Premium Real Estate. All Rights Reserved. Crafted with Luxury Design.
          </p>
        </div>

      </div>
    </footer>
  );
}