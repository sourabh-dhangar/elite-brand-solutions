
import React from 'react';
import HeroBanner from '../components/HeroBanner';
import ServicesGrid from '../components/ServicesGrid';
import WhyChooseUs from '../components/WhyChooseUs';
import ProcessSteps from '../components/ProcessSteps';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import CTASection from '../components/CTASection';

const Home: React.FC = () => {
  return (
    <main>
      <HeroBanner />
      
      {/* Trust Bar / Logos Section */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 overflow-hidden">
          <p className="text-center text-[10px] uppercase font-black tracking-[0.4em] text-gray-400 mb-8">
            Strategic Partners & Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            {['FORBES', 'BLOOMBERG', 'TECHCRUNCH', 'WIRED', 'VOX'].map((brand) => (
              <span key={brand} className="text-2xl font-heading font-black tracking-tighter text-black">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      <ServicesGrid />

      {/* Dynamic Mid-Section */}
      <section className="bg-black py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="glass-card p-12 md:p-20 rounded-[4rem] text-center border-white/5">
            <h2 className="text-4xl md:text-6xl font-heading font-black mb-8 leading-tight">
              WE DON'T FOLLOW TRENDS.<br/>
              <span className="text-scan">WE ENGINEER THEM.</span>
            </h2>
            <div className="flex justify-center gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">150+</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-pink-500">Global Brands</div>
              </div>
              <div className="w-px h-16 bg-white/10" />
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">$20M+</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-pink-500">Revenue Managed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <ProcessSteps />
      <Testimonials />
      <FAQ />
      <CTASection />
    </main>
  );
};

export default Home;
