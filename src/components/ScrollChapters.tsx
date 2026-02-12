/**
 * ScrollChapters Component
 * 
 * Main scroll container for Ankit Paudel's ML Portfolio.
 * Each chapter has its own pinned timeline with scrub animations.
 * 
 * Chapters:
 * 1. Hero - Pinned with 3D neural geometry and intro text
 * 2. About - Technical narrative with animated typography
 * 3. Skills & Domains - Grouped skill cards with scroll animation
 * 4. Projects & Research - Primary showcase section
 * 5. Photography - Minimal creative section
 * 6. Contact/Footer - CTA with links
 */

import { useRef, useLayoutEffect, useEffect, useState } from 'react';
import { gsap, ScrollTrigger, createChapterTimeline, getAnimationSettings, prefersReducedMotion } from '@/lib/gsap';
import { initLenis, getLenis } from '@/lib/lenis';
import Hero3D from './Hero3D';
import ProjectCards from './AchievementCards';
import Gallery from './Gallery';

// ============================================
// CHAPTER 1: HERO SECTION
// ============================================

function HeroChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const glassRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const settings = getAnimationSettings();
    const section = sectionRef.current;

    const tl = createChapterTimeline({
      trigger: section,
      start: 'top top',
      end: '+=150%',
      pin: true,
      scrub: settings.scrub,
    });

    // ── Hero content starts VISIBLE ──
    // Show immediately on load, then fade out on scroll
    gsap.set(headlineRef.current, { opacity: 1, y: 0 });
    gsap.set(sublineRef.current, { opacity: 1, y: 0 });
    gsap.set(ctaRef.current, { opacity: 1, y: 0 });
    gsap.set(glassRef.current, { opacity: 1, y: 0 });

    // Fade everything out as user scrolls
    tl.to(glassRef.current, {
      opacity: 0,
      y: -40,
      duration: 0.3,
      ease: 'power2.in',
    }, 0.5);

    tl.to(headlineRef.current, {
      opacity: 0,
      y: -100,
      scale: 1.1,
      duration: 0.3,
      ease: 'power2.in',
    }, 0.5);

    tl.to(sublineRef.current, {
      opacity: 0,
      y: -50,
      duration: 0.25,
      ease: 'power2.in',
    }, 0.55);

    tl.to(ctaRef.current, {
      opacity: 0,
      y: -30,
      duration: 0.2,
      ease: 'power2.in',
    }, 0.6);

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* 3D Background Layer */}
      <div className="absolute inset-0 z-0">
        <Hero3D className="w-full h-full" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        {/* Glass Card */}
        <div
          ref={glassRef}
          className="relative px-10 py-14 md:px-16 md:py-20 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_60px_rgba(249,115,22,0.12)]"
        >
          <h1
            ref={headlineRef}
            className="text-6xl md:text-8xl lg:text-9xl font-black text-gray-900 tracking-tighter text-center"
            style={{ textShadow: '0 0 80px rgba(249, 115, 22, 0.2)' }}
          >
            ANKIT
            <span className="block text-orange-500">PAUDEL</span>
          </h1>

          <p
            ref={sublineRef}
            className="mt-6 text-lg md:text-xl text-gray-600 tracking-widest uppercase text-center"
          >
            Machine Learning Engineer · PyTorch · Generative Models · Django
          </p>

          <div ref={ctaRef} className="mt-12 flex flex-wrap gap-4 justify-center">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                getLenis()?.scrollTo('#projects');
              }}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-orange-500 hover:bg-orange-400 text-white font-medium transition-all duration-300 rounded-xl"
            >
              <span className="text-sm tracking-widest uppercase">View Projects</span>
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                getLenis()?.scrollTo('#contact');
              }}
              className="group inline-flex items-center gap-3 px-8 py-4 border border-orange-500/50 text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-300 rounded-xl"
            >
              <span className="text-sm tracking-widest uppercase">Contact</span>
            </a>
          </div>

          {/* Subtle scroll indicator */}
          <div className="mt-10 flex justify-center">
            <div className="flex flex-col items-center gap-2 text-gray-400 animate-bounce">
              <span className="text-xs tracking-widest uppercase">Scroll</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Grain Overlay */}
      <div
        className="absolute inset-0 z-20 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </section>
  );
}

// ============================================
// CHAPTER 2: ABOUT SECTION
// ============================================

function AboutChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const paragraphsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const settings = getAnimationSettings();
    const reducedMotion = prefersReducedMotion();

    const title = titleRef.current;
    if (title && !reducedMotion) {
      const text = title.textContent || '';
      title.innerHTML = text
        .split('')
        .map((char, i) =>
          char === ' '
            ? ' '
            : `<span class="inline-block opacity-0 translate-y-8" style="transition-delay: ${i * 30}ms">${char}</span>`
        )
        .join('');
    }

    const chars = title?.querySelectorAll('span');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'top 20%',
        scrub: settings.scrub,
      },
    });

    if (chars && !reducedMotion) {
      tl.to(chars, {
        opacity: 1,
        y: 0,
        stagger: 0.02,
        duration: 0.5,
        ease: 'power2.out',
      }, 0);
    } else if (title) {
      gsap.set(title, { opacity: 1 });
    }

    const paragraphs = paragraphsRef.current?.querySelectorAll('p');
    if (paragraphs) {
      tl.fromTo(paragraphs,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.4,
          ease: 'power2.out',
        },
        0.2
      );
    }

    const statItems = statsRef.current?.querySelectorAll('.stat-item');
    if (statItems) {
      tl.fromTo(statItems,
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.1,
          duration: 0.4,
          ease: 'back.out(1.4)',
        },
        0.4
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  const stats = [
    { value: 'PyTorch', label: 'Primary Framework' },
    { value: '8+', label: 'ML Projects' },
    { value: 'CSIT', label: 'Studying' },
    { value: 'Nepal', label: 'Based In' },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-screen py-32 px-4 md:px-8 lg:px-16 bg-orange-50/50"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tighter mb-16"
        >
          ABOUT
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div ref={paragraphsRef} className="space-y-6">
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
              I am a Computer Science and Information Technology student with a
              concentrated focus on Machine Learning, Deep Learning, and applied AI.
              My work centers on building models that solve real problems — from
              evaluating essays to generating images from text.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              I work primarily with PyTorch and have spent significant time studying
              generative architectures: GANs, VAEs, autoregressive models, and flow-based
              generative models. I am equally interested in model interpretability —
              understanding why models make the decisions they do, using techniques
              like Grad-CAM and Grad-CAM++.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              On the systems side, I build with Django and integrate ML models into
              production-ready web applications. I am currently gaining industry
              exposure through an Identity and Access Management (IAM) internship,
              adding security and enterprise systems thinking to my skill set.
            </p>
          </div>

          <div ref={statsRef} className="grid grid-cols-2 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-item group p-8 bg-white border border-orange-200/60 hover:border-orange-500 transition-all duration-300 hover:scale-105 shadow-sm hover:shadow-lg hover:shadow-orange-500/10"
              >
                <div className="text-4xl md:text-5xl font-black text-orange-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 tracking-widest uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// CHAPTER 3: SKILLS & DOMAINS SECTION
// ============================================

interface SkillGroup {
  title: string;
  icon: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: 'Machine Learning & AI',
    icon: '⚡',
    skills: [
      'PyTorch',
      'CNNs',
      'GANs',
      'VAEs',
      'Autoregressive Models',
      'Flow-based Models',
      'NLP (BERT)',
      'Grad-CAM / Grad-CAM++',
    ],
  },
  {
    title: 'Systems & Backend',
    icon: '⚙',
    skills: [
      'Django',
      'REST APIs',
      'Authentication Systems',
      'Model Integration',
      'PostgreSQL',
      'Web Application Architecture',
    ],
  },
  {
    title: 'Tools & Practices',
    icon: '▸',
    skills: [
      'Git',
      'Linux',
      'ML Experimentation',
      'Research Workflows',
      'Python',
      'Data Preprocessing',
    ],
  },
];

function SkillsChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const settings = getAnimationSettings();
    const reducedMotion = prefersReducedMotion();

    gsap.fromTo(titleRef.current,
      { opacity: 0, x: -100 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: settings.scrub,
        },
      }
    );

    // Animate skill cards
    const cards = cardsRef.current?.querySelectorAll('.skill-card');
    if (cards && !reducedMotion) {
      cards.forEach((card, index) => {
        gsap.fromTo(card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 60%',
              scrub: settings.scrub,
            },
          }
        );
      });
    }

    return () => {
      ScrollTrigger.getAll()
        .filter(st => st.vars.trigger === sectionRef.current ||
          (cardsRef.current && cardsRef.current.contains(st.vars.trigger as Element)))
        .forEach(st => st.kill());
    };
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full min-h-screen py-32 px-4 md:px-8 lg:px-16 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tighter mb-16"
        >
          SKILLS
        </h2>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="skill-card group p-8 bg-white border border-orange-200/50 hover:border-orange-500/60 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-orange-500/10"
            >
              <div className="text-3xl mb-4">{group.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-6 tracking-tight">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-gray-600 group-hover:text-gray-800 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 bg-orange-500/60 rounded-full flex-shrink-0" />
                    <span className="text-sm">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// CHAPTER 4: PROJECTS & RESEARCH SECTION
// ============================================

function ProjectsChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const settings = getAnimationSettings();

    gsap.fromTo(titleRef.current,
      { opacity: 0, x: -100 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: settings.scrub,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll()
        .filter(st => st.vars.trigger === sectionRef.current)
        .forEach(st => st.kill());
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full min-h-screen py-32 px-4 md:px-8 lg:px-16 bg-orange-50/50"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tighter mb-4"
        >
          PROJECTS
        </h2>
        <p className="text-gray-500 text-sm tracking-widest uppercase mb-16">
          Research & Applied Work
        </p>

        <ProjectCards />
      </div>
    </section>
  );
}

// ============================================
// CHAPTER 5: PHOTOGRAPHY SECTION
// ============================================

function PhotographyChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const settings = getAnimationSettings();

    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: settings.scrub,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll()
        .filter(st => st.vars.trigger === sectionRef.current)
        .forEach(st => st.kill());
    };
  }, []);

  return (
    <section
      id="photography"
      ref={sectionRef}
      className="relative w-full min-h-screen py-32 px-4 md:px-8 lg:px-16 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={titleRef}
          className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tighter mb-4"
        >
          PHOTOGRAPHY
        </h2>
        <p className="text-gray-500 text-sm tracking-widest uppercase mb-16">
          A Creative Counterbalance
        </p>

        <Gallery />
      </div>
    </section>
  );
}

