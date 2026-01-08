
import React from 'react';
import { ShieldCheck, Zap, Users, TrendingUp, HeartHandshake, Award, ChevronRight } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const points = [
    { icon: <TrendingUp size={24} />, title: "Market Growth", desc: "Data-led strategies that drive actual revenue and ROI." },
    { icon: <ShieldCheck size={24} />, title: "Brand Security", desc: "Protecting your brand legacy with premium positioning." },
    { icon: <Zap size={24} />, title: "Fast Delivery", desc: "Agile workflows to launch your brand at lightning speed." },
    { icon: <Users size={24} />, title: "Expert Team", desc: "Access to a collective of elite marketing specialists." },
    { icon: <HeartHandshake size={24} />, title: "Real Partnership", desc: "We act as an internal branding team for your company." },
    { icon: <Award size={24} />, title: "Elite Standard", desc: "We only take 4 clients per quarter for maximum focus." }
  ];

  return (
    <section className="py-32 bg-white text-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-24">
          <div className="opacity-0 animate-reveal-up">
            <span className="text-pink-600 font-black tracking-[0.5em] uppercase text-xs mb-6 block">Elite Advantage</span>
            <h2 className="text-5xl md:text-7xl font-heading font-black tracking-tighter text-black leading-[1] mb-8 uppercase">
              NOT JUST AN AGENCY.<br/>
              <span className="text-violet-700">YOUR COMPETITIVE EDGE.</span>
            </h2>
            <p className="text-xl text-gray-500 leading-relaxed font-light mb-10">
              In a crowded market, being good is invisible. We make you unavoidable. Our boutique approach ensures every pixel and word is designed for authority.
            </p>
            <button className="flex items-center gap-4 group font-black uppercase tracking-widest text-sm">
              <span className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center transition-transform group-hover:rotate-45">
                <ChevronRight size={20} />
              </span>
              See our results
            </button>
          </div>
          
          <div className="relative opacity-0 animate-reveal-up delay-2">
             <div className="absolute -inset-4 bg-violet-100 rounded-[3rem] -z-1" />
             <img 
               src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1000&auto=format&fit=crop" 
               className="rounded-[3rem] shadow-3xl grayscale hover:grayscale-0 transition-all duration-1000" 
               alt="Corporate Elite Team" 
             />
             <div className="absolute -bottom-10 -right-10 glass-card bg-black/90 text-white p-10 rounded-3xl shadow-2xl backdrop-blur-xl border border-white/20">
                <div className="text-4xl font-black text-pink-500 mb-1">5.0</div>
                <div className="text-[10px] font-bold tracking-widest uppercase text-white/60">Avg. Client Satisfaction</div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {points.map((point, idx) => (
            <div key={idx} className="p-10 bg-gray-50 rounded-[3rem] hover:bg-black hover:text-white transition-all duration-500 group animate-reveal-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="w-14 h-14 bg-violet-700 text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-pink-600 transition-all duration-500">
                {point.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 tracking-tight uppercase">{point.title}</h3>
              <p className="text-gray-500 group-hover:text-gray-300 leading-relaxed text-lg font-light">{point.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
