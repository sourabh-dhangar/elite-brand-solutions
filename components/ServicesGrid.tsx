import React from 'react';
import { SERVICES } from '../constants';
import { motion } from 'framer-motion';
import { Target, Palette, BarChart3, Briefcase, FileText } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Target: <Target size={28} />,
  Palette: <Palette size={28} />,
  BarChart3: <BarChart3 size={28} />,
  Briefcase: <Briefcase size={28} />,
  FileText: <FileText size={28} />,
};

interface ServicesGridProps {
  showTitle?: boolean;
}

const ServicesGrid: React.FC<ServicesGridProps> = ({ showTitle = true }) => {
  return (
    <section className="py-24 bg-elite-gradient relative overflow-hidden">
      {/* Stitched accent top */}
      <div className="absolute top-6 left-8 right-8 h-px opacity-15" style={{
        backgroundImage: 'repeating-linear-gradient(90deg, white 0px, white 6px, transparent 6px, transparent 14px)',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
        {showTitle && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <span className="text-white/60 font-black tracking-[0.5em] uppercase text-xs mb-4 block">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tighter uppercase mb-4">
              OUR SERVICES
            </h2>
            <div className="w-20 h-1.5 bg-white mx-auto rounded-full opacity-80" />
          </motion.div>
        )}

        <div className="flex flex-col gap-16 md:gap-24">
          {/* Top Row (3 Items) */}
          <div className="grid grid-cols-1 md:grid-cols-3 w-full">
            {SERVICES.slice(0, 3).map((service, index) => (
              <motion.div 
                key={service.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
                className="relative p-10 text-center group"
              >
                <motion.div 
                  className="mb-6 flex justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                   <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white/20 group-hover:border-white/40 group-hover:shadow-lg group-hover:shadow-white/10 transition-all duration-500">
                     <span className="text-white opacity-80 group-hover:opacity-100 transition-all duration-300">
                       {iconMap[service.icon] || <Target size={28} />}
                     </span>
                   </div>
                </motion.div>
                <h3 className="text-3xl font-heading font-black mb-4 uppercase tracking-tight group-hover:text-[#ed1e79] transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-lg font-light text-white/80 leading-relaxed max-w-[280px] mx-auto group-hover:text-white transition-colors duration-300">
                  {service.description}
                </p>

                {/* Stitched Vertical Divider */}
                {index !== 2 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-4/5 w-px" style={{
                    backgroundImage: 'repeating-linear-gradient(180deg, rgba(255,255,255,0.2) 0px, rgba(255,255,255,0.2) 6px, transparent 6px, transparent 12px)',
                  }} />
                )}
              </motion.div>
            ))}
          </div>

          {/* Bottom Row (2 Items) */}
          <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-5xl mx-auto">
            {SERVICES.slice(3, 5).map((service, index) => (
              <motion.div 
                key={service.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
                className="relative p-10 text-center group" 
              >
                <motion.div 
                  className="mb-6 flex justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                   <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white/20 group-hover:border-white/40 group-hover:shadow-lg group-hover:shadow-white/10 transition-all duration-500">
                     <span className="text-white opacity-80 group-hover:opacity-100 transition-all duration-300">
                       {iconMap[service.icon] || <Target size={28} />}
                     </span>
                   </div>
                </motion.div>
                <h3 className="text-3xl font-heading font-black mb-4 uppercase tracking-tight group-hover:text-[#ed1e79] transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-lg font-light text-white/80 leading-relaxed max-w-[280px] mx-auto group-hover:text-white transition-colors duration-300">
                  {service.description}
                </p>

                {/* Stitched Vertical Divider */}
                {index === 0 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-4/5 w-px" style={{
                    backgroundImage: 'repeating-linear-gradient(180deg, rgba(255,255,255,0.2) 0px, rgba(255,255,255,0.2) 6px, transparent 6px, transparent 12px)',
                  }} />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/10 pointer-events-none" />

      {/* Stitched accent bottom */}
      <div className="absolute bottom-6 left-8 right-8 h-px opacity-15" style={{
        backgroundImage: 'repeating-linear-gradient(90deg, white 0px, white 6px, transparent 6px, transparent 14px)',
      }} />
    </section>
  );
};

export default ServicesGrid;
