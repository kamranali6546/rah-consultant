import React, { useState, useEffect } from 'react';
import { NavItem } from '../types';
import { Menu, X, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  activeSection: NavItem;
  scrollToSection: (section: NavItem) => void;
  toggleTheme: () => void;
  isDarkMode: boolean;
}

const Header: React.FC<HeaderProps> = ({ activeSection, scrollToSection, toggleTheme, isDarkMode }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: NavItem.HOME, label: 'Home' },
    { id: NavItem.ABOUT, label: 'About' },
    { id: NavItem.SERVICES, label: 'Expertise' },
    { id: NavItem.DESTINATIONS, label: 'Destinations' },
    { id: NavItem.CONTACT, label: 'Contact' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out border-b border-transparent backdrop-blur-xl ${
          isScrolled 
            ? 'bg-white/90 dark:bg-primary-950/95 py-3 border-slate-200/50 dark:border-white/10 shadow-lg' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* RAH Custom Logo */}
          <div 
            className="flex items-end gap-3 cursor-pointer group select-none"
            onClick={() => scrollToSection(NavItem.HOME)}
          >
            {/* Tower Icon Construction */}
            <div className="flex items-end gap-[3px] h-10 pb-1">
              <div className="w-[6px] h-6 bg-primary-500 dark:bg-primary-500 rounded-t-sm"></div>
              <div className="w-[6px] h-8 bg-primary-500 dark:bg-primary-500 rounded-t-sm"></div>
              <div className="w-[6px] h-10 bg-primary-500 dark:bg-primary-500 rounded-t-sm relative">
                {/* Graduation Cap Hint */}
                 <div className="absolute -top-3 -left-4 w-6 h-6 text-accent-500 dark:text-accent-500 transform -rotate-12">
                   <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2-1-2 1zM2 7v6h2V7L2 7zm18 6h2V7l-2 5z"/></svg>
                 </div>
              </div>
            </div>

            <div className="flex flex-col justify-end h-10">
              <span className="text-4xl font-bold font-sans leading-none tracking-tighter text-accent-500 dark:text-accent-500 transform translate-y-1">
                RAH
              </span>
              <span className="text-[10px] font-bold tracking-[0.05em] uppercase text-primary-500 dark:text-white leading-none mb-0.5">
                CONSULTANTS PVT LTD
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`relative text-sm font-medium tracking-widest uppercase py-2 transition-all duration-300 hover:text-accent-500 group ${
                  activeSection === link.id
                    ? 'text-accent-500'
                    : 'text-slate-700 dark:text-white/90'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-accent-500 transform origin-left transition-transform duration-300 ${
                   activeSection === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </button>
            ))}
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 text-primary-500 dark:text-accent-500 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 text-primary-500 dark:text-accent-500 transition-colors"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              className="p-2 text-slate-800 dark:text-white hover:text-accent-500 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div 
        className={`fixed inset-0 bg-white dark:bg-primary-950 z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => {
              scrollToSection(link.id);
              setIsMobileMenuOpen(false);
            }}
            className={`text-2xl font-serif font-light ${
              activeSection === link.id ? 'text-accent-500 italic' : 'text-slate-800 dark:text-white'
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  );
};

export default Header;