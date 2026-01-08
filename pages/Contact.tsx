
import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Elite Gradient Header - Full Screen Top */}
      <section className="relative py-40 overflow-hidden bg-elite-gradient">
        <div className="absolute inset-0 opacity-10">
           <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover" alt="Office Background" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white pt-10">
            <span className="text-white/60 font-black tracking-[0.5em] uppercase text-xs mb-8 block animate-reveal-up">Global Support</span>
            <h1 className="text-7xl md:text-[9rem] font-heading font-black tracking-tighter mb-8 leading-none animate-reveal-up">
              <span className="elite-wave-text brightness-150 uppercase">Get in Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed animate-reveal-up delay-1">
              Ready to redefine your market presence? Our experts are standing by.
            </p>
        </div>
      </section>

      <section className="py-32 bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
            
            <div className="space-y-12 animate-reveal-up">
              <h2 className="text-5xl font-heading font-black mb-4 uppercase tracking-tighter">HQ DETAILS</h2>
              <div className="w-16 h-2 bg-[#ed1e79] mb-12" />
              
              <div className="space-y-10">
                <div className="flex gap-6 items-start group">
                  <div className="w-14 h-14 bg-gray-50 text-[#2e3192] rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#2e3192] group-hover:text-white transition-all duration-500">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-xs uppercase tracking-widest text-gray-400 mb-2">Our Location</h4>
                    <p className="text-gray-900 font-bold leading-relaxed">{CONTACT_INFO.address}</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="w-14 h-14 bg-gray-50 text-[#2e3192] rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#2e3192] group-hover:text-white transition-all duration-500">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-xs uppercase tracking-widest text-gray-400 mb-2">Direct Line</h4>
                    <p className="text-gray-900 font-bold">{CONTACT_INFO.phones.join(' / ')}</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="w-14 h-14 bg-gray-50 text-[#2e3192] rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#2e3192] group-hover:text-white transition-all duration-500">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-xs uppercase tracking-widest text-gray-400 mb-2">Support</h4>
                    <p className="text-gray-900 font-bold">{CONTACT_INFO.email}</p>
                  </div>
                </div>
              </div>

              {/* Flyer-Style Map Integration */}
              <div className="h-72 bg-gray-100 rounded-[3rem] overflow-hidden border-8 border-gray-50 shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-1000">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.3524671408013!2d73.8058296!3d18.5581561!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf3ea2698949%3A0xe54d6b637d7a4658!2sNew%20Sangvi%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  title="Google Maps Location"
                ></iframe>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="mb-12">
                 <h2 className="text-5xl font-heading font-black uppercase tracking-tighter">SEND A BRIEF</h2>
                 <p className="text-gray-500 mt-2 font-light">Confidential inquiry for brand positioning.</p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
