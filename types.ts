
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details?: string; // Long description for the popup
  features?: string[]; // Bullet points for the popup
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}
