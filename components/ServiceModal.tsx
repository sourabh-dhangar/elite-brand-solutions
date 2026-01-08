
import React from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { Service } from '../types';
import { Link } from 'react-router-dom';

interface ServiceModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
}

const ServiceModal: React.FC<ServiceModalProps> = ({ service, isOpen, onClose }) => {
  if (!isOpen || !service) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop with Blur */}
      <div 
        className="absolute inset-0 bg-[#030014]/90 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white rounded-[3rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-reveal-up overflow-hidden">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-[#ed1e79] hover:text-white transition-all text-gray-900 shadow-lg"
        >
          <X size={24} />
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Left Side - Visual & Title */}
          <div className="w-full md:w-2/5 bg-elite-gradient p-10 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            
            <div>
              <span className="text-white/60 font-black tracking-[0.3em] uppercase text-xs mb-4 block">Portfolio Details</span>
              <h2 className="text-4xl font-heading font-black uppercase leading-tight mb-6">{service.title}</h2>
              <div className="w-20 h-2 bg-white rounded-full mb-8" />
            </div>

            <div className="relative z-10">
              <p className="text-white/80 font-light italic">"Excellence is not a skill. It's an attitude."</p>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="w-full md:w-3/5 p-10 md:p-14 bg-white">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 uppercase tracking-tight">Overview</h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              {service.details || service.description}
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-6 uppercase tracking-tight">What's Included</h3>
            <ul className="space-y-4 mb-12">
              {service.features && service.features.length > 0 ? (
                service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-4 group">
                    <CheckCircle2 className="text-[#2e3192] shrink-0 mt-1 group-hover:text-[#ed1e79] transition-colors" size={20} />
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </li>
                ))
              ) : (
                <li className="text-gray-500 italic">Custom tailored solutions available on request.</li>
              )}
            </ul>

            <div className="flex gap-4">
              <Link 
                to="/contact" 
                onClick={onClose}
                className="flex-1 bg-[#2e3192] text-white py-4 rounded-xl font-black uppercase tracking-widest text-center hover:bg-[#ed1e79] transition-all flex items-center justify-center gap-2 group"
              >
                Start Project
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceModal;
