
import React from 'react';
import { Check, Target, Eye, Globe, Award, ShieldCheck, UserCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Intro Block */}
        <div className="mb-24 flex flex-col md:flex-row gap-12 items-center reveal">
           <div className="w-full md:w-1/2">
             <h4 className="text-accent-500 font-bold uppercase tracking-[0.2em] text-xs mb-4 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-accent-500"></span>
                Who We Are
              </h4>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white leading-tight mb-6">
                Providing Solutions For All Your Study Visa Needs
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg font-light">
                 We are a dedicated study visa consultancy committed to guiding students and professionals through every step of their international journey — from application to approval — with expert advice and personalized support.
              </p>
           </div>
           <div className="w-full md:w-1/2 bg-white/60 dark:bg-primary-900/40 backdrop-blur-md p-8 rounded-xl border border-slate-200 dark:border-white/10 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                 <div className="p-3 bg-accent-500 rounded-full text-white">
                    <Globe size={32} />
                 </div>
                 <div>
                    <span className="block text-3xl font-bold text-slate-900 dark:text-white">25+</span>
                    <span className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-widest">Countries Trusted</span>
                 </div>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                 Trusted in more than 25+ countries in the world. We provide smart, personalized study visa solutions designed to maximize your success.
              </p>
           </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 reveal">
           <div className="group bg-slate-50 dark:bg-primary-900 p-8 rounded-xl border border-slate-200 dark:border-white/5 hover:border-accent-500 transition-all duration-300">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-800 text-accent-500 flex items-center justify-center rounded-lg mb-6 group-hover:bg-accent-500 group-hover:text-white transition-colors">
                 <Eye size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">Our Vision</h3>
              <p className="text-slate-600 dark:text-slate-400">
                 To empower individuals with trusted guidance for successful global migration and study opportunities.
              </p>
           </div>

           <div className="group bg-slate-50 dark:bg-primary-900 p-8 rounded-xl border border-slate-200 dark:border-white/5 hover:border-accent-500 transition-all duration-300">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-800 text-accent-500 flex items-center justify-center rounded-lg mb-6 group-hover:bg-accent-500 group-hover:text-white transition-colors">
                 <Target size={24} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 dark:text-white mb-4">Our Mission</h3>
              <p className="text-slate-600 dark:text-slate-400">
                 Our mission is to provide reliable visa support for a smooth path to global education.
              </p>
           </div>
        </div>

        {/* Why Choose Us */}
        <div className="relative reveal">
           <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-4">Why Choose RAH Consultants</h2>
              <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
                 Invest in your future with global study opportunities. Start your global education journey with expert study visa guidance.
              </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                 { title: "Visa Experts", desc: "Years of experience in study visa processing, ensuring accurate documentation and faster approvals.", icon: Award },
                 { title: "High Success", desc: "Strong track record of successful student visa approvals thanks to our expert guidance.", icon: Check },
                 { title: "Personal Guidance", desc: "One-on-one support from expert counselors tailored to your goals and study plans.", icon: UserCheck },
                 { title: "Student Trusted", desc: "Thousands trust RAH Consultants for honest advice and successful results.", icon: ShieldCheck }
              ].map((item, idx) => (
                 <div key={idx} className="bg-white/80 dark:bg-primary-900/60 backdrop-blur-sm p-6 rounded-lg border border-slate-200 dark:border-white/10 hover:-translate-y-2 transition-transform duration-300">
                    <item.icon className="text-accent-500 mb-4" size={32} strokeWidth={1.5} />
                    <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{item.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                 </div>
              ))}
           </div>
        </div>

      </div>
    </section>
  );
};

export default About;
