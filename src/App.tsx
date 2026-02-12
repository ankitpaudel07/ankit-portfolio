/**
 * Main App Component
 * 
 * Ankit Paudel — ML Portfolio
 * A cinematic, scroll-driven portfolio for Machine Learning and AI work.
 * 
 * Features:
 * - Full-screen 3D hero with interactive neural geometry
 * - GSAP ScrollTrigger powered chapter animations
 * - Lenis smooth scroll integration
 * - Reduced motion support for accessibility
 * - Responsive design with premium dark aesthetic
 */

import { useEffect } from 'react';
import ScrollChapters from './components/ScrollChapters';
import './App.css';

function App() {
  // Preload critical resources
  useEffect(() => {
    // Add dark class to html element
    document.documentElement.classList.add('dark');

    // Preload fonts if needed
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = 'https://fonts.googleapis.com';
    document.head.appendChild(link);

    return () => {
      document.documentElement.classList.remove('dark');
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white text-gray-900 overflow-x-hidden">
      {/* Global Grain Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[100] opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Main Content */}
      <ScrollChapters />
    </div>
  );
}

export default App;
