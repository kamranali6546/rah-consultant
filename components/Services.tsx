
import React from 'react';
import { FileText, Users, Plane, FileCheck, ClipboardCheck, LayoutDashboard, ArrowRight } from 'lucide-react';
import { Service } from '../types';

const servicesData: Service[] = [
  { id: 1, title: "Study Visa Consultation", description: "Our experienced consultants guide you through the entire visa process, offering personalized advice tailored to your goals.", icon: "Users" },
  { id: 2, title: "Document Preparation", description: "We help you gather and review all necessary documents to ensure they meet embassy requirements, reducing rejection risk.", icon: "FileText" },
  { id: 3, title: "Application Assistance", description: "Avoid common mistakes! We assist in accurately completing your visa application forms to ensure all information is correct.", icon: "ClipboardCheck" },
  { id: 4, title: "Interview Preparation", description: "We conduct mock interviews and provide helpful tips to boost your confidence and prepare you for visa interviews.", icon: "Users" },
  { id: 5, title: "Visa Status Tracking", description: "Stay updated! We monitor your application progress and inform you of any updates or additional requirements.", icon: "LayoutDashboard" },
  { id: 6, title: "Tailored Solutions", description: "Every case is unique. We take the time to understand your background and goals to provide customized visa solutions.", icon: "FileCheck" }
];

const IconMap: Record<string, React.ElementType> = {
  Users, FileText, Plane, FileCheck, ClipboardCheck, LayoutDashboard
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 relative overflow-hidden">
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 reveal">
          <div className="max-w-2xl pl-8 border-l-2 border-accent-500">
            <h4 className="text-accent-500 font-mono uppercase tracking-[0.2em] text-xs mb-4">
              What We Offer
            </h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight text-slate-900 dark:text-white">
              Expert Study Visa <br/> Guidance
            </h2>
          </div>
          <div className="hidden md:block font-mono text-xs uppercase tracking-widest text-slate-500">
             Tailored support for <br/> your global journey
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => {
            const Icon = IconMap[service.icon];
            return (
              <div 
                key={service.id}
                className="group relative bg-white/80 dark:bg-primary-900/60 backdrop-blur-md border border-slate-200 dark:border-white/10 p-8 hover:bg-white dark:hover:bg-primary-800/80 transition-all duration-500 hover:-translate-y-1 overflow-hidden reveal rounded-lg shadow-lg"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-accent-500/10 flex items-center justify-center mb-6 text-accent-500 group-hover:bg-accent-500 group-hover:text-white transition-all duration-500 rounded-sm">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-accent-500 dark:group-hover:text-accent-400 transition-colors text-slate-800 dark:text-white">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 dark:text-gray-400 leading-relaxed mb-6 text-sm font-light">
                  {service.description}
                </p>
                
                <div className="w-full h-[1px] bg-slate-200 dark:bg-white/5 mb-4 group-hover:bg-accent-500/50 transition-colors"></div>
                
                <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 dark:text-gray-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                  <span>Learn More</span>
                  <ArrowRight size={12} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Strategy Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 reveal">
            <div className="bg-primary-500 dark:bg-primary-800 p-8 rounded-lg text-white">
                <h4 className="font-bold text-xl mb-2">Planning & Strategy</h4>
                <p className="text-sm opacity-80">Personalized guidance on course, country, and study visa planning for a smooth journey.</p>
            </div>
            <div className="bg-primary-600 dark:bg-primary-700 p-8 rounded-lg text-white">
                <h4 className="font-bold text-xl mb-2">Financial Evaluation</h4>
                <p className="text-sm opacity-80">We review your finances to ensure they meet study visa requirements perfectly.</p>
            </div>
            <div className="bg-accent-500 p-8 rounded-lg text-white">
                <h4 className="font-bold text-xl mb-2">Preparation Series</h4>
                <p className="text-sm opacity-90">A step-by-step guide to interviews and documentation for a smooth application.</p>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Services;
