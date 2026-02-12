/**
 * ProjectCards Component
 * 
 * Animated project cards that slide in with clip-path masks.
 * Each card has hover micro-interactions (scale, tilt, underline wipe).
 * Supports reduced motion preference.
 */

import { useRef, useLayoutEffect } from 'react';
import { gsap, ScrollTrigger, getAnimationSettings, prefersReducedMotion } from '@/lib/gsap';

// ============================================
// TYPES & DATA
// ============================================

interface Project {
  category: string;
  title: string;
  problem: string;
  approach: string;
  stack: string;
  relevance: string;
}

const projects: Project[] = [
  {
    category: 'NLP / Applied ML',
    title: 'Essay Evaluation Model',
    problem: 'Automated scoring of student essays with consistent, objective evaluation across multiple rubric dimensions.',
    approach: 'Deep learning model trained on scored essay datasets, using text feature extraction and regression-based scoring.',
    stack: 'PyTorch · NLP · Text Preprocessing',
    relevance: 'Directly applicable to EdTech platforms and standardized testing systems.',
  },
  {
    category: 'Interpretability Research',
    title: 'Grad-CAM vs Grad-CAM++ Analysis',
    problem: 'Understanding which visual explanation method provides more accurate and class-discriminative saliency maps for CNN decisions.',
    approach: 'Comparative study implementing both Grad-CAM and Grad-CAM++ on classification models, analyzing localization accuracy.',
    stack: 'PyTorch · CNNs · Model Interpretability',
    relevance: 'Contributes to trustworthy AI — critical for medical imaging and safety-critical applications.',
  },
  {
    category: 'Generative Models',
    title: 'Text-to-Image Generation',
    problem: 'Generating coherent images from natural language descriptions using generative architectures.',
    approach: 'Exploration of GANs, VAEs, autoregressive models, and flow-based generative models for conditional image synthesis.',
    stack: 'PyTorch · GANs · VAEs · Flow Models',
    relevance: 'Core generative AI research with applications in creative tools and data augmentation.',
  },
  {
    category: 'NLP / Conversational AI',
    title: 'BERT-based Chatbot',
    problem: 'Building a context-aware conversational agent that understands user intent with high accuracy.',
    approach: 'Fine-tuned BERT model for intent classification and entity extraction, integrated into a conversational pipeline.',
    stack: 'PyTorch · BERT · NLP · Transformers',
    relevance: 'Foundation for enterprise chatbots and customer-facing AI assistants.',
  },
  {
    category: 'Full-Stack ML System',
    title: 'AI Travel Assistant for Nepal',
    problem: 'Providing intelligent travel recommendations and itinerary planning for tourists visiting Nepal.',
    approach: 'ML-powered recommendation engine integrated with a Django backend, serving personalized suggestions.',
    stack: 'Django · PyTorch · REST APIs · PostgreSQL',
    relevance: 'Demonstrates end-to-end ML system design from model to production API.',
  },
  {
    category: 'Django Systems',
    title: 'Hospital Appointment & NID Portal',
    problem: 'Streamlining hospital appointment booking and national ID verification through web-based systems.',
    approach: 'Full-stack Django applications with authentication, role-based access, and secure document handling.',
    stack: 'Django · REST APIs · Authentication · PostgreSQL',
    relevance: 'Production-grade systems engineering with security and reliability focus.',
  },
];

// ============================================
// INDIVIDUAL CARD COMPONENT
// ============================================

