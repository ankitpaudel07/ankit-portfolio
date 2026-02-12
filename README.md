# Racing Portfolio

A cinematic, scroll-driven website inspired by [landonorris.com](https://landonorris.com) featuring premium 3D visuals, smooth scroll animations, and a dark racing aesthetic.

![Racing Portfolio](https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80)

## Features

### 3D Hero Section
- Full-screen 3D helmet object using React Three Fiber
- Mouse-responsive rotation with smooth interpolation
- Idle floating animation
- WebGL fallback for unsupported browsers
- Optimized rendering with clamped DPR

### Smooth Scrolling
- Lenis smooth scroll integration
- Synchronized with GSAP ScrollTrigger
- iOS-optimized for mobile stability
- Reduced motion support for accessibility

### Scroll-Triggered Animations
- **Chapter 1 (Hero)**: Pinned section with text reveal around 3D object
- **Chapter 2 (About)**: Character-by-character typography reveal
- **Chapter 3 (Achievements)**: Cards slide in with clip-path masks
- **Chapter 4 (Gallery)**: Staggered image reveals with hover effects
- **Chapter 5 (CTA/Footer)**: Social links and newsletter signup

### Interactive Elements
- Hover micro-interactions (scale, tilt, underline wipe)
- Lightbox gallery with keyboard navigation
- Responsive navigation
- Touch-friendly on mobile devices

### Accessibility
- Reduced motion preference detection
- Keyboard navigation support
- Semantic HTML structure
- Focus states for interactive elements

## Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS 3.4
- **3D Graphics**: React Three Fiber + Three.js + Drei
- **Animations**: GSAP + ScrollTrigger
- **Smooth Scroll**: Lenis
- **UI Components**: shadcn/ui (40+ pre-installed)

## Project Structure

```
src/
├── components/
│   ├── Hero3D.tsx          # 3D scene with helmet object
│   ├── ScrollChapters.tsx  # Main scroll container with all chapters
│   ├── AchievementCards.tsx # Animated achievement cards
│   └── Gallery.tsx         # Image gallery with lightbox
├── lib/
│   ├── gsap.ts            # GSAP configuration & utilities
│   └── lenis.ts           # Lenis smooth scroll setup
├── App.tsx                # Main app component
├── index.css              # Global styles
└── main.tsx               # Entry point
```

## Configuration Options

### Animation Durations (lib/gsap.ts)
```typescript
const animConfig = {
  duration: {
    fast: 0.3,      // Quick interactions
    normal: 0.6,    // Standard animations
    slow: 1.0,      // Cinematic reveals
    cinematic: 1.5, // Hero animations
  },
  // ...
};
```

### Lenis Smooth Scroll (lib/lenis.ts)
```typescript
const lenisConfig = {
  duration: 1.2,        // Scroll smoothness
  smoothWheel: true,    // Enable smooth wheel
  wheelMultiplier: 1,   // Wheel sensitivity
  touchMultiplier: 2,   // Touch sensitivity
};
```

### 3D Performance (components/Hero3D.tsx)
```typescript
<Canvas
  dpr={[1, 2]}        // Clamp DPR for performance
  gl={{
    antialias: true,
    powerPreference: 'high-performance',
  }}
/>
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Development

The development server runs at `http://localhost:5173`

### Build

Production build outputs to `dist/` directory:

```bash
npm run build
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### WebGL Fallback
If WebGL is not supported, the 3D hero section gracefully falls back to a static gradient design.

## Performance Optimizations

1. **DPR Clamping**: Limits pixel ratio to 2x for performance
2. **Lazy Loading**: Images load as they enter viewport
3. **GPU Acceleration**: Transform-based animations
4. **Code Splitting**: Dynamic imports for heavy components
5. **Will-Change**: Applied to animated elements

## Accessibility

- `prefers-reduced-motion` media query support
- Keyboard navigation for gallery lightbox
- Semantic HTML structure
- ARIA labels on interactive elements
- Focus visible states

## Customization

### Colors
Edit CSS variables in `src/index.css`:

```css
:root {
  --racing-orange: 18 100% 60%;
  --racing-dark: 222 47% 4%;
  --racing-slate: 222 30% 12%;
}
```

### Content
Update content in respective chapter components:
- `ScrollChapters.tsx` - Hero, About, CTA content
- `AchievementCards.tsx` - Achievement data
- `Gallery.tsx` - Gallery images

## License

MIT License - feel free to use this template for your own projects.

## Credits

- Design inspired by [landonorris.com](https://landonorris.com)
- 3D graphics powered by [Three.js](https://threejs.org) and [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- Animations by [GSAP](https://greensock.com/gsap/)
- Smooth scroll by [Lenis](https://github.com/darkroomengineering/lenis)
