
import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-elite-gradient rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-[0_40px_100px_rgba(46,49,146,0.3)] animate-reveal-up">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-[80px]" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/20 px-6 py-2 rounded-full text-white text-[10px] font-black uppercase tracking-widest mb-8 border border-white/20">
              <Sparkles size={16} /> Elevate Your Brand
            </div>
            <h2 className="text-5xl md:text-7xl font-heading font-black tracking-tighter mb-8 text-white leading-tight uppercase">
              Ready to <br/>become <span className="italic">Elite?</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/80 mb-12 font-light">
              Let's craft your brand legacy together. Experience the elite difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link 
                to="/contact" 
                className="bg-white text-[#2e3192] px-12 py-5 rounded-full font-black text-xl hover:bg-[#ed1e79] hover:text-white transition-all transform hover:scale-110 shadow-2xl"
              >
                Launch Now
              </Link>
              <a 
                href="tel:9702863200" 
                className="bg-transparent text-white px-12 py-5 rounded-full font-black text-xl hover:bg-white/10 transition-all border-2 border-white/50"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
