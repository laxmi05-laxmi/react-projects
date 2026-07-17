import React from 'react';

const AboutSection = () => {
  return (
    // Puri section ka background ab light blue/slate tint hai (#f0f9ff -> sky-50)
    <section className="relative w-full bg-sky-50 pt-20 pb-40 md:pb-48 overflow-hidden">
      
      {/* Container for Content */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Heading: About Me */}
        <div className="text-center mb-16">
          {/* Main Heading H1: Blue Theme aur Light Blue semi-transparent background badge ke sath */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 tracking-wide uppercase relative inline-block px-6 py-3 bg-blue-100/80 backdrop-blur-sm rounded-2xl shadow-sm border border-blue-200">
            About Me
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-20 h-1.5 bg-blue-500 rounded-full"></span>
          </h1>
        </div>

        {/* Content Grid: Left Image, Right Info */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          
          {/* Left Side: Student Image (Top-Left feel inside the grid) */}
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-105 transition duration-300">
              <img 
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop" 
                alt="Student Profile" 
                className="w-full h-full object-cover"
              />
              {/* Image ke piche ek extra decorative light blue glow element */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-blue-400 to-sky-300 rounded-2xl -z-10 opacity-30 blur-lg"></div>
            </div>
          </div>

          {/* Right Side: Student Info */}
          <div className="md:col-span-7 text-center md:text-left flex flex-col justify-center items-center md:items-start space-y-6">
            
            <h3 className="text-2xl md:text-3xl font-bold text-blue-950">
              Hey there! I'm a passionate Student & Developer
            </h3>
            
            {/* Paragraph with custom solid background box */}
            <p className="text-blue-900 leading-relaxed text-base max-w-xl bg-white/90 p-5 rounded-2xl shadow-md border border-blue-100/50">
              I am currently pursuing my graduation and deeply exploring the world of web development. 
              My expertise includes building responsive user interfaces using <span className="font-semibold text-blue-600">React.js</span> and <span className="font-semibold text-blue-600">Tailwind CSS</span>. 
              I love solving problems and turning creative ideas into functional code.
            </p>
            
            {/* Student Details List (Gives light blue vibes to matching blocks) */}
            <div className="grid grid-cols-2 gap-4 text-left w-full max-w-md pt-2">
              <div className="p-3 bg-blue-100/50 rounded-xl border border-blue-200/40">
                <span className="block text-xs font-bold uppercase text-blue-500 tracking-wider">Course</span>
                <span className="text-sm font-semibold text-blue-900">B.Tech / BCA (CS)</span>
              </div>
              <div className="p-3 bg-blue-100/50 rounded-xl border border-blue-200/40">
                <span className="block text-xs font-bold uppercase text-blue-500 tracking-wider">Location</span>
                <span className="text-sm font-semibold text-blue-900">India</span>
              </div>
              <div className="p-3 bg-blue-100/50 rounded-xl border border-blue-200/40">
                <span className="block text-xs font-bold uppercase text-blue-500 tracking-wider">Skills</span>
                <span className="text-sm font-semibold text-blue-900">React, Tailwind, JS</span>
              </div>
              <div className="p-3 bg-blue-100/50 rounded-xl border border-blue-200/40">
                <span className="block text-xs font-bold uppercase text-blue-500 tracking-wider">Interests</span>
                <span className="text-sm font-semibold text-blue-900">UI/UX, Open Source</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Background SVG Wave (Theme matched with fill="#0284c7" or #0099ff) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1440 320" 
          className="relative block w-full h-[120px] md:h-[220px]"
          preserveAspectRatio="none"
        >
          <path 
            fill="#0284c7" /* Darker Sky/Blue for rich bottom wave feel */
            fillOpacity="1" 
            d="M0,96L21.8,117.3C43.6,139,87,181,131,197.3C174.5,213,218,203,262,176C305.5,149,349,107,393,106.7C436.4,107,480,149,524,170.7C567.3,192,611,192,655,208C698.2,224,742,256,785,256C829.1,256,873,224,916,218.7C960,213,1004,235,1047,213.3C1090.9,192,1135,128,1178,128C1221.8,128,1265,192,1309,224C1352.7,256,1396,256,1418,256L1440,256L1440,320L1418.2,320C1396.4,320,1353,320,1309,320C1265.5,320,1222,320,1178,320C1134.5,320,1091,320,1047,320C1003.6,320,960,320,916,320C872.7,320,829,320,785,320C741.8,320,698,320,655,320C610.9,320,567,320,524,320C480,320,436,320,393,320C349.1,320,305,320,262,320C218.2,320,175,320,131,320C87.3,320,44,320,22,320L0,320Z"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default AboutSection;