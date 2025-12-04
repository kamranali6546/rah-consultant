
import React, { useState, useEffect, useRef, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Destinations from './components/Projects'; // Repurposed for Destinations
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIConsultant from './components/AIConsultant';
import { NavItem } from './types';

// --- FLIGHT PATH CONFIGURATION ---
// X values are percentages (0-100). Y values are percentages of total document height.
// Starts from Right (Gate) -> Merges to Center -> Takes off.
const FLIGHT_PATH_POINTS = [
  { x: 95, y: 0.00 },
  { x: 90, y: 0.05 },
  { x: 85, y: 0.08 },
  { x: 50, y: 0.15 }, // Merges to center early
  { x: 50, y: 1.00 }  // Perfectly straight line to the end
];

// --- REALISTIC EMIRATES A380 COMPONENT ---
const EmiratesPlaneSVG = () => (
  <svg viewBox="0 0 500 500" className="w-full h-full overflow-visible drop-shadow-2xl">
    <defs>
      <linearGradient id="fuselageWhite" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f8fafc" /> 
        <stop offset="50%" stopColor="#ffffff" /> 
        <stop offset="100%" stopColor="#e2e8f0" /> 
      </linearGradient>

      <linearGradient id="wingComp" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#cbd5e1" />
        <stop offset="100%" stopColor="#94a3b8" />
      </linearGradient>

      <radialGradient id="intake" cx="50%" cy="50%" r="50%">
        <stop offset="80%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#000000" />
      </radialGradient>
    </defs>

    {/* Rotated 90deg to point RIGHT (+X) by default, which is standard for motion paths */}
    <g transform="translate(250, 250) rotate(90) scale(0.65) translate(0, -100)">
      {/* Wings */}
      <path d="M -45 10 L -280 160 L -280 190 L -50 140 Z" fill="url(#wingComp)" stroke="#94a3b8" strokeWidth="1" />
      <path d="M 45 10 L 280 160 L 280 190 L 50 140 Z" fill="url(#wingComp)" stroke="#94a3b8" strokeWidth="1" />

      {/* Tail (Stabilizers) */}
      <path d="M -15 280 L -100 340 L -20 330 Z" fill="#cbd5e1" />
      <path d="M 15 280 L 100 340 L 20 330 Z" fill="#cbd5e1" />

      {/* Fuselage */}
      <path 
        d="M 0 -220 C 50 -180 60 0 58 150 C 55 280 15 340 0 350 C -15 340 -55 280 -58 150 C -60 0 -50 -180 0 -220 Z" 
        fill="url(#fuselageWhite)" 
        filter="drop-shadow(0 20px 30px rgba(0,0,0,0.5))"
      />
      
      {/* Cockpit Windows */}
      <path d="M -18 -175 C -10 -185 10 -185 18 -175 C 18 -168 10 -165 -18 -165 Z" fill="#0f172a" />

      {/* Branding Stripe (Gold/Lime adapted) */}
      <rect x="-60" y="-80" width="120" height="4" fill="#d4af37" opacity="0.9" rx="1" />
      
      {/* UAE Flag Tail */}
      <g transform="translate(0, 310) scale(0.6)">
         <path d="M -40 -30 L 40 -30 L 40 30 L -40 30 Z" fill="#cbd5e1" />
         {/* Emirates colors */}
         <rect x="-10" y="-30" width="20" height="60" fill="#ef4444" />
         <rect x="-40" y="-30" width="30" height="20" fill="#22c55e" />
         <rect x="10" y="-30" width="30" height="20" fill="#22c55e" />
         <rect x="-40" y="-10" width="30" height="20" fill="#ffffff" />
         <rect x="10" y="-10" width="30" height="20" fill="#ffffff" />
         <rect x="-40" y="10" width="30" height="20" fill="#000000" />
         <rect x="10" y="10" width="30" height="20" fill="#000000" />
      </g>

      {/* Emirates Belly Logo */}
      <path d="M -20 50 Q 0 80 20 50" fill="none" stroke="#ef4444" strokeWidth="12" opacity="0.9" strokeLinecap="round" />

      {/* Engines (4x for A380) */}
      <g>
        {/* Left Engines */}
        <g transform="translate(-160, 100)">
           <rect x="-14" y="-24" width="28" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" />
           <circle cx="0" cy="24" r="12" fill="url(#intake)" stroke="#cbd5e1" strokeWidth="2" />
           <g className="animate-[spin_0.1s_linear_infinite]" style={{ transformOrigin: '0 24px' }}>
              <path d="M0 24 L0 14 M0 24 L7 17 M0 24 L10 24 M0 24 L7 31 M0 24 L0 34 M0 24 L-7 31 M0 24 L-10 24 M0 24 L-7 17" stroke="#cbd5e1" strokeWidth="1.5" />
           </g>
        </g>
        <g transform="translate(-90, 70)">
           <rect x="-16" y="-26" width="32" height="52" rx="9" fill="#e2e8f0" stroke="#94a3b8" />
           <circle cx="0" cy="26" r="13" fill="url(#intake)" stroke="#cbd5e1" strokeWidth="2" />
           <g className="animate-[spin_0.1s_linear_infinite]" style={{ transformOrigin: '0 26px' }}>
              <path d="M0 26 L0 15 M0 26 L8 18 M0 26 L11 26 M0 26 L8 34 M0 26 L0 37 M0 26 L-8 34 M0 26 L-11 26 M0 26 L-8 18" stroke="#cbd5e1" strokeWidth="1.5" />
           </g>
        </g>
        {/* Right Engines */}
        <g transform="translate(90, 70)">
           <rect x="-16" y="-26" width="32" height="52" rx="9" fill="#e2e8f0" stroke="#94a3b8" />
           <circle cx="0" cy="26" r="13" fill="url(#intake)" stroke="#cbd5e1" strokeWidth="2" />
           <g className="animate-[spin_0.1s_linear_infinite]" style={{ transformOrigin: '0 26px' }}>
              <path d="M0 26 L0 15 M0 26 L8 18 M0 26 L11 26 M0 26 L8 34 M0 26 L0 37 M0 26 L-8 34 M0 26 L-11 26 M0 26 L-8 18" stroke="#cbd5e1" strokeWidth="1.5" />
           </g>
        </g>
        <g transform="translate(160, 100)">
           <rect x="-14" y="-24" width="28" height="48" rx="8" fill="#e2e8f0" stroke="#94a3b8" />
           <circle cx="0" cy="24" r="12" fill="url(#intake)" stroke="#cbd5e1" strokeWidth="2" />
           <g className="animate-[spin_0.1s_linear_infinite]" style={{ transformOrigin: '0 24px' }}>
              <path d="M0 24 L0 14 M0 24 L7 17 M0 24 L10 24 M0 24 L7 31 M0 24 L0 34 M0 24 L-7 31 M0 24 L-10 24 M0 24 L-7 17" stroke="#cbd5e1" strokeWidth="1.5" />
           </g>
        </g>
      </g>

      {/* Navigation Lights */}
      <circle cx="-280" cy="180" r="5" fill="#ef4444" className="animate-pulse" /> {/* Red Left */}
      <circle cx="280" cy="180" r="5" fill="#22c55e" className="animate-pulse" /> {/* Green Right */}
      <circle cx="0" cy="350" r="5" fill="#ffffff" className="animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]" /> {/* Strobe Tail */}
    </g>
  </svg>
);

// --- AIRPORT WIREFRAME BACKGROUND ---
const AirportWireframe = ({ height, pathString, isDarkMode }: { height: number, pathString: string, isDarkMode: boolean }) => {
  if (!pathString) return null;

  // Colors aligned with RAH Brand
  const colors = isDarkMode ? {
    bg: "#051a15", // Deep Green Black
    asphalt: "#334155", // Slate 700
    shoulder: "#114232",
    markings: "#facc15", // Yellow
    lines: "#475569" // Slate 600
  } : {
    bg: "#f0fdf4", // Very Light Green
    asphalt: "#94a3b8", // Slate 400
    shoulder: "#cbd5e1",
    markings: "#84BD00", // RAH Lime
    lines: "#64748b"
  };

  return (
    <div className="absolute top-0 left-0 w-full z-0 pointer-events-none select-none overflow-hidden transition-colors duration-500" style={{ height }}>
       <svg width="100%" height="100%" style={{ overflow: 'visible' }}>
          <defs>
             <pattern id="asphaltPattern" width="20" height="20" patternUnits="userSpaceOnUse">
               <rect width="20" height="20" fill={colors.asphalt} />
               <path d="M0 0L20 20M20 0L0 20" stroke={isDarkMode ? "#ffffff" : "#000000"} strokeWidth="0.5" opacity="0.1" />
             </pattern>
          </defs>
          
          <rect width="100%" height="100%" fill={colors.bg} />
          
          {/* Shoulders */}
          <path d={pathString} fill="none" stroke={colors.shoulder} strokeWidth="260" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Main Tarmac */}
          <path d={pathString} fill="none" stroke="url(#asphaltPattern)" strokeWidth="180" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Edge Lines */}
          <path d={pathString} fill="none" stroke={colors.lines} strokeWidth="200" strokeDasharray="1 0" opacity="0.3" /> 
          
          {/* Centerline (Yellow Dotted) */}
          <path d={pathString} fill="none" stroke={colors.markings} strokeWidth="4" strokeDasharray="20 20" />
       </svg>
    </div>
  );
};

