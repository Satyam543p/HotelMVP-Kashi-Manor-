import React, { useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LotusMandala, TempleSkyline, FloatingPetals } from '../components/SvgElements';

gsap.registerPlugin(ScrollTrigger);

/* ── Floating Particle ─────────────────────────────────────────────────── */
function Particle({ style }) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: style.size,
        height: style.size,
        background: `radial-gradient(circle, rgba(212,168,83,${style.opacity}) 0%, transparent 70%)`,
        left: style.x,
        top: style.y,
        animation: `float ${style.duration}s ease-in-out infinite`,
        animationDelay: `${style.delay}s`,
        filter: 'blur(1px)',
      }}
    />
  );
}

const PARTICLES = [
  { size: '6px',  opacity: 0.5, x: '12%',  y: '18%', duration: 6,  delay: 0 },
  { size: '4px',  opacity: 0.4, x: '82%',  y: '12%', duration: 8,  delay: 1.5 },
  { size: '8px',  opacity: 0.25,x: '72%',  y: '58%', duration: 7,  delay: 0.8 },
  { size: '3px',  opacity: 0.6, x: '22%',  y: '72%', duration: 9,  delay: 2.2 },
  { size: '5px',  opacity: 0.35,x: '58%',  y: '82%', duration: 5,  delay: 3 },
  { size: '10px', opacity: 0.15,x: '90%',  y: '38%', duration: 10, delay: 1 },
  { size: '4px',  opacity: 0.45,x: '38%',  y: '8%',  duration: 7,  delay: 4 },
  { size: '6px',  opacity: 0.3, x: '94%',  y: '78%', duration: 8,  delay: 2.5 },
  { size: '3px',  opacity: 0.5, x: '5%',   y: '55%', duration: 11, delay: 0.5 },
  { size: '7px',  opacity: 0.2, x: '48%',  y: '42%', duration: 9,  delay: 3.5 },
];

/* ── Animated number counter ───────────────────────────────────────────── */
function StatBadge({ number, suffix = '', label, delay }) {
  const numRef = useRef(null);
  useGSAP(() => {
    gsap.from(numRef.current, {
      textContent: 0,
      duration: 2.5,
      ease: 'power2.out',
      snap: { textContent: 1 },
      delay,
      scrollTrigger: { trigger: numRef.current, start: 'top 90%' },
    });
  });
  return (
    <div className="flex flex-col items-center px-6 md:px-8 first:pl-0 last:pr-0">
      <div className="flex items-baseline gap-0.5">
        <span ref={numRef} className="font-serif text-3xl md:text-4xl text-shimmer font-light">
          {number}
        </span>
        {suffix && <span className="font-serif text-lg text-luxury-gold/60">{suffix}</span>}
      </div>
      <span className="mt-1.5 text-2xs tracking-ultra uppercase text-luxury-textMuted font-sans">
        {label}
      </span>
    </div>
  );
}

/* ── Cursor Glow ───────────────────────────────────────────────────────── */
function CursorGlow({ containerRef }) {
  const glowRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !glowRef.current) return;

    const handleMove = (e) => {
      const rect = container.getBoundingClientRect();
      gsap.to(glowRef.current, {
        left: e.clientX - rect.left,
        top: e.clientY - rect.top,
        duration: 0.9,
        ease: 'power2.out',
      });
    };
    const handleEnter = () => gsap.to(glowRef.current, { opacity: 1, duration: 0.5 });
    const handleLeave = () => gsap.to(glowRef.current, { opacity: 0, duration: 0.5 });

    container.addEventListener('mousemove', handleMove);
    container.addEventListener('mouseenter', handleEnter);
    container.addEventListener('mouseleave', handleLeave);
    return () => {
      container.removeEventListener('mousemove', handleMove);
      container.removeEventListener('mouseenter', handleEnter);
      container.removeEventListener('mouseleave', handleLeave);
    };
  }, [containerRef]);

  return (
    <div ref={glowRef} className="absolute pointer-events-none z-[6] opacity-0"
      style={{
        width: 500, height: 500,
        transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle, rgba(212,168,83,0.06) 0%, rgba(201,137,109,0.02) 30%, transparent 60%)',
        filter: 'blur(2px)',
      }}
    />
  );
}

