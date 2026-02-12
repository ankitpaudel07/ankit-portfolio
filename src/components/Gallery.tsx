/**
 * Photography Gallery Component
 * 
 * Minimal photography grid with smooth transitions.
 * Features:
 * - Staggered reveal animations
 * - Hover effects with scale and overlay
 * - Lightbox functionality
 * - Reduced motion support
 */

import { useRef, useLayoutEffect, useState } from 'react';
import { gsap, ScrollTrigger, getAnimationSettings, prefersReducedMotion } from '@/lib/gsap';

// ============================================
// TYPES & DATA
// ============================================

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    alt: 'Mountain landscape in Nepal',
    caption: 'Himalayan Peaks',
    category: 'Landscape',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
    alt: 'Temple architecture',
    caption: 'Temple at Dawn',
    category: 'Architecture',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800&q=80',
    alt: 'Nepal street scene',
    caption: 'Streets of Kathmandu',
    category: 'Street',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=800&q=80',
    alt: 'Forest pathway',
    caption: 'Forest Light',
    category: 'Nature',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80',
    alt: 'Lake reflection',
    caption: 'Still Waters',
    category: 'Landscape',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
    alt: 'Morning mist',
    caption: 'Morning Mist',
    category: 'Nature',
  },
];

// ============================================
// INDIVIDUAL GALLERY ITEM
// ============================================

interface GalleryItemProps {
  image: GalleryImage;
  index: number;
  onClick: () => void;
}

function GalleryItem({ image, index, onClick }: GalleryItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!itemRef.current) return;

    const settings = getAnimationSettings();
    const reducedMotion = prefersReducedMotion();
    const item = itemRef.current;

    if (!reducedMotion) {
      gsap.set(item, {
        opacity: 0,
        y: 60,
        scale: 0.95,
      });
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: item,
        start: 'top 90%',
        end: 'top 50%',
        scrub: settings.scrub,
      },
    });

    if (!reducedMotion) {
      tl.to(item, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: 'power3.out',
      }, index * 0.05);
    } else {
      gsap.set(item, { opacity: 1, y: 0, scale: 1 });
    }

    if (!reducedMotion) {
      const handleMouseEnter = () => {
        gsap.to(imageRef.current, {
          scale: 1.1,
          duration: 0.6,
          ease: 'power2.out',
        });

        gsap.to(overlayRef.current, {
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out',
        });

        gsap.to(captionRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: 'power3.out',
        });
      };

      const handleMouseLeave = () => {
        gsap.to(imageRef.current, {
          scale: 1,
          duration: 0.6,
          ease: 'power2.out',
        });

        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out',
        });

        gsap.to(captionRef.current, {
          y: 20,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
        });
      };

      item.addEventListener('mouseenter', handleMouseEnter);
      item.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        tl.kill();
        item.removeEventListener('mouseenter', handleMouseEnter);
        item.removeEventListener('mouseleave', handleMouseLeave);
      };
    }

    return () => {
      tl.kill();
    };
  }, [index]);

  return (
    <div
      ref={itemRef}
      onClick={onClick}
      className="relative aspect-[4/3] overflow-hidden cursor-pointer group"
    >
      <img
        ref={imageRef}
        src={image.src}
        alt={image.alt}
        className="w-full h-full object-cover transition-transform will-change-transform"
        loading="lazy"
      />

      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-0 transition-opacity"
      />

      <div className="absolute top-4 left-4 z-10">
        <span className="px-3 py-1 bg-orange-500/80 text-white text-xs font-bold tracking-wider uppercase">
          {image.category}
        </span>
      </div>

      <div
        ref={captionRef}
        className="absolute bottom-0 left-0 right-0 p-6 z-10 translate-y-5 opacity-0"
      >
        <h3 className="text-xl font-bold text-white mb-1">
          {image.caption}
        </h3>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span>View Full Size</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
        </div>
      </div>

      <div className="absolute bottom-0 right-0 w-12 h-12 overflow-hidden">
        <div className="absolute -bottom-6 -right-6 w-12 h-12 bg-orange-500/20 rotate-45 group-hover:bg-orange-500/40 transition-colors" />
      </div>
    </div>
  );
}

// ============================================
// LIGHTBOX COMPONENT
// ============================================

interface LightboxProps {
  image: GalleryImage | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

function Lightbox({ image, onClose, onNext, onPrev }: LightboxProps) {
  const lightboxRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    if (!image || !lightboxRef.current) return;

    gsap.fromTo(lightboxRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power2.out' }
    );

    gsap.fromTo(imageRef.current,
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out', delay: 0.1 }
    );

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [image, onClose, onNext, onPrev]);

  const handleClose = () => {
    gsap.to(lightboxRef.current, {
      opacity: 0,
      duration: 0.2,
      onComplete: onClose,
    });
  };

  if (!image) return null;

  return (
    <div
      ref={lightboxRef}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center"
      onClick={handleClose}
    >
      <button
        onClick={handleClose}
        className="absolute top-6 right-6 z-10 w-12 h-12 flex items-center justify-center text-white hover:text-orange-400 transition-colors"
      >
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-white hover:text-orange-400 transition-colors"
      >
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-white hover:text-orange-400 transition-colors"
      >
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div
        className="relative max-w-5xl max-h-[80vh] mx-16"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          ref={imageRef}
          src={image.src}
          alt={image.alt}
          className="max-w-full max-h-[80vh] object-contain"
        />

        <div className="absolute -bottom-16 left-0 right-0 text-center">
          <span className="px-4 py-2 bg-orange-500 text-white text-sm font-bold tracking-wider uppercase">
            {image.category}
          </span>
          <h3 className="mt-4 text-2xl font-bold text-white">
            {image.caption}
          </h3>
        </div>
      </div>
    </div>
  );
}

// ============================================
// MAIN GALLERY COMPONENT
// ============================================

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  const handleImageClick = (image: GalleryImage, index: number) => {
    setSelectedImage(image);
    setSelectedIndex(index);
  };

  const handleNext = () => {
    const nextIndex = (selectedIndex + 1) % galleryImages.length;
    setSelectedIndex(nextIndex);
    setSelectedImage(galleryImages[nextIndex]);
  };

  const handlePrev = () => {
    const prevIndex = (selectedIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedIndex(prevIndex);
    setSelectedImage(galleryImages[prevIndex]);
  };

  return (
    <>
      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryImages.map((image, index) => (
          <GalleryItem
            key={image.id}
            image={image}
            index={index}
            onClick={() => handleImageClick(image, index)}
          />
        ))}
      </div>

      <Lightbox
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </>
  );
}
