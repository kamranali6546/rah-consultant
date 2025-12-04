
import React from 'react';
import { Destination } from '../types';
import { MapPin, Globe } from 'lucide-react';

const destinationsData: Destination[] = [
  { id: 1, country: "Australia", imageUrl: "https://images.unsplash.com/photo-1523482580672-01e6f0fa7b79?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", description: "Top-tier education and vibrant lifestyle." },
  { id: 2, country: "United Kingdom", imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", description: "World-renowned universities and heritage." },
  { id: 3, country: "USA", imageUrl: "https://images.unsplash.com/photo-1508433957232-3107f5fd5995?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", description: "Diverse opportunities and innovation." },
  { id: 4, country: "Canada", imageUrl: "https://images.unsplash.com/photo-1517935706615-2717063c2225?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", description: "Welcoming culture and high quality of life." },
  { id: 5, country: "Finland", imageUrl: "https://images.unsplash.com/photo-1521319200874-a69074b1c7dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", description: "World's best education system." },
  { id: 6, country: "Turkey", imageUrl: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", description: "Bridge between East and West." }
];

const Destinations: React.FC = () => {
  return (
    <section id="destinations" className="py-32 bg-transparent relative">
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 reveal bg-white/60 dark:bg-primary-900/60 backdrop-blur-md p-8 rounded-xl border border-slate-200 dark:border-white/10">
          <div>
             <h4 className="text-accent-500 font-mono font-bold uppercase tracking-[0.2em] text-xs mb-4 flex items-center gap-2">
                <Globe size={16} />
                Global Opportunities
             </h4>
             <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">Study Destinations</h2>
          </div>
          
          <div className="text-right hidden md:block">
              <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xs">
                  Explore the best countries for international students and find your perfect academic home.
              </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinationsData.map((dest, idx) => (
            <div 
              key={dest.id} 
              className="group relative h-[400px] cursor-pointer bg-slate-200 dark:bg-primary-900 shadow-xl hover:shadow-accent-500/20 transition-all duration-500 reveal border-2 border-white dark:border-primary-800 transform hover:-translate-y-2 rounded-lg overflow-hidden"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="absolute inset-0">
                <img 
                  src={dest.imageUrl} 
                  alt={dest.country} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 dark:opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
              </div>

              <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform rotate-12">
                 <div className="w-20 h-20 border-2 border-accent-500 rounded-full flex items-center justify-center text-accent-500 font-mono text-[10px] uppercase font-bold text-center leading-tight tracking-widest p-1 bg-black/60 backdrop-blur-sm">
                    Study<br/>Visa
                 </div>
              </div>
              
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-2 text-accent-500 text-xs font-mono uppercase tracking-widest mb-2">
                    <MapPin size={12} />
                    Destination
                  </div>
                  <h3 className="text-white text-3xl font-serif mb-2 drop-shadow-md">{dest.country}</h3>
                  <p className="text-slate-200 text-sm font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 drop-shadow-sm">{dest.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
