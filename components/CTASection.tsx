
import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const CTASection: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="bg-elite-gradient rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden shadow-[0_40px_100px_rgba(46,49,146,0.3)]"
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Ambient glow */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-black/10 rounded-full translate-x-1/3 translate-y-1/3 blur-[60px] pointer-events-none" />
          
          {/* Stitched inner border */}
          <div className="absolute inset-6 rounded-[3rem] pointer-events-none" style={{
            border: '2px dashed rgba(255,255,255,0.15)',
          }} />

          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.div 
              className="inline-flex items-center gap-2 bg-white/20 px-6 py-2 rounded-full text-white text-[10px] font-black uppercase tracking-widest mb-8 border border-white/20"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Sparkles size={16} /> Elevate Your Brand
            </motion.div>
            <motion.h2 
              className="text-5xl md:text-7xl font-heading font-black tracking-tighter mb-8 text-white leading-tight uppercase"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Ready to <br/>become <span className="italic">Elite?</span>
            </motion.h2>
            <motion.p 
              className="text-xl md:text-2xl text-white/80 mb-12 font-light"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Let's craft your brand legacy together. Experience the elite difference.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link 
                to="/contact" 
                className="bg-white text-[#2e3192] px-12 py-5 rounded-full font-black text-xl hover:bg-[#ed1e79] hover:text-white transition-all transform hover:scale-110 hover:-translate-y-1 shadow-2xl"
              >
                Launch Now
              </Link>
              <a 
                href="tel:9702863200" 
                className="bg-transparent text-white px-12 py-5 rounded-full font-black text-xl hover:bg-white/10 transition-all border-2 border-white/50 hover:border-white hover:-translate-y-1 transform"
              >
                Call Us
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
