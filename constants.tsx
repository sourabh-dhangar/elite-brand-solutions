
import React from 'react';
import { 
  BarChart3, 
  Palette, 
  Target, 
  Briefcase, 
  FileText 
} from 'lucide-react';
import { Service, Testimonial, FAQItem } from './types';

export const BRAND_NAME = "The Elite Brand Solutions";
export const TAGLINE = "Build. Position. Grow.";

export const CONTACT_INFO = {
  address: "Badrikedar Plazza, B-wing, 2nd Floor, Kavade Nagar, Lane No-3, Pimple Gurav, New Sangvi, Pune, 411027.",
  phones: ["9702863200", "9960863200"],
  email: "elitebrandsolutions@gmail.com",
  website: "www.elitebrandsolution.com",
  whatsapp: "919702863200"
};

export const SERVICES: Service[] = [
  {
    id: "brand-strategy",
    title: "Brand Strategy",
    description: "Managing your brand social media presence.",
    icon: "Target",
    details: "We don't just post; we position. Our brand strategy involves a deep-dive audit of your current market standing, followed by a roadmap that aligns your digital voice with your business goals. We engineer viral moments and sustainable growth.",
    features: [
      "Competitor Analysis & Market Gap Identification",
      "Voice & Tone Development",
      "Social Media Calendar Management",
      "Crisis Management Protocols",
      "Influencer Outreach Strategy"
    ]
  },
  {
    id: "brand-design",
    title: "Brand Design",
    description: "Logo-Web pages, Videography.",
    icon: "Palette",
    details: "Visuals are the language of the elite. From pixel-perfect logos to cinematic videography, we create aesthetic ecosystems that command attention. Our design philosophy translates your core values into visual assets that are impossible to ignore.",
    features: [
      "High-End Logo & Identity Systems",
      "UI/UX Website Design",
      "4K Corporate Videography",
      "Packaging Design",
      "Brand Guidelines Documentation"
    ]
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    description: "Customising customer data.",
    icon: "BarChart3",
    details: "Intuition is good; data is better. We utilize advanced analytics tools to track user behavior, converting raw numbers into actionable insights. We help you understand exactly who your customer is, what they want, and how to sell to them efficiently.",
    features: [
      "Customer Segmentation Models",
      "Conversion Rate Optimization (CRO)",
      "Sales Funnel Tracking",
      "ROI Performance Reports",
      "A/B Testing Frameworks"
    ]
  },
  {
    id: "business-consulting",
    title: "Business Consulting",
    description: "Stay one step ahead of the industry.",
    icon: "Briefcase",
    details: "We act as your external C-Suite. Our consulting services focus on operational efficiency, market expansion, and legacy building. We identify bottlenecks in your workflow and provide elite-level solutions to scale your operations.",
    features: [
      "Business Model Innovation",
      "Workflow Automation Strategies",
      "Market Entry Strategies",
      "Executive Leadership Coaching",
      "Financial Forecasting"
    ]
  },
  {
    id: "brand-profile",
    title: "Brand Profile",
    description: "Managing and creating brand stories, Copyrighting and editing content management.",
    icon: "FileText",
    details: "Your story is your strongest asset. We craft compelling narratives that resonate emotionally with your audience. From website copy to press releases, every word is chosen to persuade, convert, and retain high-value clients.",
    features: [
      "Professional Copywriting",
      "Brand Storytelling Workshops",
      "SEO Content Strategy",
      "Press Release Management",
      "Blog & Article Curating"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    role: "CEO, TechFlow Solutions",
    content: "The Elite Brand Solutions transformed our digital presence. Their brand strategy is second to none.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "2",
    name: "Anjali Gupta",
    role: "Marketing Director, LuxEstate",
    content: "Exceptional design work! They understood our brand ethos and delivered a stunning visual identity.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "3",
    name: "Vikram Singh",
    role: "Founder, GreenVibe",
    content: "Data-driven insights from Elite helped us pivot our business model profitably. Highly recommended.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How long does a branding project take?",
    answer: "Typically, a full branding project takes 4-8 weeks depending on the scope of work and revisions."
  },
  {
    question: "Do you offer social media management?",
    answer: "Yes, our Brand Strategy service includes comprehensive social media presence management."
  },
  {
    question: "What industries do you specialize in?",
    answer: "We work across various industries including Tech, Real Estate, Retail, and Hospitality."
  },
  {
    question: "Can you help with rebranding existing businesses?",
    answer: "Absolutely. We specialize in positioning and growing established brands through modern design and strategy."
  },
  {
    question: "How do I get started?",
    answer: "Simply click 'Get a Free Consultation' or fill out our contact form, and our team will reach out within 24 hours."
  }
];
