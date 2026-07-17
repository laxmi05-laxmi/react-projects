import React, { useState } from 'react';

const VirtualRLanding = () => {
  // Theme State: 'dark' (Dark Orange) or 'light'
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  // Dynamic Theme Classes
  const bgClass = theme === 'dark' ? 'bg-neutral-950 text-neutral-100' : 'bg-neutral-50 text-neutral-800';
  const cardBg = theme === 'dark' ? 'bg-neutral-900/50 border-neutral-800' : 'bg-white border-neutral-200';
  const textMuted = theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600';
  const headingColor = theme === 'dark' ? 'text-white' : 'text-neutral-900';

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${bgClass}`}>
      
      {/* --- NAVBAR --- */}
      <nav className={`sticky top-0 z-50 backdrop-blur-md border-b ${theme === 'dark' ? 'border-neutral-800/80 bg-neutral-950/70' : 'border-neutral-200/80 bg-white/70'}`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 font-bold text-xl tracking-tight">
            <span className="text-orange-500">Virtual</span>
            <span className={headingColor}>R</span>
          </div>
          
          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            <a href="#features" className="hover:text-orange-500 transition">Features</a>
            <a href="#workflow" className="hover:text-orange-500 transition">Workflow</a>
            <a href="#pricing" className="hover:text-orange-500 transition">Pricing</a>
            <a href="#testimonials" className="hover:text-orange-500 transition">Testimonials</a>
          </div>

          {/* Theme Toggle & CTA Buttons */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-lg border text-xs font-semibold uppercase tracking-wider transition ${theme === 'dark' ? 'border-neutral-700 hover:bg-neutral-800 text-orange-400' : 'border-neutral-300 hover:bg-neutral-100 text-orange-600'}`}
            >
              {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Orange'}
            </button>
            <div className="hidden sm:flex items-center space-x-3">
              <button className={`px-4 py-2 text-sm font-medium rounded-md transition ${theme === 'dark' ? 'text-white hover:text-orange-400' : 'text-neutral-700 hover:text-orange-600'}`}>
                Sign In
              </button>
              <button className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 text-sm font-medium rounded-md shadow-md shadow-orange-600/20 transition">
                Create an Account
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <h1 className={`text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight ${headingColor}`}>
          VirtualR Tools for <span className="bg-gradient-to-r from-orange-500 to-orange-800 bg-clip-text text-transparent">Developers</span>
        </h1>
        <p className={`mt-6 text-lg max-w-2xl mx-auto ${textMuted}`}>
          Empower your imagination and build immersive VR software applications with our intuitive development tools and real-time environment engines.
        </p>
        
        {/* Two-Button Signup Configuration */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="bg-gradient-to-r from-orange-600 to-orange-800 hover:opacity-90 text-white px-6 py-3 font-medium rounded-md shadow-lg shadow-orange-600/30 transition w-full sm:w-auto">
            Create an Account
          </button>
          <button className={`px-6 py-3 font-medium rounded-md border transition w-full sm:w-auto ${theme === 'dark' ? 'border-neutral-700 hover:bg-neutral-900 text-white' : 'border-neutral-300 hover:bg-neutral-100 text-neutral-800'}`}>
            Documentation
          </button>
        </div>

        {/* --- FIXED VIDEO CONTAINER --- */}
        <div className="mt-16 max-w-4xl mx-auto relative rounded-2xl overflow-hidden shadow-2xl border border-neutral-800/40 transition duration-300 group bg-neutral-900">
          
          {/* Glowing background effect for Dark Mode */}
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500 -z-10"></div>
          
          {/* 
            - Naya high-quality, continuous loop VR video add kiya hai.
            - Poster attribute add kiya hai taaki jab tak video stream load ho, tab tak ek achhi placeholder image dikhe.
          */}
          <video 
            className="w-full h-auto aspect-video rounded-2xl object-cover block" 
            autoPlay 
            loop 
            muted 
            playsInline
            controls
            preload="auto"
            poster="https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=1200&auto=format&fit=crop"
          >
            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </header>

      <hr className={`max-w-7xl mx-auto border-t ${theme === 'dark' ? 'border-neutral-900' : 'border-neutral-200'}`} />

      {/* --- FEATURES SECTION --- */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <span className="text-orange-500 text-sm font-bold tracking-widest uppercase bg-orange-500/10 px-3 py-1 rounded-full">Features</span>
          <h2 className={`text-3xl sm:text-4xl font-bold mt-4 ${headingColor}`}>Easily build things fast</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Drag-and-Drop Editor", desc: "Easily arrange your VR environment elements with simple, visual components.", icon: "🏗️" },
            { title: "Multi-Platform Support", desc: "Build applications that run flawlessly across all major VR headsets seamlessly.", icon: "🥽" },
            { title: "Real-time Preview", desc: "Preview your codebase modifications instantly directly inside the virtual rendering panel.", icon: "⚡" }
          ].map((feat, i) => (
            <div key={i} className={`p-6 rounded-xl border ${cardBg} transition hover:border-orange-500/40`}>
              <div className="text-3xl p-3 bg-orange-500/10 rounded-lg inline-block text-orange-500 mb-4">{feat.icon}</div>
              <h3 className={`text-xl font-semibold mb-2 ${headingColor}`}>{feat.title}</h3>
              <p className={textMuted}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- WORKFLOW SECTION --- */}
      <section id="workflow" className={`py-20 border-t border-b ${theme === 'dark' ? 'bg-neutral-900/20 border-neutral-900' : 'bg-neutral-100/50 border-neutral-200'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-orange-500 text-sm font-bold tracking-widest uppercase bg-orange-500/10 px-3 py-1 rounded-full">Workflow</span>
            <h2 className={`text-3xl sm:text-4xl font-bold mt-4 ${headingColor}`}>Accelerate your coding steps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {[
              { step: "01", title: "Sync Repository", desc: "Connect your existing project repository to your studio account." },
              { step: "02", title: "Design Scene", desc: "Layout components using live 3D visual canvas assets toolkits." },
              { step: "03", title: "Optimize Assets", desc: "Auto-compress your complex poly meshes for steady 90 FPS performance." },
              { step: "04", title: "Deploy Live", desc: "Publish directly to edge distribution channels globally in click." }
            ].map((flow, i) => (
              <div key={i} className="relative flex flex-col items-center text-center px-4">
                <span className="text-5xl font-black text-orange-500/20 block mb-2">{flow.step}</span>
                <h3 className={`text-lg font-bold mb-2 ${headingColor}`}>{flow.title}</h3>
                <p className={`text-sm ${textMuted}`}>{flow.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PRICING SECTION --- */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <span className="text-orange-500 text-sm font-bold tracking-widest uppercase bg-orange-500/10 px-3 py-1 rounded-full">Pricing</span>
          <h2 className={`text-3xl sm:text-4xl font-bold mt-4 ${headingColor}`}>Simple flat rates for your scale</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { name: "Hobbyist", price: "$0", popular: false, features: ["1 Active Project", "Community Forum Access", "Standard Build Speeds"] },
            { name: "Pro Developer", price: "$29", popular: true, features: ["Unlimited Active Projects", "Priority Support Desk", "Advanced Scene Physics Analytics"] },
            { name: "Enterprise", price: "$149", popular: false, features: ["Dedicated Build Servers", "Custom SLAs & Security", "Tailored Engine Addons Integration"] }
          ].map((tier, i) => (
            <div key={i} className={`p-8 rounded-xl border relative flex flex-col justify-between ${cardBg} ${tier.popular ? 'border-orange-500 shadow-xl shadow-orange-500/5' : ''}`}>
              {tier.popular && <span className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2 bg-orange-600 text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">Most Popular</span>}
              <div>
                <h3 className={`text-xl font-bold mb-2 ${headingColor}`}>{tier.name}</h3>
                <div className="my-4">
                  <span className={`text-4xl font-extrabold ${headingColor}`}>{tier.price}</span>
                  <span className={`text-sm ${textMuted}`}> / month</span>
                </div>
                <ul className="space-y-3 my-6 text-sm">
                  {tier.features.map((f, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="text-orange-500">✓</span>
                      <span className={textMuted}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button className={`w-full py-2.5 font-semibold text-sm rounded-md transition ${tier.popular ? 'bg-orange-600 hover:bg-orange-500 text-white' : 'bg-transparent border border-orange-500 text-orange-500 hover:bg-orange-500/10'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* --- TESTIMONIALS SECTION --- */}
      <section id="testimonials" className={`py-20 border-t ${theme === 'dark' ? 'bg-neutral-900/10 border-neutral-900' : 'bg-neutral-50 border-neutral-200'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-orange-500 text-sm font-bold tracking-widest uppercase bg-orange-500/10 px-3 py-1 rounded-full">Testimonials</span>
            <h2 className={`text-3xl sm:text-4xl font-bold mt-4 ${headingColor}`}>What developers are saying</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Arjun Mehta", role: "Indie VR Creator", text: "VirtualR completely transformed my asset configuration process. I shipped my game 3 weeks ahead of schedule.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
              { name: "Sarah Jenkins", role: "Lead Systems Architect", text: "The cross-platform consistency is unparalleled. One click compiles binaries for mobile standalone and high-end PC VR frameworks.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
              { name: "Michael Chang", role: "CTO, Immersive Labs", text: "Excellent documentation paired with responsive support packages makes VirtualR an obvious choice for scalable enterprise applications.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150" }
            ].map((user, i) => (
              <div key={i} className={`p-6 rounded-xl border flex flex-col justify-between ${cardBg}`}>
                <p className={`italic text-sm leading-relaxed mb-6 ${textMuted}`}>"{user.text}"</p>
                <div className="flex items-center space-x-4">
                  <img src={user.img} alt={user.name} className="w-10 h-10 rounded-full object-cover border border-orange-500/40" />
                  <div>
                    <h4 className={`text-sm font-bold ${headingColor}`}>{user.name}</h4>
                    <span className="text-xs text-orange-500 font-medium">{user.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className={`py-8 text-center text-xs border-t ${theme === 'dark' ? 'border-neutral-900 text-neutral-600' : 'border-neutral-200 text-neutral-400'}`}>
        <p>&copy; 2026 VirtualR Studio Inc. All rights reserved.</p>
      </footer>

    </div>
  );
};

export default VirtualRLanding;