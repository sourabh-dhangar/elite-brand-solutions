
import React from 'react';
import { SERVICES } from '../constants';

interface ServicesGridProps {
  showTitle?: boolean;
}

const ServicesGrid: React.FC<ServicesGridProps> = ({ showTitle = true }) => {
  return (
    <section className="py-24 bg-elite-gradient relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
        {showTitle && (
          <div className="text-center mb-20 opacity-0 animate-reveal-up">
            <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tighter uppercase mb-4">
              OUR SERVICES
            </h2>
            <div className="w-24 h-1.5 bg-white mx-auto rounded-full" />
          </div>
        )}

        <div className="flex flex-col gap-16 md:gap-24">
          {/* Top Row (3 Items) */}
          <div className="grid grid-cols-1 md:grid-cols-3 w-full">
            {SERVICES.slice(0, 3).map((service, index) => (
              <div key={service.id} className="relative p-10 text-center animate-reveal-up group" style={{ animationDelay: `${index * 0.1}s` }}>
                <h3 className="text-3xl font-heading font-black mb-4 uppercase tracking-tight group-hover:scale-110 transition-transform duration-500">
                  {service.title}
                </h3>
                <p className="text-lg font-light text-white/80 leading-relaxed max-w-[280px] mx-auto">
                  {service.description}
                </p>

                {/* Vertical Divider (Except last in row) */}
                {index !== 2 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 v-divider opacity-30" />
                )}
              </div>
            ))}
          </div>

          {/* Bottom Row (2 Items) */}
          <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-5xl mx-auto">
            {SERVICES.slice(3, 5).map((service, index) => (
              <div key={service.id} className="relative p-10 text-center animate-reveal-up group" style={{ animationDelay: `${(index + 3) * 0.1}s` }}>
                <h3 className="text-3xl font-heading font-black mb-4 uppercase tracking-tight group-hover:scale-110 transition-transform duration-500">
                  {service.title}
                </h3>
                <p className="text-lg font-light text-white/80 leading-relaxed max-w-[280px] mx-auto">
                  {service.description}
                </p>

                {/* Vertical Divider (Between the two items) */}
                {index === 0 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 v-divider opacity-30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/10 pointer-events-none" />
    </section>
  );
};

export default ServicesGrid;
