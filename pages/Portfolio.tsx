import React from 'react';
import { SERVICES, CONTACT_INFO, TESTIMONIALS } from '../constants';
import CTASection from '../components/CTASection';
import { Target, Palette, BarChart3, Briefcase, FileText, ArrowRight, CheckCircle2, Phone, Mail, Star, Zap, Users, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ReactNode> = {
  Target: <Target size={32} />,
  Palette: <Palette size={32} />,
  BarChart3: <BarChart3 size={32} />,
  Briefcase: <Briefcase size={32} />,
  FileText: <FileText size={32} />,
};

const gradients = [
  'from-[#ed1e79] to-[#92278f]',
  'from-[#2e3192] to-[#92278f]',
  'from-[#92278f] to-[#ed1e79]',
  'from-[#2e3192] to-[#ed1e79]',
  'from-[#ed1e79] to-[#2e3192]',
];

const Portfolio: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  return (
    <main className="pt-0 bg-[#030014]">

      {/* ═══════════════════════════════════════════════ */}
      {/* HERO — Instant Impact */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#030014] pt-24 pb-12 sm:pt-20">
        {/* Animated orbs */}
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-0 sm:left-1/4 w-64 h-64 sm:w-[500px] sm:h-[500px] bg-[#ed1e79] rounded-full mix-blend-screen filter blur-[80px] sm:blur-[120px] animate-float-slow" />
          <div className="absolute top-1/3 right-0 sm:right-1/5 w-48 h-48 sm:w-[400px] sm:h-[400px] bg-[#2e3192] rounded-full mix-blend-screen filter blur-[80px] sm:blur-[120px] animate-float-slow delay-1" />
          <div className="absolute bottom-1/4 left-1/3 sm:left-1/2 w-56 h-56 sm:w-[450px] sm:h-[450px] bg-[#92278f] rounded-full mix-blend-screen filter blur-[80px] sm:blur-[120px] animate-float-slow delay-2" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">

            {/* Left — Text */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants}>
                <span className="inline-flex items-center gap-2 py-2 px-4 sm:px-5 rounded-full bg-white/10 border border-white/20 text-white text-[9px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-6 sm:mb-8 backdrop-blur-md">
                  <Zap size={14} className="text-[#ed1e79]" /> Our Portfolio
                </span>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-7xl font-heading font-black tracking-tighter mb-4 sm:mb-6 leading-[0.95]">
                WE <span className="elite-wave-text">BUILD</span>,<br />
                <span className="elite-wave-text">POSITION</span> &<br />
                <span className="elite-wave-text">GROW</span> BRANDS.
              </motion.h1>

              <motion.p variants={itemVariants} className="text-base sm:text-xl text-gray-400 font-light mb-8 sm:mb-10 leading-relaxed max-w-lg">
                We are <span className="text-white font-semibold">The Elite Brand Solutions</span> — a premium branding agency based in Pune. We help businesses dominate their market through strategic branding, stunning design, and data-driven growth.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-12">
                <Link
                  to="/contact"
                  className="bg-gradient-to-r from-[#ed1e79] to-[#92278f] text-white px-6 sm:px-10 py-3.5 sm:py-4 rounded-xl font-black text-xs sm:text-sm uppercase tracking-widest hover:shadow-lg hover:shadow-pink-500/30 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 group"
                >
                  Get Free Consultation
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" size={18} />
                </Link>
                <a
                  href={`tel:${CONTACT_INFO.phones[0]}`}
                  className="glass-panel text-white px-6 sm:px-10 py-3.5 sm:py-4 rounded-xl font-black text-xs sm:text-sm uppercase tracking-widest hover:bg-white/10 transition-all text-center border border-white/10 flex items-center justify-center gap-2"
                >
                  <Phone size={16} /> Call Now
                </a>
              </motion.div>

              {/* Quick stats */}
              <motion.div variants={itemVariants} className="flex gap-6 sm:gap-8 flex-wrap">
                {[
                  { num: '50+', label: 'Brands Built' },
                  { num: '5.0', label: 'Client Rating' },
                  { num: '4+', label: 'Years Experience' },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-xl sm:text-2xl md:text-3xl font-heading font-black text-white">{s.num}</div>
                    <div className="text-[8px] sm:text-[9px] font-bold uppercase tracking-widest text-[#ed1e79]">{s.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Visual Card */}
            <motion.div
              className="relative hidden lg:block"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.4 }}
            >
              <div className="relative z-10">
                {/* Main image */}
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative group">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop"
                    className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-1000"
                    alt="Team Strategy Session"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="text-sm font-bold uppercase tracking-widest text-[#ed1e79] mb-2">Our Approach</div>
                    <div className="text-2xl font-heading font-black text-white">Strategy First. Design Second. Growth Always.</div>
                  </div>
                </div>

                {/* Floating stat card */}
                <motion.div
                  className="absolute -bottom-6 -left-6 bg-black/90 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#ed1e79] to-[#92278f] rounded-xl flex items-center justify-center">
                      <Award size={24} className="text-white" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-lg">Premium Agency</div>
                      <div className="text-gray-400 text-xs">Based in Pune, India</div>
                    </div>
                  </div>
                </motion.div>
              </div>
              <div className="absolute -inset-8 bg-elite-gradient opacity-15 filter blur-[80px] z-0 rounded-full pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/* WHAT WE DO — Clear service intro */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="py-12 sm:py-24 bg-[#030014] relative">
        <div className="absolute top-0 left-0 w-full h-px" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 8px, transparent 8px, transparent 16px)',
        }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-10 sm:mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#ed1e79] font-black tracking-[0.5em] uppercase text-xs mb-4 block">What We Do</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-heading font-black tracking-tighter text-white mb-4 sm:mb-6">
              OUR <span className="elite-wave-text">SERVICES</span>
            </h2>
            <p className="text-base sm:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed px-2">
              From strategy to execution — here's how we transform your business into an industry leader.
            </p>
          </motion.div>

          {/* Service Cards — Each with full details */}
          <div className="space-y-5 sm:space-y-8">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className="group"
              >
                <div className={`rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-500 relative overflow-hidden hover:border-white/20`}>
                  {/* Stitched corner */}
                  <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-dashed border-white/10 group-hover:border-[#ed1e79]/30 rounded-tr-xl transition-colors duration-500" />
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-dashed border-white/10 group-hover:border-[#ed1e79]/30 rounded-bl-xl transition-colors duration-500" />

                  <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-4 sm:gap-8 items-start">
                    {/* Icon + Number */}
                    <div className="flex flex-row md:flex-col items-center md:items-start gap-4">
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${gradients[idx]} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500 shrink-0`}>
                        <span className="text-white">
                          {iconMap[service.icon]}
                        </span>
                      </div>
                      <span className="text-6xl font-heading font-black text-white/5 hidden md:block">0{idx + 1}</span>
                    </div>

                    {/* Content */}
                    <div>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-black text-white mb-2 sm:mb-3 uppercase tracking-tight group-hover:text-[#ed1e79] transition-colors duration-500">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-lg text-gray-300 font-light mb-4 sm:mb-6 leading-relaxed max-w-3xl">
                        {service.details}
                      </p>

                      {/* Features grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
                        {service.features.map((feature, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                            <CheckCircle2 size={16} className="text-[#ed1e79] shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/* WHY ELITE — Trust Signals */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="py-12 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#030014] via-[#0a0520] to-[#030014]" />
        <div className="absolute top-0 left-0 w-full h-px" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 8px, transparent 8px, transparent 16px)',
        }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#ed1e79] font-black tracking-[0.5em] uppercase text-xs mb-4 block">Why Choose Us</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-tighter text-white">
              THE ELITE <span className="elite-wave-text">ADVANTAGE</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: <Target size={28} />, title: 'Strategy First', desc: 'Every project begins with in-depth research and a custom roadmap tailored to your goals.' },
              { icon: <Users size={28} />, title: 'Dedicated Team', desc: 'You get a personal team of designers, strategists, and analysts focused on your brand.' },
              { icon: <Zap size={28} />, title: 'Fast Turnaround', desc: 'Our agile workflows mean your brand goes live fast without compromising on quality.' },
              { icon: <Award size={28} />, title: 'Premium Quality', desc: 'We only take limited clients per quarter to deliver unmatched attention to every detail.' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white/[0.04] border border-white/10 hover:border-[#ed1e79]/30 transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-dashed border-white/10 group-hover:border-[#ed1e79]/30 rounded-tr-lg transition-colors duration-500" />
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#ed1e79] to-[#92278f] flex items-center justify-center mb-6 text-white group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-pink-500/20 transition-all duration-500">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-3 uppercase tracking-tight">{item.title}</h4>
                <p className="text-gray-400 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/* TESTIMONIALS — Social Proof */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="py-12 sm:py-24 bg-[#030014] relative">
        <div className="absolute top-0 left-0 w-full h-px" style={{
          backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 8px, transparent 8px, transparent 16px)',
        }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#ed1e79] font-black tracking-[0.5em] uppercase text-xs mb-4 block">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black tracking-tighter text-white">
              WHAT OUR <span className="elite-wave-text">CLIENTS</span> SAY
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white/[0.04] border border-white/10 hover:border-[#ed1e79]/20 transition-all duration-500 relative group"
              >
                <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-dashed border-white/10 group-hover:border-[#ed1e79]/30 rounded-tl-lg transition-colors duration-500" />
                <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-dashed border-white/10 group-hover:border-[#ed1e79]/30 rounded-br-lg transition-colors duration-500" />

                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6 leading-relaxed font-light">"{t.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-white/10 group-hover:ring-[#ed1e79]/40 transition-all" />
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-sm text-gray-500">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/* CONTACT INFO — Easy to reach */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="py-12 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-elite-gradient opacity-100" />
        <div className="absolute inset-0 bg-black/40" />

        {/* Stitched inner border */}
        <div className="absolute inset-3 sm:inset-6 rounded-xl sm:rounded-[2rem] pointer-events-none z-10" style={{
          border: '2px dashed rgba(255,255,255,0.15)',
        }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-heading font-black tracking-tighter text-white mb-4 sm:mb-6 uppercase">
              Ready to become <span className="italic">Elite?</span>
            </h2>
            <p className="text-base sm:text-xl text-white/80 font-light mb-8 sm:mb-12 max-w-2xl mx-auto px-2">
              Let's discuss how we can transform your brand. Get in touch today — your first consultation is completely free.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-10 sm:mb-16 px-2">
              <Link
                to="/contact"
                className="bg-white text-[#2e3192] px-8 sm:px-12 py-4 sm:py-5 rounded-full font-black text-base sm:text-lg hover:bg-[#ed1e79] hover:text-white transition-all transform hover:scale-105 hover:-translate-y-1 shadow-2xl text-center"
              >
                Start Your Project
              </Link>
              <a
                href={`tel:${CONTACT_INFO.phones[0]}`}
                className="bg-transparent text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full font-black text-base sm:text-lg hover:bg-white/10 transition-all border-2 border-white/50 hover:border-white hover:-translate-y-1 transform flex items-center justify-center gap-3"
              >
                <Phone size={20} /> {CONTACT_INFO.phones[0]}
              </a>
            </div>

            {/* Contact details */}
            <motion.div
              className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 text-white/70 text-xs sm:text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-2 hover:text-white transition-colors break-all sm:break-normal">
                <Mail size={16} className="shrink-0" /> {CONTACT_INFO.email}
              </a>
              <span className="hidden sm:inline text-white/20">|</span>
              <span>Pune, Maharashtra, India</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default Portfolio;
