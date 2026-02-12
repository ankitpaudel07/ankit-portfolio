/**
 * GSAP Configuration & Utilities
 * 
 * Centralized GSAP setup with ScrollTrigger configuration,
 * animation presets, and reduced motion support.
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register plugins
gsap.registerPlugin(ScrollTrigger);

// ============================================
// CONFIGURATION
// ============================================

export interface AnimationConfig {
  // Duration settings (in seconds)
  duration: {
    fast: number;
    normal: number;
    slow: number;
    cinematic: number;
  };
  // Easing functions
  easing: {
    smooth: string;
    bounce: string;
    power: string;
    expo: string;
    circ: string;
  };
  // Stagger settings
  stagger: {
    fast: number;
    normal: number;
    slow: number;
  };
  // ScrollTrigger scrub values
  scrub: {
    smooth: number | boolean;
    snap: number | boolean;
  };
}

// Default animation configuration
export const animConfig: AnimationConfig = {
  duration: {
    fast: 0.3,
    normal: 0.6,
    slow: 1.0,
    cinematic: 1.5,
  },
  easing: {
    smooth: 'power2.out',
    bounce: 'back.out(1.7)',
    power: 'power3.inOut',
    expo: 'expo.inOut',
    circ: 'circ.inOut',
  },
  stagger: {
    fast: 0.05,
    normal: 0.1,
    slow: 0.2,
  },
  scrub: {
    smooth: 1,    // Smooth scrubbing
    snap: 0.5,    // Snappier scrubbing
  },
};

// Breakpoints for responsive animations
export const breakpoints = {
  mobile: 768,
  tablet: 1024,
  desktop: 1440,
};

// ============================================
// REDUCED MOTION SUPPORT
// ============================================

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Get animation settings based on motion preference
 */
export function getAnimationSettings() {
  const reducedMotion = prefersReducedMotion();
  
  return {
    // Disable scrub for reduced motion, use fades only
    scrub: reducedMotion ? false : animConfig.scrub.smooth,
    // Shorter durations for reduced motion
    duration: reducedMotion ? 0.1 : animConfig.duration.normal,
    // Disable stagger for reduced motion
    stagger: reducedMotion ? 0 : animConfig.stagger.normal,
    // Use simple easing for reduced motion
    ease: reducedMotion ? 'none' : animConfig.easing.smooth,
  };
}

// ============================================
// SCROLL TRIGGER UTILITIES
// ============================================

export interface ScrollTriggerConfig {
  trigger: string | Element;
  start?: string;
  end?: string;
  pin?: boolean | string | Element;
  scrub?: boolean | number;
  markers?: boolean;
  toggleActions?: string;
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
}

/**
 * Create a master timeline for a chapter/section
 */
export function createChapterTimeline(config: ScrollTriggerConfig): gsap.core.Timeline {
  const settings = getAnimationSettings();
  
  return gsap.timeline({
    scrollTrigger: {
      trigger: config.trigger,
      start: config.start || 'top top',
      end: config.end || '+=100%',
      pin: config.pin ?? false,
      scrub: settings.scrub,
      markers: config.markers ?? false,
      toggleActions: config.toggleActions || 'play none none reverse',
      onEnter: config.onEnter,
      onLeave: config.onLeave,
      onEnterBack: config.onEnterBack,
      onLeaveBack: config.onLeaveBack,
    },
  });
}

/**
 * Create a simple scroll-triggered animation
 */
export function createScrollAnimation(
  element: string | Element | Element[] | NodeListOf<Element>,
  animation: gsap.TweenVars,
  triggerConfig?: Partial<ScrollTriggerConfig>
): gsap.core.Tween {
  const settings = getAnimationSettings();
  
  return gsap.to(element, {
    ...animation,
    scrollTrigger: {
      trigger: triggerConfig?.trigger || element,
      start: triggerConfig?.start || 'top 80%',
      end: triggerConfig?.end || 'top 20%',
      scrub: settings.scrub,
      markers: triggerConfig?.markers ?? false,
    },
  });
}

// ============================================
// ANIMATION PRESETS
// ============================================

export const presets = {
  // Fade in from bottom
  fadeUp: (delay: number = 0): gsap.TweenVars => ({
    opacity: 0,
    y: 50,
    duration: animConfig.duration.normal,
    ease: animConfig.easing.smooth,
    delay,
  }),
  
  // Fade in from left
  fadeLeft: (delay: number = 0): gsap.TweenVars => ({
    opacity: 0,
    x: -100,
    duration: animConfig.duration.normal,
    ease: animConfig.easing.smooth,
    delay,
  }),
  
  // Fade in from right
  fadeRight: (delay: number = 0): gsap.TweenVars => ({
    opacity: 0,
    x: 100,
    duration: animConfig.duration.normal,
    ease: animConfig.easing.smooth,
    delay,
  }),
  
  // Scale up with fade
  scaleUp: (delay: number = 0): gsap.TweenVars => ({
    opacity: 0,
    scale: 0.8,
    duration: animConfig.duration.normal,
    ease: animConfig.easing.bounce,
    delay,
  }),
  
  // Clip reveal from left
  clipReveal: (delay: number = 0): gsap.TweenVars => ({
    clipPath: 'inset(0 100% 0 0)',
    duration: animConfig.duration.slow,
    ease: animConfig.easing.expo,
    delay,
  }),
  
  // Text character stagger
  textReveal: (delay: number = 0): gsap.TweenVars => ({
    opacity: 0,
    y: 20,
    duration: animConfig.duration.fast,
    ease: animConfig.easing.smooth,
    stagger: animConfig.stagger.fast,
    delay,
  }),
};

// ============================================
// CLEANUP UTILITIES
// ============================================

/**
 * Kill all ScrollTriggers and GSAP animations
 * Call this when unmounting components
 */
export function killAllAnimations(): void {
  ScrollTrigger.getAll().forEach(st => st.kill());
  gsap.killTweensOf('*');
}

/**
 * Refresh ScrollTrigger (call after layout changes)
 */
export function refreshScrollTrigger(): void {
  ScrollTrigger.refresh();
}

// ============================================
// HOVER MICRO-INTERACTIONS
// ============================================

export interface HoverConfig {
  scale?: number;
  rotate?: number;
  duration?: number;
  ease?: string;
}

/**
 * Add hover micro-interactions to an element
 */
export function addHoverEffect(
  element: Element | Element[] | NodeListOf<Element> | string,
  config: HoverConfig = {}
): void {
  if (prefersReducedMotion()) return;
  
  const {
    scale = 1.05,
    rotate = 0,
    duration = animConfig.duration.fast,
    ease = animConfig.easing.smooth,
  } = config;
  
  const elements: Element[] = typeof element === 'string' 
    ? Array.from(document.querySelectorAll(element))
    : Array.isArray(element) 
      ? element 
      : 'length' in element 
        ? Array.from(element as NodeListOf<Element>)
        : [element as Element];
  
  elements.forEach((el: Element) => {
    el.addEventListener('mouseenter', () => {
      gsap.to(el, {
        scale,
        rotate,
        duration,
        ease,
      });
    });
    
    el.addEventListener('mouseleave', () => {
      gsap.to(el, {
        scale: 1,
        rotate: 0,
        duration,
        ease,
      });
    });
  });
}

// Export GSAP for direct use
export { gsap, ScrollTrigger };
