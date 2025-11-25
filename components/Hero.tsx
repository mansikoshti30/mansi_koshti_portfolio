import React from 'react';
import { ArrowDown } from 'lucide-react';
import { PORTFOLIO_ROLE } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 relative pt-20 overflow-hidden">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero-bg.jpg" 
          alt="Geospatial Background" 
          className="w-full h-full object-cover opacity-40"
        />
        {/* Gradient Overlay for text readability - fades into the page background at the bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/80 via-neutral-950/60 to-neutral-950"></div>
      </div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
        <p className="text-neutral-400 mb-6 font-medium tracking-wide animate-pulse">
          HELLO, WORLD.
        </p>
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight tracking-tighter mb-8 drop-shadow-2xl">
          I build geospatial <br />
          <span className="text-neutral-300">intelligence.</span>
        </h1>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <p className="max-w-md text-neutral-300 text-lg leading-relaxed drop-shadow-lg">
            I am Mansi, Specializing in GIS automation, 3D mapping, and AI-driven spatial analysis.
          </p>
          <div className="flex gap-4">
            <a 
              href="#contact" 
              className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-neutral-200 transition-colors shadow-lg shadow-blue-900/20"
            >
              Get in Touch
            </a>
            <a 
              href="#portfolio" 
              className="px-8 py-3 border border-neutral-500 text-white font-semibold rounded-full hover:border-white hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              View Research
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-neutral-500 z-10">
        <ArrowDown size={24} />
      </div>
    </section>
  );
};

export default Hero;