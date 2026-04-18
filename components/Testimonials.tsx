
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Stitched decorative border */}
      <div className="absolute top-0 left-0 w-full h-px" style={{
        backgroundImage: 'repeating-linear-gradient(90deg, #d1d5db 0px, #d1d5db 8px, transparent 8px, transparent 16px)',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-pink-600 font-black tracking-[0.5em] uppercase text-xs mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tighter text-gray-900">
            ELITE VOICES
          </h2>
          <p className="text-gray-500 mt-4 text-lg font-light">What our clients say about our partnership.</p>
          <div className="w-16 h-1 bg-violet-700 mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div 
              key={t.id} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              className="p-8 bg-gray-50 rounded-3xl relative border border-transparent hover:border-violet-200 hover:shadow-xl hover:shadow-violet-100/50 transition-all duration-500 group"
            >
              {/* Decorative corner stitch */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-dashed border-gray-200 group-hover:border-violet-300 rounded-tl-lg transition-colors duration-500" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-dashed border-gray-200 group-hover:border-violet-300 rounded-br-lg transition-colors duration-500" />

              <Quote className="text-violet-200 group-hover:text-violet-300 transition-colors duration-500 absolute top-6 right-8" size={48} />
              
              {/* Star rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 italic mb-8 relative z-10 leading-relaxed">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-violet-100 group-hover:ring-violet-300 transition-all duration-500" />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
