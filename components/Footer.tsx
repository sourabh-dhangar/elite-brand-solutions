
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin 
} from 'lucide-react';
import { CONTACT_INFO, BRAND_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#030014] text-white pt-32 pb-12 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          <div className="space-y-10">
            <Link to="/" className="flex flex-col items-start group">
                 {/* ELITE Text Container */}
                 <div className="relative">
                   <h1 className="font-heading font-black text-6xl leading-none tracking-tighter"
                       style={{
                         backgroundImage: 'linear-gradient(to bottom, #fff5c3 0%, #ffe082 45%, #e6c888 50%, #b88a44 100%)',
                         backgroundClip: 'text',
                         WebkitBackgroundClip: 'text',
                         backgroundRepeat: 'no-repeat',
                         color: 'transparent',
                         WebkitTextFillColor: 'transparent',
                         filter: 'drop-shadow(0px 0px 15px rgba(191, 149, 63, 0.4))',
                       }}
                   >
                     ELITE
                   </h1>

                   {/* Shimmer Effect Overlay (Text Masked) */}
                   <span className="absolute inset-0 block font-heading font-black text-6xl leading-none tracking-tighter animate-shimmer pointer-events-none opacity-0 group-hover:opacity-100"
                       aria-hidden="true"
                       style={{
                           backgroundImage: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.8) 50%, transparent 100%)',
                           backgroundSize: '200% 100%',
                           backgroundClip: 'text',
                           WebkitBackgroundClip: 'text',
                           backgroundRepeat: 'no-repeat',
                           color: 'transparent',
                           WebkitTextFillColor: 'transparent',
                           mixBlendMode: 'overlay'
                       }}
                   >
                     ELITE
                   </span>
                 </div>

                 {/* Tagline */}
                 <div className="flex items-center gap-3 mt-4 pl-1">
                    <div className="h-[2px] w-6 bg-[#e6c888] rounded-full"></div>
                    <span className="text-[10px] uppercase tracking-[0.4em] font-black text-gray-400 group-hover:text-white transition-colors">
                      BRAND SOLUTION
                    </span>
                 </div>
            </Link>
          </div>

          <div>
            <h4 className="text-[10px] font-black mb-12 uppercase tracking-[0.4em] text-white/40">The Network</h4>
            <ul className="space-y-6 text-gray-400">
              {['Home', 'Services', 'About', 'Contact', 'Insights'].map((item) => (
                <li key={item}>
                  <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-sm font-bold hover:text-white transition-all">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black mb-12 uppercase tracking-[0.4em] text-white/40">Elite HQ</h4>
            <ul className="space-y-8 text-gray-400">
              <li className="flex gap-4">
                <MapPin size={18} className="text-[#e6c888] shrink-0" />
                <span className="text-sm leading-relaxed">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex gap-4">
                <Mail size={18} className="text-[#e6c888] shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm hover:text-white transition-colors">{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black mb-12 uppercase tracking-[0.4em] text-white/40">Elite Letter</h4>
            <p className="text-sm text-gray-500 mb-8">Quarterly insights into brand psychology and market dominance.</p>
            <div className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="Business Email" 
                className="bg-white/5 border border-white/10 px-6 py-5 rounded-2xl focus:ring-1 focus:ring-[#e6c888] outline-none text-xs transition-all text-white placeholder:text-gray-700"
              />
              <button className="bg-white text-black py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-[#e6c888] hover:text-black transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-600 text-[9px] font-black uppercase tracking-[0.3em] gap-8">
          <p>© {new Date().getFullYear()} THE ELITE BRAND SOLUTIONS. LEGACY DEFINED.</p>
          <div className="flex gap-8">
             <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
             <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
             <Link to="/admin" className="hover:text-white transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