// ============================================
// CHAPTER 6: CONTACT / FOOTER SECTION
// ============================================

function CTAChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const settings = getAnimationSettings();

    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 30%',
          scrub: settings.scrub,
        },
      }
    );

    return () => {
      ScrollTrigger.getAll()
        .filter(st => st.vars.trigger === sectionRef.current)
        .forEach(st => st.kill());
    };
  }, []);

  const contactLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/ankitpaudel',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/ankitpaudel',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: 'Email',
      href: 'mailto:ankitpaudel20@gmail.com',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center justify-center py-32 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-orange-50 to-orange-100"
    >
      <div ref={contentRef} className="max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tighter mb-8">
          LET'S
          <span className="block text-orange-500">CONNECT</span>
        </h2>

        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Open to meaningful ML and AI work — research collaborations,
          engineering roles, or projects that push the boundaries of
          what's possible with intelligent systems.
        </p>

        {/* Contact Links */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {contactLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target={link.name !== 'Email' ? '_blank' : undefined}
              rel={link.name !== 'Email' ? 'noopener noreferrer' : undefined}
              className="group flex items-center gap-3 px-6 py-3 bg-white border border-orange-200 hover:bg-orange-500 text-gray-800 hover:text-white transition-all duration-300 hover:scale-105 shadow-sm"
            >
              <span className="w-8 h-8 flex items-center justify-center bg-orange-100 group-hover:bg-white/20 rounded-full">
                {link.icon}
              </span>
              <span className="text-sm tracking-widest uppercase">{link.name}</span>
            </a>
          ))}
        </div>

        {/* Simple email display */}
        <div className="text-gray-500 text-sm tracking-wider">
          ankitpaudel20@gmail.com
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 py-8 px-4 border-t border-orange-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © 2026 Ankit Paudel. Built with React, GSAP & Three.js.
          </p>
          <p className="text-sm text-gray-400">
            ML Engineer · Nepal
          </p>
        </div>
      </div>
    </section>
  );
}

// ============================================
// MAIN SCROLL CHAPTERS COMPONENT
// ============================================

export default function ScrollChapters() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const lenis = initLenis({
      duration: 1.2,
      smoothWheel: true,
    });

    setTimeout(() => {
      setIsReady(true);
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = () => {
      ScrollTrigger.refresh();
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  if (!isReady) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
        <div className="w-12 h-12 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="relative bg-white">
      <HeroChapter />
      <AboutChapter />
      <SkillsChapter />
      <ProjectsChapter />
      <PhotographyChapter />
      <CTAChapter />
    </main>
  );
}
