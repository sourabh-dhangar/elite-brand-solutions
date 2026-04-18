
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;
  
  // Pages that start with a dark background hero section:
  const isTransparentStart = ['/', '/services', '/portfolio', '/about', '/contact', '/privacy', '/terms'].includes(location.pathname);

  // If page is transparent start, become solid only on scroll.
  // If page is NOT transparent start, always be solid.
  const isSolid = scrolled || !isTransparentStart;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ease-out ${
      isSolid ? 'bg-white/95 shadow-2xl py-3 backdrop-blur-xl' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          <Link to="/" className="flex items-center gap-3 group relative z-50">
             <div className="flex flex-col items-start leading-none select-none transition-transform duration-300 group-hover:scale-105 origin-left">
                
                {/* ELITE Text Container */}
                <div className="relative">
                  {/* The Main Text */}
                  <h1 className="font-heading font-black text-3xl sm:text-4xl tracking-[-0.03em]"
                      style={{
                        backgroundImage: isSolid 
                          ? 'linear-gradient(to bottom, #b88a44 0%, #e6c888 45%, #946f26 50%, #593e0e 100%)' 
                          : 'linear-gradient(to bottom, #fff5c3 0%, #ffe082 45%, #e6c888 50%, #b88a44 100%)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        backgroundRepeat: 'no-repeat',
                        color: 'transparent',
                        WebkitTextFillColor: 'transparent',
                        filter: isSolid ? 'drop-shadow(0px 1px 1px rgba(0,0,0,0.2))' : 'drop-shadow(0px 0px 15px rgba(191, 149, 63, 0.4))',
                      }}
                  >
                    ELITE
                  </h1>
                  
                  {/* Shimmer Effect Overlay (Text Masked) */}
                  <span className="absolute inset-0 block font-heading font-black text-3xl sm:text-4xl tracking-[-0.03em] animate-shimmer pointer-events-none opacity-0 group-hover:opacity-100"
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
                
                {/* Brand Solution Text */}
                <div className="flex items-center gap-2 mt-1.5 pl-0.5">
                   <div className={`h-[2px] w-3 rounded-full transition-colors duration-300 ${
                     isSolid ? 'bg-[#946f26]' : 'bg-[#e6c888]'
                   }`}></div>
                   <span className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.35em] transition-colors duration-300 ${
                     isSolid ? 'text-gray-700' : 'text-gray-300/90'
                   }`}>
                     BRAND SOLUTION
                   </span>
                </div>
             </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all relative group/link py-2 ${
                  isActive(link.path) 
                    ? 'text-[#ed1e79]' 
                    : (isSolid ? 'text-gray-800 hover:text-[#ed1e79]' : 'text-white hover:text-[#ed1e79]')
                }`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-[#ed1e79] transition-all duration-300 ${isActive(link.path) ? 'w-full' : 'w-0 group-hover/link:w-full'}`} />
              </Link>
            ))}
            <Link 
              to="/contact" 
              className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all transform hover:scale-105 shadow-lg border ${
                isSolid 
                ? 'bg-gray-900 text-white border-gray-900 hover:bg-[#ed1e79] hover:border-[#ed1e79]' 
                : 'bg-white/10 text-white border-white/20 hover:bg-[#ed1e79] hover:border-[#ed1e79] backdrop-blur-md'
              }`}
            >
              Consultation
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${isSolid ? 'text-gray-900' : 'text-white'}`}
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-[60] bg-white animate-in slide-in-from-top duration-300">
           <div className="flex flex-col h-full p-8 relative">
              <div className="flex justify-between items-center mb-16">
                 {/* Mobile Menu Logo */}
                 <div className="flex flex-col items-start leading-none">
                    <h1 className="font-heading font-black text-4xl tracking-tighter" style={{
                      backgroundImage: 'linear-gradient(to bottom, #b88a44 0%, #e6c888 45%, #946f26 50%, #593e0e 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      backgroundRepeat: 'no-repeat',
                      color: 'transparent',
                      WebkitTextFillColor: 'transparent'
                    }}>
                      ELITE
                    </h1>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="h-[2px] w-3 bg-[#946f26] rounded-full"></div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-800">
                        BRAND SOLUTION
                      </span>
                    </div>
                 </div>
                 <button onClick={() => setIsOpen(false)}><X size={32} className="text-gray-900" /></button>
              </div>
              
              {/* Decorative Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#ed1e79]/5 rounded-full blur-3xl pointer-events-none"></div>

              <div className="flex flex-col gap-8 relative z-10">
                 {navLinks.map(link => (
                    <Link key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="text-4xl font-heading font-black text-gray-900 hover:text-[#ed1e79] transition-colors">
                      {link.name}
                    </Link>
                 ))}
                 <Link to="/contact" onClick={() => setIsOpen(false)} className="mt-8 text-lg font-bold uppercase tracking-widest text-[#ed1e79] flex items-center gap-2">
                    Start Project &rarr;
                 </Link>
              </div>
           </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
