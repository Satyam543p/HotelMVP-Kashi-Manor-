import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Ship, Compass, ArrowDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function GangaJourneySection() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const diyaRef = useRef(null);
  const ripplePatternRef = useRef(null);

  // References for narrative cards
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  useGSAP(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return;

    const path = pathRef.current;
    if (!path) return;

    const pathLength = path.getTotalLength();
    
    // Set up the dasharray for scroll drawing
    gsap.set(path, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    // 1. Draw river path on scroll
    gsap.to(path, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 40%',
        end: 'bottom 80%',
        scrub: 1,
      },
    });

    // 2. Animate flowing river waves & change direction based on scroll
    const waveTween = gsap.to('.river-wave-pattern', {
      attr: { y: '-=40' },
      duration: 3,
      repeat: -1,
      ease: 'none'
    });

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        // Change pattern skew and flow speed based on scroll speed & direction
        const velocity = self.getVelocity();
        const flowSpeed = 3 - Math.min(2.5, Math.abs(velocity) / 400);
        const directionFactor = velocity > 0 ? 1 : -1;
        const skewVal = (velocity / 200) * directionFactor;

        gsap.to(waveTween, {
          duration: 0.6,
          timeScale: 3 / flowSpeed, // speed up when scrolling
          ease: 'power2.out'
        });

        // Rotate/skew waves inside the pattern transform to visually "change direction"
        gsap.to(ripplePatternRef.current, {
          attr: { patternTransform: `rotate(${skewVal * 4} 20 20) skewX(${skewVal * 1.5})` },
          duration: 0.5,
          ease: 'power1.out'
        });
      }
    });

    // 3. Animate the floating Diya following the winding river path
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 40%',
      end: 'bottom 80%',
      scrub: 1.2,
      onUpdate: (self) => {
        const progress = self.progress;
        // Find point on the path at this progress
        const point = path.getPointAtLength(progress * pathLength);
        
        // Find a slightly advanced point to calculate rotation angle
        const nextPoint = path.getPointAtLength(Math.min(1, progress + 0.01) * pathLength);
        const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * (180 / Math.PI);

        gsap.to(diyaRef.current, {
          x: point.x,
          y: point.y,
          rotation: angle - 90, // align pointing forward along path
          opacity: progress > 0.02 && progress < 0.98 ? 1 : 0,
          duration: 0.2,
          overwrite: 'auto',
        });
      }
    });

    // 4. Staggered reveal for Narrative cards with 3D entry rotations
    const cards = [card1Ref.current, card2Ref.current, card3Ref.current];
    cards.forEach((card, idx) => {
      const isLeft = idx % 2 === 0;
      
      gsap.fromTo(card,
        {
          opacity: 0,
          x: isLeft ? -70 : 70,
          rotateY: isLeft ? 15 : -15,
          scale: 0.95,
          filter: 'blur(5px)',
        },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Card hover 3D float effect
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const mouseX = e.clientX - rect.left - rect.width / 2;
        const rotateY = (mouseX / (rect.width / 2)) * 6;
        gsap.to(card.querySelector('.card-inner-3d'), {
          rotateY,
          transformOrigin: 'center center',
          duration: 0.4,
          ease: 'power2.out',
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card.querySelector('.card-inner-3d'), {
          rotateY: 0,
          duration: 1,
          ease: 'elastic.out(1, 0.4)',
        });
      });
    });

  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-luxury-bg border-y border-luxury-border/10 overflow-hidden"
      style={{ minHeight: '1600px' }}
    >
      {/* Dynamic Background Sacred Geometry Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="river-sacred-grid" width="120" height="120" patternUnits="userSpaceOnUse">
            <circle cx="60" cy="60" r="45" stroke="#d4a853" strokeWidth="0.3" fill="none" />
            <circle cx="60" cy="60" r="2" fill="#d4a853" />
            <line x1="0" y1="60" x2="120" y2="60" stroke="#d4a853" strokeWidth="0.15" strokeDasharray="3 9" />
            <line x1="60" y1="0" x2="60" y2="120" stroke="#d4a853" strokeWidth="0.15" strokeDasharray="3 9" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#river-sacred-grid)" />
        </svg>
      </div>

      {/* Floating Petals / Ganga Mist Background Glows */}
      <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] rounded-full bg-luxury-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[15%] w-[450px] h-[450px] rounded-full bg-luxury-maroon/5 blur-[140px] pointer-events-none" />

      {/* ── River Winding SVG Overlay (Visible Center Column) ── */}
      <div className="absolute inset-0 flex justify-center pointer-events-none z-[2]">
        <svg
          className="h-full w-full max-w-[800px] opacity-90"
          viewBox="0 0 800 1600"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            {/* Dynamic Pattern inside River Waving Lines */}
            <pattern
              ref={ripplePatternRef}
              id="river-wave"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(0 20 20)"
            >
              {/* Waving water pattern in rich blue/teal */}
              <path
                className="river-wave-pattern"
                d="M 0,10 Q 10,18 20,10 T 40,10 M 0,25 Q 10,33 20,25 T 40,25"
                stroke="rgba(30, 136, 168, 0.45)"
                strokeWidth="1.6"
                fill="none"
              />
              {/* Gold reflection ripples */}
              <path
                className="river-wave-pattern"
                d="M 0,18 Q 10,24 20,18 T 40,18 M 0,33 Q 10,39 20,33 T 40,33"
                stroke="rgba(212, 168, 83, 0.22)"
                strokeWidth="1.1"
                fill="none"
              />
            </pattern>

            {/* Glowing filter for floating diya */}
            <filter id="diya-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Gradient along the river - deep teals, blues, and gold reflections */}
            <linearGradient id="river-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(13, 92, 117, 0)" />
              <stop offset="15%" stopColor="rgba(30, 136, 168, 0.45)" />
              <stop offset="35%" stopColor="rgba(43, 175, 214, 0.5)" />
              <stop offset="50%" stopColor="rgba(212, 168, 83, 0.35)" />
              <stop offset="65%" stopColor="rgba(43, 175, 214, 0.5)" />
              <stop offset="85%" stopColor="rgba(30, 136, 168, 0.45)" />
              <stop offset="100%" stopColor="rgba(13, 92, 117, 0)" />
            </linearGradient>

            {/* Gradient for Diya Body */}
            <linearGradient id="diya-body-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d4a853" />
              <stop offset="100%" stopColor="#8c703d" />
            </linearGradient>
          </defs>

          {/* Underlay glowing river shadow - widened */}
          <path
            d="M 400,0 C 560,250 240,400 300,650 C 360,900 640,1050 400,1300 C 200,1480 500,1520 400,1600"
            stroke="url(#river-grad)"
            strokeWidth="72"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Main River Channel filled with Wave Pattern - widened */}
          <path
            d="M 400,0 C 560,250 240,400 300,650 C 360,900 640,1050 400,1300 C 200,1480 500,1520 400,1600"
            stroke="url(#river-wave)"
            strokeWidth="46"
            strokeLinecap="round"
          />

          {/* Dynamic Scroll-Drawing Core River Thread */}
          <path
            ref={pathRef}
            d="M 400,0 C 560,250 240,400 300,650 C 360,900 640,1050 400,1300 C 200,1480 500,1520 400,1600"
            stroke="url(#river-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* ── Floating Glowing Diya (Placed inside the SVG) ── */}
          <g
            ref={diyaRef}
            className="pointer-events-none opacity-0 select-none will-change-transform z-10"
            style={{ transformOrigin: '0px 0px' }}
          >
            {/* Draw Diya local paths centered at (0,0) */}
            <path
              d="M 0,-15 Q 16,-15 11,0 Q 8,12 0,14 Q -8,12 -11,0 Q -16,-15 0,-15 Z"
              fill="url(#diya-body-grad)"
              stroke="#d4a853"
              strokeWidth="1.5"
            />
            {/* Wick */}
            <line x1="0" y1="-18" x2="0" y2="-15" stroke="#5a4020" strokeWidth="1" />
            
            {/* Flickering oil flame */}
            <path
              d="M 0,-50 Q 6,-32 3,-22 Q 0,-17 0,-17 Q 0,-17 -3,-22 Q -6,-32 0,-50 Z"
              fill="#ffe0a0"
              filter="url(#diya-glow)"
              style={{
                animation: 'float 0.4s ease-in-out infinite alternate',
                transformOrigin: '0px -17px',
              }}
            />
            <path
              d="M 0,-38 Q 3,-30 2,-24 Q 0,-21 0,-21 Q 0,-21 -2,-24 Q -3,-30 0,-38 Z"
              fill="#fff8e0"
              opacity="0.8"
            />
          </g>
        </svg>
      </div>

      {/* ── Section Content & Story Cards ── */}
      <div className="relative max-w-7xl mx-auto px-6 py-24 z-10 flex flex-col items-center">
        
        {/* Intro Header */}
        <div className="text-center max-w-xl mb-32 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-luxury-gold/20 rounded-full bg-luxury-gold/5 mb-6">
            <Compass className="h-3 w-3 text-luxury-gold animate-spin-slow" />
            <span className="text-[9px] tracking-[0.25em] uppercase text-luxury-gold font-semibold font-sans">
              Scroll to Flow
            </span>
          </div>
          <h2 className="font-serif text-4xl md:text-5.5xl font-light text-luxury-cream tracking-tight leading-tight">
            The Flow of <span className="italic text-shimmer">Sacred Time</span>
          </h2>
          <p className="mt-4 font-sans text-xs font-light text-luxury-textMuted leading-relaxed tracking-wider">
            Trace the winding course of the Ganges as it flows past the sandstone walls of Kashi Manor. 
            Scroll down to watch the river shape, guide, and unveil the soul of Varanasi.
          </p>
          <div className="mt-8 flex justify-center">
            <div className="flex flex-col items-center gap-1.5 opacity-60 animate-bounce">
              <span className="text-[8px] uppercase tracking-ultra text-luxury-textFaint font-sans">Scroll Journey</span>
              <ArrowDown className="h-3.5 w-3.5 text-luxury-gold" />
            </div>
          </div>
        </div>

        {/* Narrative Cards Stacked Alongside River Path */}
        <div className="w-full flex flex-col gap-[360px] pb-32">
          
          {/* Card 1: Varanasi Ghats (Left Aligned) */}
          <div className="w-full flex justify-start">
            <div
              ref={card1Ref}
              className="w-full md:w-[45%] max-w-md pointer-events-auto"
              style={{ perspective: '1000px' }}
            >
              <div className="card-inner-3d glass border border-luxury-border/25 bg-luxury-surface/90 p-8 shadow-[0_30px_70px_rgba(0,0,0,0.55)] relative transition-all duration-300 hover:border-luxury-gold/40">
                {/* Visual Image container */}
                <div className="aspect-[16/9] w-full overflow-hidden border border-luxury-border/10 mb-6 relative group">
                  <img
                    src="https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80"
                    alt="Morning Ganges boat rituals"
                    className="w-full h-full object-cover transition-transform duration-[2.5s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] tracking-widest uppercase text-luxury-gold font-sans font-medium">
                    Assi Ghat Sunrise
                  </span>
                </div>

                <div className="flex items-center gap-2.5 mb-3">
                  <Ship className="h-3.5 w-3.5 text-luxury-gold" />
                  <span className="text-[10px] tracking-ultra uppercase text-luxury-gold font-semibold">
                    The Sacred Waters
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-light text-luxury-cream mb-4 leading-tight tracking-tight">
                  Ancient Ghats of Varanasi
                </h3>
                <p className="font-sans text-xs font-light text-luxury-textMuted leading-[1.8] tracking-wide">
                  For over three thousand years, these stone steps have witnessed the timeless morning Aarti. 
                  Mist rises off the water like incense, blending with temple bells and sacred chants.
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Hotel Scenery & Views (Right Aligned) */}
          <div className="w-full flex justify-end">
            <div
              ref={card2Ref}
              className="w-full md:w-[45%] max-w-md pointer-events-auto"
              style={{ perspective: '1000px' }}
            >
              <div className="card-inner-3d glass border border-luxury-border/25 bg-luxury-surface/90 p-8 shadow-[0_30px_70px_rgba(0,0,0,0.55)] relative transition-all duration-300 hover:border-luxury-gold/40">
                {/* Visual Image container */}
                <div className="aspect-[16/9] w-full overflow-hidden border border-luxury-border/10 mb-6 relative group">
                  <img
                    src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80"
                    alt="Sandstone balcony river view"
                    className="w-full h-full object-cover transition-transform duration-[2.5s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] tracking-widest uppercase text-luxury-gold font-sans font-medium">
                    Balcony Vista
                  </span>
                </div>

                <div className="flex items-center gap-2.5 mb-3">
                  <span className="text-luxury-gold text-xs">✦</span>
                  <span className="text-[10px] tracking-ultra uppercase text-luxury-gold font-semibold">
                    Haveli Scenery
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-light text-luxury-cream mb-4 leading-tight tracking-tight">
                  Presiding Over the River
                </h3>
                <p className="font-sans text-xs font-light text-luxury-textMuted leading-[1.8] tracking-wide">
                  Built directly into the ancient sandstone foundations overlooking the Ganges, Kashi Manor offers
                  private stone balconies and open terraces. Watch the floating candles drift down the river from your morning tea lounge.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Showcase Rooms Sneak Peak (Left Aligned) */}
          <div className="w-full flex justify-start">
            <div
              ref={card3Ref}
              className="w-full md:w-[45%] max-w-md pointer-events-auto"
              style={{ perspective: '1000px' }}
            >
              <div className="card-inner-3d glass border border-luxury-border/25 bg-luxury-surface/90 p-8 shadow-[0_30px_70px_rgba(0,0,0,0.55)] relative transition-all duration-300 hover:border-luxury-gold/40">
                {/* Visual Image container */}
                <div className="aspect-[16/9] w-full overflow-hidden border border-luxury-border/10 mb-6 relative group">
                  <img
                    src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
                    alt="Maharaja suite bed details"
                    className="w-full h-full object-cover transition-transform duration-[2.5s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-3 left-3 text-[10px] tracking-widest uppercase text-luxury-gold font-sans font-medium">
                    The Maharaja Suite
                  </span>
                </div>

                <div className="flex items-center gap-2.5 mb-3">
                  <span className="text-luxury-gold text-xs">✦</span>
                  <span className="text-[10px] tracking-ultra uppercase text-luxury-gold font-semibold">
                    Luxury Chambers
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-light text-luxury-cream mb-4 leading-tight tracking-tight">
                  Chambers of Quiet Luxury
                </h3>
                <p className="font-sans text-xs font-light text-luxury-textMuted leading-[1.8] tracking-wide">
                  Behind arched wood entryways lie high-ceilinged chambers adorned with silk drapes, original carvings,
                  and modern comforts. Stroll below to find your perfect sanctuary.
                </p>
                <div className="mt-5 pt-4 border-t border-luxury-border/15">
                  <a
                    href="#suites"
                    className="inline-flex items-center gap-2 text-[10px] font-semibold tracking-widest uppercase text-luxury-gold transition-all duration-300 hover:gap-3.5"
                  >
                    <span>Jump to Gallery</span>
                    <ArrowDown className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default GangaJourneySection;
