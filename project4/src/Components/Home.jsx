import React from 'react';

export default function Hero() {
  return (
    // min-w-full और w-full से यह पूरी चौड़ाई (Full Width) लेगा
    <section id="home" className="relative bg-slate-50 text-slate-800 min-h-[calc(100vh-64px)] w-full min-w-full flex items-center overflow-hidden border-b border-slate-200">
      
      {/* Decorative Background Glows (Light Theme Soft Accents) */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-200/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-indigo-200/30 rounded-full blur-[130px] pointer-events-none" />

      {/* Full width wrapper with dynamic padding */}
      <div className="w-full max-w-full px-6 sm:px-12 lg:px-24 py-16 md:py-24 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="space-y-6 text-center md:text-left order-2 md:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-sm font-medium shadow-sm">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              Available for Opportunities
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-slate-900">
              Hello, I am <br />
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                Laxmi Mishra
              </span>
            </h1>
            
            <p className="text-slate-600 text-lg sm:text-xl max-w-2xl mx-auto md:mx-0 leading-relaxed">
              I'm a passionate <strong className="text-blue-600 font-semibold">Developer</strong> and currently a dedicated <strong className="text-blue-600 font-semibold">Student</strong>, continuously building innovative digital solutions and sharpening my skills.
            </p>
            
            {/* CTA Button */}
            <div className="pt-4 flex justify-center md:justify-start">
              <a 
                href="#resume" 
                className="inline-flex items-center justify-center px-7 py-3.5 text-base font-semibold rounded-xl text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-0.5 group"
              >
                View Resume
                <svg 
                  className="ml-2 -mr-1 h-5 w-5 transform group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth="2.5" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Profile Image Layout */}
          <div className="flex justify-center order-1 md:order-2">
            {/* [animation:float_3s_ease-in-out_infinite] से इमेज बिना झटके के बहुत स्मूथ ऊपर-नीचे होगी */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 [animation:float_3s_ease-in-out_infinite]">
              <div className="w-full h-full rounded-full overflow-hidden">
                <img 
                  src="./src/assets/q4.jpg" 
                  alt="Laxmi Mishra" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div> {/* <-- यह महत्वपूर्ण div क्लोजिंग मिसिंग था, जिसे अब ठीक कर दिया है */}
      </div>
    </section>
  );
}