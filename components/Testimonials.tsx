
import React from 'react';
import { Quote, CheckCircle, Star, Plane } from 'lucide-react';
import { Testimonial } from '../types';

const testimonialData: Testimonial[] = [
  { id: 1, name: "Zeeshan Kashif", role: "Student", text: "RAH Consultants helped me choose the right university and course based on my goals. So grateful!" },
  { id: 2, name: "Ali Akbar", role: "Student", text: "I was confused about the visa process, but they explained everything clearly. Thank you!" },
  { id: 3, name: "Ahmad Khan", role: "Student", text: "RAH Consultants guided me through every step of my student visa process. Super helpful and professional!" },
  { id: 4, name: "Alina", role: "Student", text: "Thanks to RAH Consultants, I'm now studying in Canada! Highly recommend their team." },
  { id: 5, name: "Shaikh Wasif", role: "Student", text: "Smooth process from start to finish. The staff was always available to answer my questions." },
  { id: 6, name: "Asad Tariq", role: "Student", text: "I applied for my Australia student visa through RAH Consultants—got it approved quickly and stress-free!" },
  { id: 7, name: "Fatima Zahid", role: "Student", text: "They really care about students and provide genuine guidance. I felt supported the whole way." }
];

// Double the data for seamless loop
const marqueeData = [...testimonialData, ...testimonialData];

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-32 relative overflow-hidden bg-gradient-to-b from-transparent to-primary-50 dark:to-primary-900/20">
      
      {/* Background Graphic */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
         <svg width="100%" height="100%">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
               <circle cx="2" cy="2" r="1" fill="currentColor" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
         </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end reveal">
          <div>
             <h4 className="text-accent-500 font-mono font-bold uppercase tracking-[0.2em] text-xs mb-4 flex items-center gap-2">
                <Star size={14} className="fill-current" />
                Success Stories
             </h4>
             <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white leading-tight">
                Trusted by Our Clients
             </h2>
          </div>
          <div className="hidden md:block">
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-accent-500 fill-accent-500" />)}
                  </span>
                  <span className="font-bold text-slate-900 dark:text-white">5.0</span>
                  <span>Average Rating</span>
              </div>
          </div>
        </div>
      </div>

      {/* Marquee Row 1 (Left) */}
      <div className="flex w-full overflow-hidden mb-8 mask-gradient">
        <div className="flex gap-6 animate-scroll hover:[animation-play-state:paused] w-max px-3">
          {marqueeData.map((item, idx) => (
             <TestimonialCard key={`row1-${idx}`} item={item} />
          ))}
        </div>
      </div>

      {/* Marquee Row 2 (Right) */}
      <div className="flex w-full overflow-hidden mask-gradient">
        <div className="flex gap-6 animate-scroll-reverse hover:[animation-play-state:paused] w-max px-3">
          {marqueeData.map((item, idx) => (
             <TestimonialCard key={`row2-${idx}`} item={item} variant="alt" />
          ))}
        </div>
      </div>

    </section>
  );
};

const TestimonialCard: React.FC<{ item: Testimonial, variant?: 'default' | 'alt' }> = ({ item, variant = 'default' }) => (
  <div className={`
    w-[350px] md:w-[400px] flex-shrink-0 p-8 rounded-2xl border transition-all duration-300 relative group
    ${variant === 'default' 
       ? 'bg-white/80 dark:bg-primary-900/60 border-slate-200 dark:border-white/10 hover:border-accent-500' 
       : 'bg-slate-50 dark:bg-primary-950/80 border-slate-200 dark:border-white/5 hover:border-accent-500'}
    backdrop-blur-sm shadow-sm hover:shadow-xl hover:-translate-y-1
  `}>
    {/* Approved Stamp */}
    <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-100 transition-opacity duration-500 rotate-12">
       <div className="border-2 border-accent-500 text-accent-500 px-2 py-1 text-[10px] font-mono font-bold uppercase rounded-sm tracking-widest flex items-center gap-1">
          <CheckCircle size={10} /> Approved
       </div>
    </div>

    <Quote className="text-accent-500 mb-6 opacity-30" size={40} />
    
    <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-6 font-light h-[80px] overflow-hidden">
       "{item.text}"
    </p>
    
    <div className="flex items-center gap-4 pt-6 border-t border-slate-100 dark:border-white/5">
       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
          {item.name.charAt(0)}
       </div>
       <div>
          <h5 className="font-bold text-slate-900 dark:text-white text-sm font-serif">{item.name}</h5>
          <div className="flex items-center gap-1.5">
             <Plane size={10} className="text-slate-400" />
             <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest">{item.role}</span>
          </div>
       </div>
    </div>
  </div>
);

export default Testimonials;
