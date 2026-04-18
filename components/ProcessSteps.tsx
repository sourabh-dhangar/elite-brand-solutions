
import React from 'react';
import { motion } from 'framer-motion';

const ProcessSteps: React.FC = () => {
  const steps = [
    { number: "01", title: "Discovery", desc: "Understanding your vision, competitors, and market landscape." },
    { number: "02", title: "Strategy", desc: "Crafting a custom data-backed roadmap for your brand's growth." },
    { number: "03", title: "Creative", desc: "Bringing the strategy to life with world-class premium design." },
    { number: "04", title: "Launch", desc: "Deploying your brand across all high-impact strategic channels." }
  ];

  return (
    <section className="py-24 bg-violet-950 text-white relative overflow-hidden">
      {/* Moving background shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 -mr-24" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-pink-500/5 -skew-x-12 -ml-24" />

      {/* Stitched horizontal line accent */}
      <div className="absolute top-12 left-8 right-8 h-px opacity-20" style={{
        backgroundImage: 'repeating-linear-gradient(90deg, white 0px, white 6px, transparent 6px, transparent 14px)',
      }} />
      <div className="absolute bottom-12 left-8 right-8 h-px opacity-20" style={{
        backgroundImage: 'repeating-linear-gradient(90deg, white 0px, white 6px, transparent 6px, transparent 14px)',
      }} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-heading font-black tracking-tighter uppercase border-l-8 border-pink-500 pl-8">
            OUR PROVEN<br/><span className="text-pink-500">WORKFLOW</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx} 
              className="relative group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.15, ease: "easeOut" }}
            >
              <motion.div 
                className="text-9xl font-black text-white/5 absolute -top-12 -left-6 pointer-events-none"
                whileInView={{ opacity: [0, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: idx * 0.15 + 0.3 }}
              >
                {step.number}
              </motion.div>
              <div className="relative pt-12">
                <h3 className="text-3xl font-bold mb-6 text-pink-400 group-hover:text-white transition-colors duration-500">
                  {step.title}
                </h3>
                <motion.div 
                  className="h-1 bg-white/20 mb-6 rounded-full group-hover:bg-pink-500 transition-colors duration-500"
                  initial={{ width: 0 }}
                  whileInView={{ width: "4rem" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.15 + 0.2 }}
                  whileHover={{ width: "6rem" }}
                />
                <p className="text-gray-300 leading-relaxed text-lg group-hover:text-white transition-colors duration-500">
                  {step.desc}
                </p>
              </div>

              {/* Connecting line between steps */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 right-0 w-1/4 h-px" style={{
                  backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 4px, transparent 4px, transparent 10px)',
                }} />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
