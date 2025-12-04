
import React, { useEffect, useState } from 'react';
import { ArrowRight, Globe, Plane } from 'lucide-react';
import { NavItem } from '../types';

interface HeroProps {
  scrollToSection: (section: NavItem) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-start bg-transparent pointer-events-none">
      
      <div className="relative z-20 container mx-auto px-6 md:px-12 flex flex-col items-start pt-20 pointer-events-auto">
        <div className="md:w-4/5 space-y-8 text-left">
          
          <h4 className={`text-accent-500 font-bold tracking-[0.2em] uppercase text-sm mb-4 flex items-center gap-3 transition-all duration-1000 delay-100 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <span className="w-12 h-[2px] bg-accent-500"></span>
            Empowering Global Education
          </h4>

          <h1 className={`text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-[1.1] text-slate-900 dark:text-white transition-all duration-1000 delay-300 drop-shadow-sm dark:drop-shadow-lg ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            Make Your <br/>
            <span className="text-accent-500">Study Abroad</span> <br/>
            <span className="italic font-light relative inline-block text-slate-700 dark:text-slate-300">
              Dream a Reality.
            </span>
          </h1>
          
          <p className={`text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl font-light leading-relaxed transition-all duration-1000 delay-500 font-sans drop-shadow-sm dark:drop-shadow-md ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            We provide expert study visa consulting with personalized guidance to help students navigate the application process smoothly. From choosing the right program to preparing documentation, we support you every step of the way toward your goal of studying abroad.
          </p>
          
          <div className={`flex flex-col sm:flex-row gap-5 pt-8 transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <button 
              onClick={() => scrollToSection(NavItem.CONTACT)}
              className="px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white font-bold tracking-widest uppercase text-xs transition-all flex items-center justify-center gap-3 group shadow-xl shadow-accent-500/20 rounded-sm"
            >
              Free Consultation
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
            </button>
            <button 
              onClick={() => scrollToSection(NavItem.DESTINATIONS)}
              className="px-8 py-4 bg-white/60 dark:bg-primary-900/60 border border-slate-300 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/30 hover:bg-white/80 dark:hover:bg-primary-800/60 text-slate-900 dark:text-white font-medium tracking-widest uppercase text-xs transition-all backdrop-blur-sm rounded-sm flex items-center gap-2"
            >
              <Globe size={16} />
              Explore Destinations
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