function App() {
  const [activeSection, setActiveSection] = useState<NavItem>(NavItem.HOME);
  const [pageHeight, setPageHeight] = useState(0);
  const [containerWidth, setContainerWidth] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [pathString, setPathString] = useState("");
  
  const containerRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  };

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  // --- RESIZE & PATH GENERATION ---
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const height = containerRef.current.scrollHeight;
        const width = document.documentElement.clientWidth;
        
        setPageHeight(height);
        setContainerWidth(width);

        // Generate SVG Path String (Pixel Coordinates)
        let d = "";
        
        for (let i = 0; i < FLIGHT_PATH_POINTS.length - 1; i++) {
            const p0 = FLIGHT_PATH_POINTS[i];
            const p1 = FLIGHT_PATH_POINTS[i + 1];

            const x0 = (p0.x / 100) * width;
            const y0 = p0.y * height;
            const x1 = (p1.x / 100) * width;
            const y1 = p1.y * height;

            if (i === 0) {
                d += `M ${x0} ${y0} `;
            }

            // If x coordinates are the same, draw a straight line to ensure perfect alignment
            if (Math.abs(p0.x - p1.x) < 0.1) {
                d += `L ${x1} ${y1} `;
            } else {
                // Draw a curve for turns
                const cp1x = x0;
                const cp1y = y0 + (y1 - y0) * 0.5;
                const cp2x = x1;
                const cp2y = y0 + (y1 - y0) * 0.5;
                d += `C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x1} ${y1} `;
            }
        }
        setPathString(d);
      }
    };

    handleResize();
    const observer = new ResizeObserver(handleResize);
    if(containerRef.current) observer.observe(containerRef.current);
    
    // Also listen to window resize as width changes affect path X
    window.addEventListener('resize', handleResize);
    
    return () => {
        observer.disconnect();
        window.removeEventListener('resize', handleResize);
    };
  }, []);

  // --- SCROLL REVEAL OBSERVER ---
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [pageHeight]);

  // --- PHYSICS & ANIMATION LOOP ---
  // Uses CSS Motion Path (offset-path) for ultra-smooth trajectory
  useEffect(() => {
    let animationFrameId: number;
    let currentDistancePercent = 0;

    const update = () => {
      if (!planeRef.current || pageHeight === 0) {
        animationFrameId = requestAnimationFrame(update);
        return;
      }

      // Calculate desired position based on scroll
      // The plane should be vertically centered in the viewport.
      // Since 'offset-path' moves the element absolutely along the document height,
      // we match the offset distance to the scroll position + half viewport.
      const viewportCenterY = window.scrollY + (window.innerHeight / 2);
      const targetDistancePercent = Math.max(0, Math.min((viewportCenterY / pageHeight) * 100, 100));

      // Lerp for weight/smoothness (Simulates inertia)
      const smoothingFactor = 0.08; 
      currentDistancePercent += (targetDistancePercent - currentDistancePercent) * smoothingFactor;
      
      // Update CSS variables/styles directly for performance
      // offset-rotate: auto 180deg -> Face Downward (Landing/Arrival flow).
      planeRef.current.style.offsetDistance = `${currentDistancePercent}%`;

      animationFrameId = requestAnimationFrame(update);
    };

    animationFrameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animationFrameId);
  }, [pageHeight]);

  const scrollToSection = (id: NavItem) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className={`relative min-h-screen overflow-hidden transition-colors duration-500 ${isDarkMode ? 'dark bg-primary-950 text-slate-200' : 'light bg-slate-50 text-slate-800'}`}>
      
      {/* Background Layer */}
      <AirportWireframe height={pageHeight} pathString={pathString} isDarkMode={isDarkMode} />

      {/* Plane Layer - Using CSS Motion Path API */}
      <div 
         ref={planeRef}
         className="absolute top-0 left-0 z-0 pointer-events-none will-change-transform"
         style={{ 
             width: '140px', 
             height: '140px',
             offsetPath: `path('${pathString}')`,
             offsetRotate: 'auto 0deg', // Updated to face plane downward
             transformBox: 'view-box',
             transformOrigin: 'center'
         }} 
      >
         <EmiratesPlaneSVG />
      </div>

      {/* Content Layer */}
      <div className="relative z-30">
        <Header activeSection={activeSection} scrollToSection={scrollToSection} toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
        <Hero scrollToSection={scrollToSection} />
        <About />
        <Services />
        <Destinations />
        <Testimonials />
        <Contact />
        <Footer />
        <AIConsultant />
      </div>

    </div>
  );
}

export default App;
