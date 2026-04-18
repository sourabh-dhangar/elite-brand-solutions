
import React from 'react';
import HeroBanner from '../components/HeroBanner';
import ServicesGrid from '../components/ServicesGrid';
import WhyChooseUs from '../components/WhyChooseUs';
import ProcessSteps from '../components/ProcessSteps';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import CTASection from '../components/CTASection';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  return (
    <main>
      <HeroBanner />
      
      {/* Trust Bar / Logos Section */}
      <section className="py-12 bg-white border-y border-gray-100 relative overflow-hidden">
        {/* Stitched top border */}
        <div className="absolute top-0 left-0 w-full h-px" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, #e5e7eb 0px, #e5e7eb 8px, transparent 8px, transparent 16px)',
        }} />
        <div className="max-w-7xl mx-auto px-4 overflow-hidden">
          <motion.p 
            className="text-center text-[10px] uppercase font-black tracking-[0.4em] text-gray-400 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Strategic Partners & Industry Leaders
          </motion.p>
          <motion.div 
            className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 0.4, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {['FORBES', 'BLOOMBERG', 'TECHCRUNCH', 'WIRED', 'VOX'].map((brand, idx) => (
              <motion.span 
                key={brand} 
                className="text-2xl font-heading font-black tracking-tighter text-black hover:text-violet-700 transition-colors duration-300 cursor-default"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                {brand}
              </motion.span>
            ))}
          </motion.div>
        </div>
        {/* Stitched bottom border */}
        <div className="absolute bottom-0 left-0 w-full h-px" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, #e5e7eb 0px, #e5e7eb 8px, transparent 8px, transparent 16px)',
        }} />
      </section>

      <ServicesGrid />

      {/* Dynamic Mid-Section */}
      <section className="bg-black py-24 relative overflow-hidden">
        {/* Stitched accent lines */}
        <div className="absolute top-8 left-8 right-8 h-px opacity-10" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, white 0px, white 6px, transparent 6px, transparent 14px)',
        }} />
        <div className="absolute bottom-8 left-8 right-8 h-px opacity-10" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, white 0px, white 6px, transparent 6px, transparent 14px)',
        }} />

        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            className="glass-card p-12 md:p-20 rounded-[4rem] text-center border-white/5 relative overflow-hidden"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Stitched inner border */}
            <div className="absolute inset-4 rounded-[3.5rem] pointer-events-none" style={{
              border: '2px dashed rgba(255,255,255,0.08)',
            }} />

            <motion.h2 
              className="text-4xl md:text-6xl font-heading font-black mb-8 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              WE DON'T FOLLOW TRENDS.<br/>
              <span className="text-scan">WE ENGINEER THEM.</span>
            </motion.h2>
            <motion.div 
              className="flex justify-center gap-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">150+</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-pink-500">Global Brands</div>
              </div>
              <div className="w-px h-16 bg-white/10" />
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">$20M+</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-pink-500">Revenue Managed</div>
              </div>
            </motion.div>
          </motion.div>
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
