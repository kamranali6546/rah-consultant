
import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, ArrowUp, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 dark:bg-primary-950 text-slate-600 dark:text-white pt-24 pb-8 border-t border-slate-200 dark:border-white/5 relative overflow-hidden transition-colors duration-500">
      {/* Background Graphic */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-500 via-primary-500 to-accent-500 opacity-30"></div>
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex flex-col select-none">
                <div className="flex items-end gap-1">
                  <div className="relative w-10 h-12">
                    <svg viewBox="0 0 100 120" fill="none" className="w-full h-full overflow-visible">
                        {/* Graduation Cap */}
                        <path d="M-10 35 L20 20 L50 35 L20 50 Z" fill="#84BD00" />
                        <path d="M-5 38 V55" stroke="#84BD00" strokeWidth="3" />

                        {/* Left Loop */}
                        <rect x="15" y="45" width="25" height="55" rx="8" stroke="currentColor" strokeWidth="8" className="text-primary-500 dark:text-white" fill="none" />

                        {/* Middle Bar */}
                        <path d="M60 100 L60 35" stroke="currentColor" strokeWidth="8" className="text-primary-500 dark:text-white" />
                        <path d="M56 35 L64 25 L64 100 L56 100 Z" fill="currentColor" className="text-primary-500 dark:text-white" />

                        {/* Right Bar */}
                        <path d="M85 100 L85 15" stroke="currentColor" strokeWidth="8" className="text-primary-500 dark:text-white" />
                        <path d="M81 15 L89 5 L89 100 L81 100 Z" fill="currentColor" className="text-primary-500 dark:text-white" />
                    </svg>
                  </div>
                  <span className="text-4xl font-bold font-sans tracking-tight text-accent-500 leading-[0.8] mb-1 transform translate-y-1">RAH</span>
                </div>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-primary-500 dark:text-white leading-none ml-1 mt-1">
                  CONSULTANTS PVT LTD
                </span>
            </div>
            <p className="text-slate-500 dark:text-gray-400 text-sm leading-relaxed font-light">
              We provide expert study visa consultation services to ensure a smooth, successful application process for students pursuing international education.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:bg-accent-500 hover:text-white transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:bg-accent-500 hover:text-white transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:bg-accent-500 hover:text-white transition-all duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:bg-accent-500 hover:text-white transition-all duration-300">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-gray-400 hover:bg-accent-500 hover:text-white transition-all duration-300">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 font-serif text-slate-900 dark:text-white">Quick Links</h4>
            <ul className="space-y-4 text-slate-500 dark:text-gray-400 text-sm">
              <li><a href="#home" className="hover:text-accent-500 transition-colors flex items-center gap-2 group"><span className="w-0 group-hover:w-2 h-[1px] bg-accent-500 transition-all duration-300"></span> Home</a></li>
              <li><a href="#about" className="hover:text-accent-500 transition-colors flex items-center gap-2 group"><span className="w-0 group-hover:w-2 h-[1px] bg-accent-500 transition-all duration-300"></span> About</a></li>
              <li><a href="#destinations" className="hover:text-accent-500 transition-colors flex items-center gap-2 group"><span className="w-0 group-hover:w-2 h-[1px] bg-accent-500 transition-all duration-300"></span> Study Abroad</a></li>
              <li><a href="#services" className="hover:text-accent-500 transition-colors flex items-center gap-2 group"><span className="w-0 group-hover:w-2 h-[1px] bg-accent-500 transition-all duration-300"></span> Services</a></li>
              <li><a href="#contact" className="hover:text-accent-500 transition-colors flex items-center gap-2 group"><span className="w-0 group-hover:w-2 h-[1px] bg-accent-500 transition-all duration-300"></span> Contact Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6 font-serif text-slate-900 dark:text-white">Services</h4>
            <ul className="space-y-4 text-slate-500 dark:text-gray-400 text-sm">
              <li><a href="#" className="hover:text-accent-500 transition-colors">Career Counseling</a></li>
              <li><a href="#" className="hover:text-accent-500 transition-colors">University Selection</a></li>
              <li><a href="#" className="hover:text-accent-500 transition-colors">Scholarship Guidance</a></li>
              <li><a href="#" className="hover:text-accent-500 transition-colors">Application Support</a></li>
              <li><a href="#" className="hover:text-accent-500 transition-colors">Interview Coaching</a></li>
              <li><a href="#" className="hover:text-accent-500 transition-colors">Pre-Departure Briefing</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 font-serif text-slate-900 dark:text-white">Contact Us</h4>
            <div className="space-y-4 text-slate-500 dark:text-gray-400 text-sm font-light">
              <p className="font-bold text-accent-500">03281844002</p>
              <p>3146 Koontz Lane, Multan</p>
            </div>
            
            <div className="mt-6">
              <p className="text-slate-500 dark:text-gray-400 text-sm mb-2 font-light">Newsletter</p>
              <div className="flex border border-slate-300 dark:border-gray-700 p-1 rounded-sm">
                <input type="email" placeholder="Your email" className="bg-transparent text-slate-900 dark:text-white px-4 py-2 w-full focus:outline-none text-sm placeholder-slate-400 dark:placeholder-gray-500" />
                <button className="bg-accent-500 px-4 py-2 text-white hover:bg-accent-600 transition-colors">
                  <ArrowUp size={18} className="rotate-45" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 dark:text-gray-500 text-xs">
          <p>&copy; {new Date().getFullYear()} RAH Consultants. All Rights Reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-2">
            <span>Privacy Policy</span>
            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
            <span>Terms of Service</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
