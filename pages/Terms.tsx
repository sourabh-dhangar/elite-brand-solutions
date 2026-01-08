
import React from 'react';
import { BRAND_NAME } from '../constants';
import { Scale, FileCheck, AlertCircle, Copyright, ScrollText } from 'lucide-react';
import CTASection from '../components/CTASection';

const Terms: React.FC = () => {
  const terms = [
    {
      icon: <FileCheck className="text-[#2e3192]" size={24} />,
      title: "1. Acceptance of Terms",
      content: `By accessing this website, we assume you accept these terms and conditions. Do not continue to use ${BRAND_NAME} if you do not agree to all of the terms and conditions stated on this page.`
    },
    {
      icon: <ScrollText className="text-[#ed1e79]" size={24} />,
      title: "2. Service Agreement",
      content: `Each service provided by ${BRAND_NAME} is subject to a specific proposal and agreement signed by both parties. The terms of that agreement will prevail over these general terms. We reserve the right to refuse service to anyone for any reason at any time.`
    },
    {
      icon: <Copyright className="text-violet-600" size={24} />,
      title: "3. Intellectual Property",
      content: `Unless otherwise stated, ${BRAND_NAME} and/or its licensors own the intellectual property rights for all material on this website. All intellectual property rights are reserved. You may not republish, sell, rent, or sub-license material from our website.`
    },
    {
      icon: <AlertCircle className="text-amber-500" size={24} />,
      title: "4. Limitation of Liability",
      content: `In no event shall ${BRAND_NAME}, nor any of its officers, directors, and employees, be held liable for anything arising out of or in any way connected with your use of this website. We do not warrant that the website will be uninterrupted or error-free.`
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 pb-48 overflow-hidden bg-[#030014]">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#2e3192] opacity-20 blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-[#ed1e79] opacity-10 blur-[100px]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white pt-10">
            <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-md rounded-2xl mb-6 shadow-xl border border-white/10">
               <Scale size={32} className="text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tighter mb-6 leading-none animate-reveal-up">
              TERMS OF USE
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed animate-reveal-up delay-1">
              Please read these terms carefully before using our services. They define the legal framework of our partnership.
            </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative -mt-24 pb-24 px-4 sm:px-6 lg:px-8 z-20">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
            {/* Header Strip */}
            <div className="bg-gray-100 px-8 py-4 border-b border-gray-200 flex justify-between items-center">
              <span className="text-xs font-black uppercase tracking-widest text-gray-400">Legal Document</span>
              <span className="text-xs font-bold text-gray-400">Ref: ELITE-TC-2024</span>
            </div>

            <div className="p-8 md:p-16">
              <p className="text-xl text-gray-700 mb-12 font-light">
                Welcome to <span className="font-bold text-[#2e3192]">{BRAND_NAME}</span>. These terms and conditions outline the rules and regulations for the use of our digital assets and services.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {terms.map((term, idx) => (
                  <div key={idx} className="bg-gray-50 p-8 rounded-3xl hover:shadow-lg transition-shadow border border-gray-100 group">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center border border-gray-100 group-hover:scale-110 transition-transform">
                        {term.icon}
                      </div>
                      <h3 className="text-lg font-black uppercase tracking-tight text-gray-900">{term.title}</h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed text-justify">
                      {term.content}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-16 border-t border-gray-100 pt-10">
                <h3 className="text-lg font-black uppercase tracking-tight text-gray-900 mb-4">Governing Law</h3>
                <p className="text-gray-600 leading-relaxed">
                  These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <CTASection />
    </div>
  );
};

export default Terms;