/* ── 3D Parallax Layer Component ───────────────────────────────────────── */
function ParallaxLayer({ children, speed = 0.5, className = '', containerRef }) {
  const layerRef = useRef(null);

  useGSAP(() => {
    gsap.to(layerRef.current, {
      yPercent: speed * 30,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef?.current || document.documentElement,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      },
    });
  });

  return <div ref={layerRef} className={`absolute will-change-transform ${className}`}>{children}</div>;
}

/* ── Main Hero ─────────────────────────────────────────────────────────── */
function Hero({ onExploreClick }) {
  const containerRef  = useRef(null);
  const bgRef         = useRef(null);
  const overlayRef    = useRef(null);
  const eyebrowRef    = useRef(null);
  const titleLine1Ref = useRef(null);
  const titleLine2Ref = useRef(null);
  const subtitleRef   = useRef(null);
  const ctaGroupRef   = useRef(null);
  const statsRef      = useRef(null);
  const scrollCueRef  = useRef(null);

  useGSAP(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(bgRef.current,
      { scale: 1.18, filter: 'blur(10px) brightness(0.7)' },
      { scale: 1.04, filter: 'blur(0px) brightness(1)', duration: 2.8, ease: 'power2.out' }
    )
    .fromTo(overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.8 },
      '<'
    )
    .fromTo(eyebrowRef.current,
      { opacity: 0, y: 25, letterSpacing: '0.7em' },
      { opacity: 1, y: 0, letterSpacing: '0.35em', duration: 1.1 },
      '-=1.2'
    )
    const wordsLine1 = titleLine1Ref.current.querySelectorAll('.hero-word');
    const wordsLine2 = titleLine2Ref.current.querySelectorAll('.hero-word');

    tl.fromTo(wordsLine1,
      { y: '110%', rotateX: 30, opacity: 0 },
      { y: '0%', rotateX: 0, opacity: 1, duration: 1.3, stagger: 0.15, ease: 'power4.out' },
      '-=0.6'
    )
    .fromTo(wordsLine2,
      { y: '110%', rotateX: 30, opacity: 0 },
      { y: '0%', rotateX: 0, opacity: 1, duration: 1.3, stagger: 0.15, ease: 'power4.out' },
      '-=1.0'
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 22, filter: 'blur(6px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1 },
      '-=0.7'
    )
    .fromTo(ctaGroupRef.current,
      { opacity: 0, y: 35, scale: 0.92 },
      { opacity: 1, y: 0, scale: 1, duration: 1.1 },
      '-=0.6'
    )
    .fromTo(statsRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.9 },
      '-=0.5'
    )
    .fromTo(scrollCueRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.7 },
      '-=0.2'
    );

    if (!isReduced) {
      gsap.to(bgRef.current, {
        yPercent: 30,
        scale: 1.2,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      gsap.to('.hero-content-fade', {
        opacity: 0,
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: '55% top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      id="home"
      className="relative flex h-screen w-full flex-col overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* ── Background Image ─────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgRef}
          src="https://images.unsplash.com/photo-1561361513-2d000a50f0db?auto=format&fit=crop&w=1920&q=90"
          alt="Sacred Ganges Ghats at dawn"
          className="h-full w-full object-cover object-center will-change-transform"
          style={{ transformOrigin: 'center center' }}
        />
        <div ref={overlayRef} className="absolute inset-0"
          style={{
            background: `
              linear-gradient(to bottom, rgba(6,7,16,0.5) 0%, rgba(6,7,16,0.1) 30%, rgba(6,7,16,0.5) 70%, rgba(6,7,16,1) 100%),
              linear-gradient(to right, rgba(6,7,16,0.5) 0%, transparent 50%)
            `,
          }}
        />
        <div className="absolute inset-0 bg-hero-vignette opacity-50" />
      </div>

      {/* ── 3D SVG Layers ────────────────────────────────────────────── */}

      {/* Layer 1: Temple Skyline (deepest, slowest) */}
      <ParallaxLayer speed={0.3} className="bottom-0 left-0 right-0 z-[3] h-48" containerRef={containerRef}>
        <TempleSkyline className="w-full h-full" color="rgba(212,168,83,0.04)" />
      </ParallaxLayer>

      {/* Layer 2: Temple Skyline flipped (medium depth) */}
      <ParallaxLayer speed={0.5} className="bottom-0 left-0 right-0 z-[4] h-36" containerRef={containerRef}>
        <TempleSkyline className="w-full h-full" color="rgba(212,168,83,0.07)" flip />
      </ParallaxLayer>

      {/* Layer 3: Lotus Mandala (floats at right side) */}
      <ParallaxLayer speed={0.15} className="top-[5%] right-[-8%] z-[5] hidden lg:block" containerRef={containerRef}>
        <LotusMandala size={550} className="opacity-40" />
      </ParallaxLayer>

      {/* Small mandala on left (mobile visible too) */}
      <ParallaxLayer speed={0.25} className="bottom-[15%] left-[-5%] z-[5]" containerRef={containerRef}>
        <LotusMandala size={250} className="opacity-20" />
      </ParallaxLayer>

      {/* ── Cursor Glow ──────────────────────────────────────────────── */}
      <CursorGlow containerRef={containerRef} />

      {/* ── Floating Particles ───────────────────────────────────────── */}
      {PARTICLES.map((p, i) => <Particle key={i} style={p} />)}

      {/* ── Decorative vertical dashed line ──────────────────────────── */}
      <div className="absolute top-[15%] right-16 z-[7] hidden xl:block opacity-[0.12]">
        <svg width="1" height="400" viewBox="0 0 1 400">
          <line x1="0.5" y1="0" x2="0.5" y2="400"
            stroke="url(#vline)" strokeWidth="1" strokeDasharray="4 6"
          />
          <defs>
            <linearGradient id="vline" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
              <stop offset="0%" stopColor="transparent"/>
              <stop offset="30%" stopColor="#d4a853"/>
              <stop offset="70%" stopColor="#c9896d"/>
              <stop offset="100%" stopColor="transparent"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ── Left decorative column ───────────────────────────────────── */}
      <div className="absolute top-[20%] left-8 z-[7] hidden xl:block opacity-[0.1]">
        <svg width="20" height="350" viewBox="0 0 20 350" fill="none">
          {/* Vertical dots */}
          {Array.from({ length: 18 }).map((_, i) => (
            <circle key={i} cx="10" cy={10 + i * 20} r={i % 3 === 0 ? '2' : '1'}
              fill="#d4a853" opacity={0.3 + (i % 4) * 0.15}
            />
          ))}
          {/* Connecting line */}
          <line x1="10" y1="0" x2="10" y2="350" stroke="#d4a853" strokeWidth="0.3" strokeDasharray="2 8" />
        </svg>
      </div>

      {/* ── Spacer for fixed navbar ──────────────────────────────────── */}
      <div className="h-24" />

      {/* ── Hero Content ─────────────────────────────────────────────── */}
      <div className="hero-content-fade relative z-20 flex flex-1 flex-col items-start justify-center px-6 md:px-20 lg:px-28 max-w-7xl mx-auto w-full pt-16 sm:pt-0"
        style={{ perspective: '1200px' }}
      >
        {/* Eyebrow */}
        <div ref={eyebrowRef} className="flex items-center gap-4 mb-7">
          <svg width="40" height="2" viewBox="0 0 40 2" fill="none">
            <line x1="0" y1="1" x2="40" y2="1" stroke="url(#eyebrow-line)" strokeWidth="1" />
            <defs>
              <linearGradient id="eyebrow-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#d4a853" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#c9896d" stopOpacity="0.4" />
              </linearGradient>
            </defs>
          </svg>
          <span className="text-2xs tracking-ultra uppercase font-sans font-medium"
            style={{ background: 'linear-gradient(90deg, #d4a853, #c9896d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
          >
            Varanasi · The Eternal City
          </span>
          {/* Inline SVG diya icon */}
          <svg width="12" height="16" viewBox="0 0 12 16" fill="none" className="opacity-50">
            <path d="M6,1 Q8,4 7.5,7 Q7,9 6,10 Q5,9 4.5,7 Q4,4 6,1Z" fill="#d4a853" opacity="0.7" />
            <path d="M3,11 Q2,10.5 2.5,10 L9.5,10 Q10,10.5 9,11 Q8,13 6,14 Q4,13 3,11Z" fill="#8c703d" />
          </svg>
        </div>

        {/* Title Line 1 */}
        <div ref={titleLine1Ref} className="flex flex-wrap overflow-hidden mb-1" style={{ perspective: '1000px' }}>
          {"Where Eternity".split(' ').map((word, idx) => (
            <span key={idx} className="inline-block overflow-hidden mr-4 py-1">
              <span className="hero-word inline-block font-serif text-[clamp(3rem,8vw,7.5rem)] font-light leading-[0.88] tracking-tight text-luxury-cream will-change-transform">
                {word}
              </span>
            </span>
          ))}
        </div>

        {/* Title Line 2 */}
        <div ref={titleLine2Ref} className="flex flex-wrap overflow-hidden mb-8" style={{ perspective: '1000px' }}>
          {"Meets Elegance".split(' ').map((word, idx) => (
            <span key={idx} className="inline-block overflow-hidden mr-4 py-1">
              <span className="hero-word inline-block font-serif text-[clamp(3rem,8vw,7.5rem)] font-light leading-[0.88] tracking-tight italic text-shimmer will-change-transform">
                {word}
              </span>
            </span>
          ))}
        </div>

        {/* Subtitle */}
        <p ref={subtitleRef}
          className="mb-10 max-w-lg font-sans text-sm font-light leading-relaxed tracking-widest text-luxury-textMuted uppercase"
        >
          A Restored 18th-Century Haveli Presiding Over<br className="hidden md:block"/>
          the Sacred Ganges — Varanasi's Most Intimate Retreat
        </p>

        {/* CTA Group */}
        <div ref={ctaGroupRef} className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <button
            onClick={onExploreClick}
            data-cursor-text="BOOK"
            className="btn-ripple group relative overflow-hidden px-9 py-4 text-xs font-bold tracking-ultra text-black uppercase transition-all duration-400 hover:shadow-gold-md"
            style={{ background: 'linear-gradient(135deg, #d4a853 0%, #f0d080 50%, #d4a853 100%)' }}
          >
            <span className="relative z-10 flex items-center gap-3">
              Explore the Suites
              <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </span>
          </button>

          <button
            onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
            data-cursor-text="STORY"
            className="group flex items-center gap-3 text-xs tracking-widest text-luxury-textMuted uppercase font-medium transition-colors duration-300 hover:text-luxury-gold"
          >
            <span className="relative flex h-9 w-9 items-center justify-center border border-luxury-border/50 group-hover:border-luxury-gold group-hover:bg-luxury-gold/5 transition-all duration-300">
              <svg className="w-3 h-3 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
              </svg>
              <span className="absolute inset-0 border border-luxury-gold/20 animate-ping opacity-0 group-hover:opacity-30" style={{ animationDuration: '2s' }} />
            </span>
            Discover the Heritage
          </button>
        </div>

        {/* Stats row */}
        <div ref={statsRef} className="mt-16 flex items-center divide-x divide-luxury-border/30">
          <StatBadge number={262} suffix="+" label="Years of Legacy" delay={0.2} />
          <StatBadge number={18}  label="Heritage Suites"  delay={0.4} />
          <StatBadge number={5}   suffix="★" label="Star Experience" delay={0.6} />
        </div>
      </div>

      {/* ── Scroll Cue ──────────────────────────────────────────────── */}
      <div ref={scrollCueRef} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
        <span className="text-2xs tracking-ultra uppercase text-luxury-textFaint font-sans">Scroll</span>
        <div className="scroll-line" />
      </div>
    </div>
  );
}

export default Hero;
