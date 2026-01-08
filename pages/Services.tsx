
import React, { useState, useEffect } from 'react';
import { SERVICES } from '../constants';
import ServicesGrid from '../components/ServicesGrid';
import CTASection from '../components/CTASection';
import ServiceModal from '../components/ServiceModal';
import { CheckCircle2, ArrowRight, Lightbulb, BarChart, Rocket, Shield, PenTool } from 'lucide-react';
import { Service } from '../types';

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [displayServices, setDisplayServices] = useState<Service[]>(SERVICES);

  // Effect to load services from LocalStorage if they exist (Admin updates)
  useEffect(() => {
    const storedServices = localStorage.getItem('elite_services');
    if (storedServices) {
      try {
        setDisplayServices(JSON.parse(storedServices));
      } catch (e) {
        console.error("Failed to parse services from storage", e);
      }
    }
  }, []);

  const openModal = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'unset';
    setTimeout(() => setSelectedService(null), 300);
  };

  const serviceIcons = [
    <Rocket className="text-[#2e3192]" size={32} />,
    <PenTool className="text-[#ed1e79]" size={32} />,
    <BarChart className="text-[#92278f]" size={32} />,
    <Lightbulb className="text-amber-500" size={32} />,
    <Shield className="text-green-600" size={32} />
  ];

  return (
    <div className="bg-white">
      {/* Immersive Header with Subtle Flyer Vibes - Extends to top for transparent navbar */}
      <section className="relative py-40 overflow-hidden bg-elite-gradient">
        <div className="absolute inset-0 opacity-10">
           <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Elite Background" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white text-center pt-10">
            <span className="text-white/60 font-black tracking-[0.5em] uppercase text-xs mb-6 block animate-reveal-up">Precision Solutions</span>
            <h1 className="text-6xl md:text-[8rem] font-heading font-black tracking-tighter mb-8 leading-none animate-reveal-up">
              <span className="elite-wave-text brightness-150">OUR SERVICES</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed animate-reveal-up delay-1 max-w-2xl mx-auto">
              High-performance branding and business consulting designed for the modern elite market.
            </p>
        </div>
      </section>
      
      {/* Services Grid passes the displayServices if you want it updated there too, 
          but for now we modify the main list below */}
      <ServicesGrid showTitle={false} />

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-heading font-black text-gray-900 uppercase tracking-tighter">Deep Expertise</h2>
            <p className="text-gray-500 mt-4 text-xl">How we engineer results for your legacy.</p>
          </div>

          <div className="space-y-16">
            {displayServices.map((service, idx) => (
              <div key={service.id} className={`flex flex-col lg:flex-row items-center gap-16 p-12 rounded-[4rem] border border-gray-100 hover:shadow-2xl transition-all duration-700 group ${idx % 2 !== 0 ? 'lg:flex-row-reverse bg-gray-50/50' : 'bg-white'}`}>
                <div className="w-full lg:w-1/2">
                   <div className="w-20 h-20 bg-white shadow-xl rounded-3xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500">
                     {serviceIcons[idx] || <Rocket />}
                   </div>
                   <h3 className="text-4xl font-heading font-black text-gray-900 mb-6 uppercase tracking-tight">{service.title}</h3>
                   <p className="text-xl text-gray-500 mb-8 leading-relaxed font-light">
                     {service.description} We focus on high-impact strategies that position your brand as the clear leader in your industry.
                   </p>
                   <ul className="space-y-4 mb-10">
                     {['Custom Execution', 'Elite Support', 'Data Backed Decisions'].map((item, i) => (
                       <li key={i} className="flex items-center gap-3 text-gray-600 font-bold text-sm uppercase tracking-wide">
                         <CheckCircle2 size={18} className="text-[#ed1e79]" />
                         {item}
                       </li>
                     ))}
                   </ul>
                   <button 
                     onClick={() => openModal(service)}
                     className="bg-[#2e3192] text-white px-8 py-4 rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-[#ed1e79] transition-all"
                   >
                     View Portfolio
                   </button>
                </div>
                <div className="w-full lg:w-1/2">
                  <div 
                    onClick={() => openModal(service)}
                    className="cursor-pointer relative flyer-circle aspect-square max-w-md mx-auto border-8 border-gray-50 group-hover:border-[#ed1e79] transition-colors duration-500 overflow-hidden"
                  >
                    <img 
                      src={`https://images.unsplash.com/photo-${[
                        '1551434678-e076c223a692', '1626785774573-4b799315345d', 
                        '1460925895917-afdab827c52f', '1552664730-d307ca884978', 
                        '1486312338219-ce68d2c6f44d'
                      ][idx]}?q=80&w=800&auto=format&fit=crop`} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      alt={service.title} 
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white font-black uppercase tracking-widest border border-white px-6 py-2 rounded-full backdrop-blur-sm">View Details</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />

      {/* Portfolio Modal */}
      <ServiceModal 
        isOpen={isModalOpen}
        service={selectedService}
        onClose={closeModal}
      />
    </div>
  );
};

export default Services;
