
import React from 'react';
import CTASection from '../components/CTASection';
import { Target, Eye, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section with Parallax Effect Overlay */}
      <section className="relative h-[70vh] flex items-center bg-black overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2000&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105" 
          alt="Office" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white pt-16">
          <div className="w-20 h-2 bg-pink-500 mb-8 animate-reveal-left" />
          <h1 className="text-6xl md:text-9xl font-heading font-black tracking-tighter mb-6 leading-none animate-reveal-up">
            BEYOND THE <br/><span className="text-pink-500">ORDINARY.</span>
          </h1>
          <p className="text-xl md:text-3xl max-w-2xl text-purple-100 font-light leading-relaxed animate-reveal-up stagger-1">
            We are a collective of strategists and creators obsessively focused on elite brand performance.
          </p>
        </div>
      </section>

      {/* Our Mission & Vision */}
      <section className="py-32 bg-white relative z-20 -mt-10 rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-violet-100 rounded-full -z-1 opacity-50 blur-3xl" />
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop" 
                className="rounded-[3rem] shadow-2xl relative z-10 transform -rotate-2 hover:rotate-0 transition-transform duration-700" 
                alt="Strategy Meeting" 
              />
              <div className="absolute -bottom-10 -right-10 bg-violet-700 text-white p-10 rounded-[2rem] shadow-2xl animate-float">
                <span className="text-6xl font-black block">150+</span>
                <span className="text-sm font-bold uppercase tracking-widest text-pink-300">Global Partners</span>
              </div>
            </div>
            
            <div className="lg:pl-10">
              <span className="text-pink-600 font-black tracking-[0.4em] uppercase text-sm mb-6 block">Our Ethos</span>
              <h2 className="text-5xl font-heading font-black mb-8 text-gray-900 leading-tight uppercase">We don't just build brands. We build <span className="text-violet-700">legacies.</span></h2>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                The Elite Brand Solutions was born out of a simple observation: most businesses fail because they lack a soul. We provide the heartbeat.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                   <div className="w-16 h-16 bg-violet-50 rounded-2xl flex items-center justify-center text-violet-700 shrink-0">
                      <Target size={32} />
                   </div>
                   <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h4>
                      <p className="text-gray-600">To bridge the gap between where a brand is and where it deserves to be through data-backed creativity.</p>
                   </div>
                </div>
                <div className="flex gap-6 items-start">
                   <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-600 shrink-0">
                      <Eye size={32} />
                   </div>
                   <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h4>
                      <p className="text-gray-600">To be the global benchmark for boutique brand strategy, recognized for creating high-impact market shifts.</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Numbers Section */}
      <section className="py-24 bg-violet-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { val: "5+", label: "Years Excellence" },
              { val: "150+", label: "Brands Launched" },
              { val: "98%", label: "Client Retention" },
              { val: "24/7", label: "Strategic Support" }
            ].map((stat, i) => (
              <div key={i} className="animate-reveal-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-5xl md:text-7xl font-heading font-black text-pink-500 mb-2">{stat.val}</div>
                <div className="text-sm font-bold uppercase tracking-widest text-purple-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section with Icons */}
      <section className="py-32 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-heading font-black mb-4">THE ELITE PILLARS</h2>
            <div className="w-24 h-2 bg-violet-700 mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "UNCOMPROMISING INTEGRITY", text: "We believe in transparent partnerships and honest strategy, even when it's hard to hear.", icon: <ShieldCheck /> },
              { title: "RELENTLESS INNOVATION", text: "Staying ahead of trends isn't a choice; it's our survival mechanism for your brand.", icon: <Target /> },
              { title: "ELITE EXCELLENCE", text: "The word 'Elite' isn't just a name; it's a standard applied to every pixel and every word.", icon: <Eye /> }
            ].map((v, i) => (
              <div key={i} className="bg-white p-12 rounded-[3rem] shadow-xl shadow-gray-200/50 hover:-translate-y-4 transition-all duration-500 group">
                <div className="w-16 h-16 bg-violet-700 text-white rounded-2xl flex items-center justify-center mb-8 transform group-hover:rotate-12 transition-transform">
                  {v.icon}
                </div>
                <h3 className="text-2xl font-black mb-6 tracking-tight leading-tight uppercase">{v.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
};

export default About;