interface CardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!cardRef.current) return;

    const settings = getAnimationSettings();
    const reducedMotion = prefersReducedMotion();
    const card = cardRef.current;

    const isEven = index % 2 === 0;
    const slideDirection = isEven ? -100 : 100;

    if (!reducedMotion) {
      gsap.set(card, {
        opacity: 0,
        x: slideDirection,
      });
      gsap.set(maskRef.current, {
        clipPath: isEven
          ? 'inset(0 100% 0 0)'
          : 'inset(0 0 0 100%)',
      });
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
        end: 'top 40%',
        scrub: settings.scrub,
      },
    });

    if (!reducedMotion) {
      tl.to(card, {
        opacity: 1,
        x: 0,
        duration: 0.5,
        ease: 'power3.out',
      }, 0);

      tl.to(maskRef.current, {
        clipPath: 'inset(0 0% 0 0%)',
        duration: 0.6,
        ease: 'power3.inOut',
      }, 0.1);

      tl.fromTo(contentRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: 'power2.out',
        },
        0.3
      );
    } else {
      gsap.set(card, { opacity: 1, x: 0 });
      gsap.set(maskRef.current, { clipPath: 'inset(0 0% 0 0%)' });
    }

    if (!reducedMotion) {
      const handleMouseEnter = () => {
        gsap.to(card, {
          scale: 1.02,
          duration: 0.3,
          ease: 'power2.out',
        });

        gsap.to(underlineRef.current, {
          scaleX: 1,
          duration: 0.4,
          ease: 'power2.out',
        });
      };

      const handleMouseLeave = () => {
        gsap.to(card, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
        });

        gsap.to(underlineRef.current, {
          scaleX: 0,
          duration: 0.3,
          ease: 'power2.in',
        });
      };

      card.addEventListener('mouseenter', handleMouseEnter);
      card.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        tl.kill();
        card.removeEventListener('mouseenter', handleMouseEnter);
        card.removeEventListener('mouseleave', handleMouseLeave);
      };
    }

    return () => {
      tl.kill();
    };
  }, [index]);

  const isEven = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      className={`relative group cursor-default ${isEven ? 'lg:mr-auto' : 'lg:ml-auto'
        }`}
      style={{ maxWidth: '800px' }}
    >
      <div className="relative overflow-hidden bg-white border border-orange-200/60 hover:border-orange-500/50 transition-colors duration-300 shadow-sm hover:shadow-lg hover:shadow-orange-500/10">
        <div
          ref={maskRef}
          className="relative"
          style={{ clipPath: 'inset(0 100% 0 0)' }}
        >
          <div className={`absolute inset-0 bg-gradient-to-${isEven ? 'r' : 'l'} from-orange-500/5 to-transparent`} />

          <div ref={contentRef} className="relative p-8 md:p-10">
            <div className="flex flex-col gap-4">
              {/* Category Badge */}
              <div className="flex-shrink-0">
                <span className="inline-block px-4 py-2 bg-orange-500/10 text-orange-400 text-xs font-bold tracking-wider uppercase">
                  {project.category}
                </span>
              </div>

              {/* Title */}
              <div className="relative mb-2">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 group-hover:text-orange-500 transition-colors duration-300">
                  {project.title}
                </h3>
                <div
                  ref={underlineRef}
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-orange-500 origin-left"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>

              {/* Problem */}
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Problem</span>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {project.problem}
                </p>
              </div>

              {/* Approach */}
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Approach</span>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {project.approach}
                </p>
              </div>

              {/* Stack & Relevance */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 pt-2 border-t border-orange-100">
                <div className="flex-1">
                  <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Stack</span>
                  <span className="text-sm text-orange-600 font-mono">
                    {project.stack}
                  </span>
                </div>
                <div className="flex-1">
                  <span className="text-xs text-gray-400 uppercase tracking-wider block mb-1">Relevance</span>
                  <span className="text-sm text-gray-700">
                    {project.relevance}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`absolute ${isEven ? 'right-0 top-0' : 'left-0 top-0'} w-16 h-16 overflow-hidden`}>
          <div className={`absolute ${isEven ? '-right-8' : '-left-8'} -top-8 w-16 h-16 bg-orange-500/5 rotate-45`} />
        </div>
      </div>
    </div>
  );
}

// ============================================
// MAIN PROJECT CARDS COMPONENT
// ============================================

export default function ProjectCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <div ref={containerRef} className="relative space-y-8">
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-orange-400/40 via-orange-200 to-transparent hidden lg:block" />

      <div className="space-y-12">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
