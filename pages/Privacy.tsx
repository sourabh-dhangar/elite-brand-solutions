
import React from 'react';
import { BRAND_NAME } from '../constants';
import { Shield, Lock, Eye, Database, Mail, FileText } from 'lucide-react';
import CTASection from '../components/CTASection';

const Privacy: React.FC = () => {
  const sections = [
    {
      icon: <Database className="text-[#ed1e79]" size={28} />,
      title: "1. Information We Collect",
      content: "We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our services, such as your name, email address, phone number, and company name. We may also collect anonymous usage data to improve our digital infrastructure."
    },
    {
      icon: <Eye className="text-[#2e3192]" size={28} />,
      title: "2. How We Use Your Information",
      content: "We use the information we collect to provide, improve, and personalize our services, to communicate with you about your inquiries, and for marketing purposes with your consent. We do not sell your personal data to third parties."
    },
    {
      icon: <Lock className="text-violet-600" size={28} />,
      title: "3. Data Security",
      content: "We implement appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure."
    },
    {
      icon: <Mail className="text-amber-500" size={28} />,
      title: "4. Contact Us",
      content: "If you have questions about this policy or our data practices, you may contact our compliance team directly at elitebrandsolutions@gmail.com."
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 pb-48 overflow-hidden bg-elite-gradient">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white pt-10">
            <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-md rounded-2xl mb-6 shadow-xl border border-white/10">
               <Shield size={32} className="text-white" />
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-black tracking-tighter mb-6 leading-none animate-reveal-up">
              PRIVACY POLICY
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed animate-reveal-up delay-1">
              Your trust is our asset. We are committed to protecting your personal information with elite standards.
            </p>
            <div className="mt-8 text-xs font-black uppercase tracking-widest text-white/60 bg-white/5 inline-block px-4 py-2 rounded-full border border-white/10">
              Last Updated: {new Date().toLocaleDateString()}
            </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative -mt-24 pb-24 px-4 sm:px-6 lg:px-8 z-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-16 border border-gray-100">
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="lead text-xl text-gray-500 mb-12 font-light border-l-4 border-[#ed1e79] pl-6 italic">
                At {BRAND_NAME}, we prioritize your privacy. This policy outlines how we handle your data with the utmost care and professionalism.
              </p>
              
              <div className="grid gap-12">
                {sections.map((section, idx) => (
                  <div key={idx} className="flex flex-col md:flex-row gap-6 animate-reveal-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 shadow-sm">
                      {section.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h3>
                      <p className="leading-relaxed text-gray-600">{section.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-16 p-8 bg-gray-50 rounded-3xl border border-gray-100 text-center">
                 <FileText className="mx-auto text-gray-400 mb-4" size={32} />
                 <p className="text-sm text-gray-500">
                   By using our website, you hereby consent to our Privacy Policy and agree to its terms.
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

export default Privacy;
