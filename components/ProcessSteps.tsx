
import React from 'react';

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
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 -mr-24 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-pink-500/5 -skew-x-12 -ml-24 animate-pulse-slow" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-20">
          <h2 className="text-5xl font-heading font-black tracking-tighter uppercase border-l-8 border-pink-500 pl-8 animate-reveal-left">
            OUR PROVEN<br/><span className="text-pink-500">WORKFLOW</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, idx) => {
            const staggers = ['stagger-1', 'stagger-2', 'stagger-3', 'stagger-4'];
            return (
              <div key={idx} className={`relative group opacity-0 animate-reveal-up ${staggers[idx]}`}>
                <div className="text-9xl font-black text-white/5 absolute -top-12 -left-6 transition-all duration-700 group-hover:text-pink-500/10 group-hover:-translate-y-4">
                  {step.number}
                </div>
                <div className="relative pt-12">
                  <h3 className="text-3xl font-bold mb-6 text-pink-400 group-hover:text-white transition-colors duration-500">
                    {step.title}
                  </h3>
                  <div className="w-16 h-1 bg-white/20 mb-6 group-hover:w-24 group-hover:bg-pink-500 transition-all duration-500" />
                  <p className="text-gray-300 leading-relaxed text-lg group-hover:text-white transition-colors duration-500">
                    {step.desc}
                  </p>
                </div>
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-20 right-0 w-1/4 h-px bg-gradient-to-r from-white/10 to-transparent" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessSteps;
