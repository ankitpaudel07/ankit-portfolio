/**
 * Lenis Smooth Scroll Integration
 * 
 * Provides buttery smooth scrolling synchronized with GSAP ScrollTrigger.
 * Configured for optimal performance on both desktop and mobile.
 */

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Lenis instance
let lenis: Lenis | null = null;

// Configuration options
export interface LenisConfig {
  duration?: number;
  easing?: (t: number) => number;
  orientation?: 'vertical' | 'horizontal';
  gestureOrientation?: 'vertical' | 'horizontal' | 'both';
  smoothWheel?: boolean;
  wheelMultiplier?: number;
  touchMultiplier?: number;
  infinite?: boolean;
}

// Default configuration optimized for cinematic feel
const defaultConfig: LenisConfig = {
  duration: 1.2,           // Smooth scroll duration (higher = smoother)
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential easing
  orientation: 'vertical',
  gestureOrientation: 'vertical',
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2,
  infinite: false,
};

/**
 * Initialize Lenis smooth scroll
 */
export function initLenis(config: LenisConfig = {}): Lenis {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (prefersReducedMotion) {
    // Return a minimal Lenis instance for reduced motion
    lenis = new Lenis({
      duration: 0,
      smoothWheel: false,
    });
    return lenis;
  }

  // Merge configs
  const mergedConfig = { ...defaultConfig, ...config };
  
  // Create Lenis instance
  lenis = new Lenis(mergedConfig);

  // Sync Lenis with GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  // Add Lenis to GSAP ticker
  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });

  // Disable GSAP's default lag smoothing for better sync
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

/**
 * Get the current Lenis instance
 */
export function getLenis(): Lenis | null {
  return lenis;
}

/**
 * Destroy Lenis instance
 */
export function destroyLenis(): void {
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
}

/**
 * Scroll to a specific target
 */
export function scrollTo(
  target: string | number | HTMLElement,
  options?: {
    offset?: number;
    duration?: number;
    immediate?: boolean;
    easing?: (t: number) => number;
  }
): void {
  lenis?.scrollTo(target, options);
}

/**
 * Check if device is iOS
 * Used for iOS-specific optimizations
 */
export function isIOS(): boolean {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as unknown as { MSStream: unknown }).MSStream;
}

/**
 * Check if touch device
 */
export function isTouchDevice(): boolean {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}
