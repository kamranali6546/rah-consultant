
import React from 'react';
import { Phone, Mail, MapPin, QrCode } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-transparent relative overflow-hidden">
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4 space-y-8 reveal bg-white/60 dark:bg-primary-900/80 backdrop-blur-md p-8 rounded-xl border border-slate-200 dark:border-white/10 shadow-lg">
            <div>
              <h4 className="text-accent-500 font-mono font-bold uppercase tracking-[0.2em] text-xs mb-2">
                 Get Free Consultation
              </h4>
              <h2 className="text-4xl font-serif font-bold text-slate-900 dark:text-white">Contact Us</h2>
            </div>
            
            <p className="text-slate-600 dark:text-slate-400 text-sm font-light leading-relaxed">
              Fill in the form for a call-back within 24 hours. We are here to help you start your global education journey.
            </p>

            <div className="space-y-6 pt-4">
              {[
                { icon: MapPin, title: "Office", val: "3146 Koontz Lane, Multan" },
                { icon: Phone, title: "Phone", val: "03281844002" },
                { icon: Mail, title: "Email", val: "info@rahconsultants.pk" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="text-accent-500 mt-1">
                    <item.icon size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h5 className="font-bold font-mono text-xs uppercase text-slate-800 dark:text-white">{item.title}</h5>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 reveal" style={{ transitionDelay: '200ms' }}>
            
            <div className="bg-slate-100 dark:bg-primary-950 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row w-full max-w-4xl mx-auto border border-slate-200 dark:border-primary-800 relative">
              
              {/* LEFT: MAIN TICKET BODY */}
              <div className="flex-1 p-8 md:p-10 relative">
                 <div className="flex justify-between items-start mb-8 border-b-2 border-slate-300 dark:border-slate-600 pb-4">
                    <div className="flex flex-col">
                       <span className="font-serif font-bold text-2xl text-slate-900 dark:text-white tracking-wide">VISA INQUIRY</span>
                       <span className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-400 font-mono">Start Your Journey</span>
                    </div>
                 </div>

                 <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6" onSubmit={(e) => e.preventDefault()}>
                    
                    <div className="col-span-2 md:col-span-1 group">
                       <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-500 tracking-wider mb-1 font-mono">Name *</label>
                       <input 
                         type="text" 
                         required
                         className="w-full bg-transparent border-b border-slate-300 dark:border-slate-600 py-2 text-lg font-typewriter text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-accent-500 transition-colors uppercase"
                       />
                    </div>

                    <div className="col-span-2 md:col-span-1 group">
                       <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-500 tracking-wider mb-1 font-mono">Phone Number *</label>
                       <input 
                         type="tel" 
                         required
                         className="w-full bg-transparent border-b border-slate-300 dark:border-slate-600 py-2 text-lg font-typewriter text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-accent-500 transition-colors uppercase"
                       />
                    </div>

                     <div className="col-span-2 group">
                       <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-500 tracking-wider mb-1 font-mono">Email *</label>
                       <input 
                         type="email" 
                         required
                         className="w-full bg-transparent border-b border-slate-300 dark:border-slate-600 py-2 text-lg font-typewriter text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-accent-500 transition-colors uppercase"
                       />
                    </div>

                    <div className="col-span-2 md:col-span-1 group">
                       <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-500 tracking-wider mb-1 font-mono">Field of Interest *</label>
                       <input 
                         type="text" 
                         placeholder="e.g. Computer Science"
                         className="w-full bg-transparent border-b border-slate-300 dark:border-slate-600 py-2 text-lg font-typewriter text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:border-accent-500 transition-colors uppercase"
                       />
                    </div>

                    <div className="col-span-2 md:col-span-1 group">
                       <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-500 tracking-wider mb-1 font-mono">Preferred Country</label>
                       <select className="w-full bg-transparent border-b border-slate-300 dark:border-slate-600 py-2 text-lg font-typewriter text-slate-800 dark:text-white focus:outline-none focus:border-accent-500 uppercase cursor-pointer appearance-none">
                          <option className="bg-slate-100 dark:bg-primary-900">Australia</option>
                          <option className="bg-slate-100 dark:bg-primary-900">United Kingdom</option>
                          <option className="bg-slate-100 dark:bg-primary-900">USA</option>
                          <option className="bg-slate-100 dark:bg-primary-900">Canada</option>
                          <option className="bg-slate-100 dark:bg-primary-900">Finland</option>
                          <option className="bg-slate-100 dark:bg-primary-900">Turkey</option>
                          <option className="bg-slate-100 dark:bg-primary-900">Other</option>
                       </select>
                    </div>

                    <div className="col-span-2 md:col-span-1 group">
                       <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-500 tracking-wider mb-1 font-mono">Study Level *</label>
                       <select className="w-full bg-transparent border-b border-slate-300 dark:border-slate-600 py-2 text-lg font-typewriter text-slate-800 dark:text-white focus:outline-none focus:border-accent-500 uppercase cursor-pointer appearance-none">
                          <option className="bg-slate-100 dark:bg-primary-900">Bachelor's</option>
                          <option className="bg-slate-100 dark:bg-primary-900">Master's</option>
                          <option className="bg-slate-100 dark:bg-primary-900">PhD</option>
                          <option className="bg-slate-100 dark:bg-primary-900">Diploma</option>
                       </select>
                    </div>

                    <div className="col-span-2 md:col-span-1 group">
                       <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-500 tracking-wider mb-1 font-mono">Nearest Office</label>
                       <select className="w-full bg-transparent border-b border-slate-300 dark:border-slate-600 py-2 text-lg font-typewriter text-slate-800 dark:text-white focus:outline-none focus:border-accent-500 uppercase cursor-pointer appearance-none">
                          <option className="bg-slate-100 dark:bg-primary-900">Multan HQ</option>
                          <option className="bg-slate-100 dark:bg-primary-900">Lahore</option>
                          <option className="bg-slate-100 dark:bg-primary-900">Islamabad</option>
                       </select>
                    </div>


                    <div className="col-span-2 mt-4">
                       <button className="w-full bg-accent-500 hover:bg-accent-600 text-white py-4 font-bold tracking-[0.2em] uppercase text-xs transition-all hover:shadow-[0_0_20px_rgba(132,189,0,0.3)] flex justify-center items-center gap-2 rounded-sm">
                          Get Free Consultation
                       </button>
                    </div>
                 </form>
              </div>

              {/* RIGHT: STUB */}
              <div className="md:w-[30%] bg-slate-200 dark:bg-primary-950 border-t md:border-t-0 md:border-l-2 border-dashed border-slate-400 dark:border-slate-600 relative p-8 flex flex-col justify-between perforated-left">
                 
                 <div className="text-center md:text-left">
                    <span className="font-bold text-xl text-slate-900 dark:text-white font-serif block mb-1">RAH</span>
                    <span className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-slate-500 block">Consultants</span>
                 </div>

                 <div className="space-y-4 my-6">
                    <div>
                       <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-500 font-bold">Status</span>
                       <span className="block text-2xl font-mono font-bold text-slate-800 dark:text-white">OPEN</span>
                    </div>
                    <div>
                       <span className="block text-[10px] uppercase text-slate-500 dark:text-slate-500 font-bold">Priority</span>
                       <span className="block text-2xl font-mono font-bold text-accent-500">VISA</span>
                    </div>
                 </div>

                 <div className="w-full overflow-hidden">
                    <p className="font-barcode text-4xl text-center md:text-left text-slate-800 dark:text-white whitespace-nowrap opacity-50">
                      *STUDY*
                    </p>
                 </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
