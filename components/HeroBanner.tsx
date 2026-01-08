
import React from 'react';
import { ArrowRight, Star, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroBanner: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0a0c2e]">
      {/* City Backdrop (Inspired by Flyer) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2000&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-20 scale-110"
          alt="Cityscape"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0c2e]/60 via-[#0a0c2e]/80 to-[#030014]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="text-white order-2 lg:order-1 relative">
            {/* Glowing effect behind text */}
            <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#2e3192] rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-pulse"></div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8 animate-reveal-up border border-white/10">
              <Star size={14} className="text-[#ed1e79] fill-[#ed1e79]" />
              <span className="text-[10px] uppercase font-black tracking-[0.3em]">Premium Brand Architects</span>
            </div>
            
            <div className="relative">
              <h3 className="text-2xl md:text-3xl font-heading font-bold tracking-[0.5em] mb-2 opacity-0 animate-reveal-up delay-1 text-white/60 ml-1">
                THE
              </h3>
              <h1 className="text-7xl md:text-[8.5rem] font-heading font-black tracking-tighter leading-[0.85] mb-4 opacity-0 animate-reveal-up delay-1">
                <span className="elite-wave-text filter drop-shadow-2xl">ELITE</span>
              </h1>
              <h4 className="text-2xl md:text-4xl font-heading font-black tracking-widest mb-10 opacity-0 animate-reveal-up delay-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
                BRAND SOLUTIONS
              </h4>
            </div>
            
            <div className="flex items-start gap-4 mb-10 opacity-0 animate-reveal-up delay-3">
               <div className="w-1 h-16 bg-[#ed1e79] rounded-full"></div>
               <p className="text-lg md:text-xl text-gray-300 max-w-lg leading-relaxed font-light">
                 We engineer digital dominance through data-backed strategy and world-class design logic. <span className="text-white font-bold">Position yourself above the noise.</span>
               </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 opacity-0 animate-reveal-up delay-3">
              <Link 
                to="/services" 
                className="bg-white text-[#2e3192] px-10 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-[#ed1e79] hover:text-white transition-all transform hover:-translate-y-1 shadow-[0_20px_50px_rgba(255,255,255,0.1)] flex items-center justify-center gap-3 group"
              >
                Our Services
                <ArrowRight className="group-hover:translate-x-2 transition-transform" size={18} />
              </Link>
              <Link 
                to="/contact" 
                className="glass-panel text-white px-10 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all text-center border border-white/10 flex items-center justify-center gap-2"
              >
                <TrendingUp size={16} /> Start Growth
              </Link>
            </div>
          </div>

          {/* Flyer-Style Circular Images */}
          <div className="relative order-1 lg:order-2 h-[500px] flex items-center justify-center">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ed1e79] rounded-full mix-blend-screen filter blur-[120px] opacity-20"></div>

            {/* Main Center Circle */}
            <div className="relative z-20 w-72 h-72 md:w-96 md:h-96 flyer-circle animate-float-slow ring-8 ring-white/5">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
                className="w-full h-full object-cover"
                alt="Main Branding"
              />
            </div>
            
            {/* Top Left Circle */}
            <div className="absolute top-0 left-0 w-32 h-32 md:w-44 md:h-44 flyer-circle z-10 animate-float-slow delay-2 ring-4 ring-white/10">
              <img 
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=400&auto=format&fit=crop" 
                className="w-full h-full object-cover"
                alt="Collaboration"
              />
            </div>

            {/* Top Right Circle */}
            <div className="absolute top-10 right-0 w-24 h-24 md:w-36 md:h-36 flyer-circle z-30 animate-float-slow delay-1 ring-4 ring-white/10">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=400&auto=format&fit=crop" 
                className="w-full h-full object-cover"
                alt="Strategy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
