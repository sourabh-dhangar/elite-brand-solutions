
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Stitched decorative borders */}
      <div className="absolute top-0 left-0 w-full h-px" style={{
        backgroundImage: 'repeating-linear-gradient(90deg, #d1d5db 0px, #d1d5db 8px, transparent 8px, transparent 16px)',
      }} />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-pink-600 font-black tracking-[0.5em] uppercase text-xs mb-4 block">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tighter text-gray-900">
            FREQUENTLY ASKED
          </h2>
          <div className="w-16 h-1 bg-violet-700 mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`bg-white rounded-2xl border overflow-hidden transition-all duration-500 ${
                openIndex === idx 
                  ? 'border-violet-200 shadow-lg shadow-violet-100/50' 
                  : 'border-gray-100 shadow-sm hover:border-gray-200'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50/50 transition-colors group"
              >
                <span className="font-bold text-gray-900 pr-8 group-hover:text-violet-700 transition-colors">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                    openIndex === idx ? 'bg-violet-700 text-white' : 'bg-gray-100 text-violet-600'
                  }`}
                >
                  {openIndex === idx ? <Minus size={16} /> : <Plus size={16} />}
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-dashed border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
