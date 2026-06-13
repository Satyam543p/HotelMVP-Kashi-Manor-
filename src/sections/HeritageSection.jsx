import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heritageContent from '../data/heritageContent.json';
import { SacredYantra, BaranasiBorder, AnimatedGoldLine } from '../components/SvgElements';

gsap.registerPlugin(ScrollTrigger);

/* ── Decorative Corner Ornament (inline SVG) ──────────────────────────── */
function CornerOrnament({ position = 'top-left', size = 36 }) {
  const posClasses = {
    'top-left': 'top-3 left-3',
    'top-right': 'top-3 right-3',
    'bottom-left': 'bottom-3 left-3',
    'bottom-right': 'bottom-3 right-3',
  };
  const rotations = {
    'top-left': 0,
    'top-right': 90,
    'bottom-right': 180,
    'bottom-left': 270,
  };

  return (
    <div className={`absolute ${posClasses[position]} pointer-events-none z-10`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        style={{ transform: `rotate(${rotations[position]}deg)` }}
      >
        {/* Triangular filigree corner */}
        <path
          d="M0,0 L18,0 Q10,4 6,10 Q2,16 0,28 Z"
          fill="rgba(212,168,83,0.06)"
          stroke="rgba(212,168,83,0.18)"
          strokeWidth="0.5"
        />
        <path
          d="M0,0 L12,0 Q6,3 4,8 Q2,12 0,20 Z"
          fill="none"
          stroke="rgba(212,168,83,0.12)"
          strokeWidth="0.3"
        />
        {/* Tiny diamond accent */}
        <path
          d="M5,5 L7,3 L9,5 L7,7 Z"
          fill="rgba(212,168,83,0.2)"
        />
      </svg>
    </div>
  );
}

/* ── Marquee Strip ─────────────────────────────────────────────────────── */
const MARQUEE_ITEMS = [
  'Heritage · Harmony',
  '✦',
  'Sacred Ganga Views',
  '✦',
  'Restored 18th-Century Haveli',
  '✦',
  'Authentic Banarasi Culture',
  '✦',
  'Bespoke Luxury Experiences',
  '✦',
];

function MarqueeStrip() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]; // doubled for seamless loop
  return (
    <div className="relative w-full overflow-hidden border-y border-luxury-border/20 bg-luxury-surfaceMuted/30 py-3">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="mx-6 text-2xs tracking-[0.28em] uppercase text-luxury-textMuted font-sans inline-block">
            {item}
          </span>
        ))}
        {items.map((item, i) => (
          <span key={`b-${i}`} className="mx-6 text-2xs tracking-[0.28em] uppercase text-luxury-textMuted font-sans inline-block">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Story Card ─────────────────────────────────────────────────────────── */
function StoryCard({ item, index, isImageLeft }) {
  const rowRef    = useRef(null);
  const imgRef    = useRef(null);
  const contentRef= useRef(null);
  const lineRef   = useRef(null);

  useGSAP(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Image parallax
    if (!isReduced && imgRef.current) {
      gsap.fromTo(imgRef.current,
        { yPercent: -12, scale: 1.14 },
        {
          yPercent: 12,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: rowRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.4,
          },
        }
      );
    }

    // Content reveal
    if (contentRef.current) {
      const children = contentRef.current.children;
      gsap.fromTo(children,
        { opacity: 0, y: 45, filter: 'blur(4px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: isReduced ? 0 : 1,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rowRef.current,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Line expansion
    if (lineRef.current) {
      gsap.fromTo(lineRef.current,
        { scaleX: 0, transformOrigin: 'left' },
        {
          scaleX: 1,
          duration: isReduced ? 0 : 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rowRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, { scope: rowRef });

  return (
    <div
      ref={rowRef}
      className={`story-row relative flex flex-col md:flex-row items-stretch gap-0 md:gap-0 ${
        isImageLeft ? '' : 'md:flex-row-reverse'
      }`}
    >
      {/* Number */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:top-1/2 md:-translate-y-1/2
        md:right-[calc(50%-1px)] flex items-center justify-center z-20 pointer-events-none">
        <span className="font-serif text-[7rem] leading-none font-bold text-luxury-gold/5 select-none hidden md:block">
          0{index + 1}
        </span>
      </div>

      {/* ── Image Side ─────────────────────────────────────────────── */}
      <div className="relative w-full md:w-[55%] aspect-[4/3] md:aspect-auto md:min-h-[560px] overflow-hidden">
        <img
          ref={imgRef}
          src={item.imageUrl}
          alt={item.heading}
          className="parallax-img absolute inset-0 w-full h-[130%] object-cover object-center will-change-transform"
          style={{ top: '-15%' }}
        />
        {/* Gradient overlay on image */}
        <div className={`absolute inset-0 bg-gradient-to-${isImageLeft ? 'r' : 'l'} from-luxury-bg/70 via-transparent to-transparent`} />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg/60 via-transparent to-transparent" />

        {/* Image decorative corner lines */}
        <div className="absolute top-4 left-4 w-10 h-10 border-t border-l border-luxury-gold/30 pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-10 h-10 border-b border-r border-luxury-gold/30 pointer-events-none" />

        {/* SVG decorative corner ornaments */}
        <CornerOrnament position="top-right" size={32} />
        <CornerOrnament position="bottom-left" size={32} />
      </div>

      {/* ── Content Side ──────────────────────────────────────────── */}
      <div className={`relative w-full md:w-[45%] flex flex-col justify-center p-10 md:p-16 bg-luxury-surface border-luxury-border/15 ${
        isImageLeft ? 'md:border-l' : 'md:border-r'
      } border-b md:border-b-0`}>
        {/* Vertical gold bar */}
        <div className={`absolute top-0 ${isImageLeft ? 'left-0' : 'right-0'} w-px h-full bg-gradient-to-b from-transparent via-luxury-gold/25 to-transparent hidden md:block`} />

        <div ref={contentRef}>
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-5">
            <span className="font-serif italic text-luxury-gold text-base">0{index + 1}</span>
            <div ref={lineRef} className="h-px flex-1 max-w-[60px] bg-luxury-gold/40" />
            <span className="text-2xs tracking-ultra uppercase text-luxury-gold font-semibold font-sans">
              {item.era || 'The Legacy'}
            </span>
          </div>

          {/* Heading */}
          <h3 className="font-serif text-3xl md:text-[2.6rem] font-light text-luxury-cream tracking-tight leading-tight mb-6">
            {item.heading}
          </h3>

          {/* Body */}
          <p className="font-sans text-sm font-light text-luxury-textMuted leading-[1.9] tracking-wide mb-8 max-w-md">
            {item.body}
          </p>

          {/* CTA */}
          <a
            href="#suites"
            className="inline-flex items-center gap-3 text-2xs font-semibold tracking-ultra text-luxury-gold uppercase group transition-all duration-300 hover:gap-5"
          >
            <span>Discover the Experience</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

/* ── Main Section ──────────────────────────────────────────────────────── */
function HeritageSection() {
  const containerRef = useRef(null);
  const headerRef    = useRef(null);

  useGSAP(() => {
    gsap.fromTo(headerRef.current?.children,
      { opacity: 0, y: 36 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative w-full bg-luxury-bg overflow-hidden"
    >
      {/* Top marquee strip */}
      <MarqueeStrip />

      {/* Section header */}
      <div ref={headerRef} className="text-center pt-24 pb-16 px-6 relative">
        {/* Background radial glow */}
        <div
          className="radial-glow w-80 h-80 top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ background: 'radial-gradient(ellipse, rgba(212,168,83,0.06) 0%, transparent 70%)' }}
        />

        {/* SacredYantra — large, centered, low-opacity background */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          <SacredYantra className="opacity-40" size={400} opacity={0.05} />
        </div>

        <span className="relative z-10 text-2xs tracking-ultra uppercase text-luxury-gold font-semibold font-sans">
          The Legend of Kashi
        </span>
        <h2 className="relative z-10 mt-4 font-serif text-5xl md:text-6xl font-light text-luxury-cream tracking-tight">
          Haveli <span className="italic text-shimmer">Stories</span>
        </h2>
        <div className="relative z-10 mt-5 mx-auto gold-divider w-28" />
        <p className="relative z-10 mt-5 max-w-lg mx-auto font-sans text-sm font-light text-luxury-textMuted leading-relaxed tracking-wide">
          A living monument to Varanasi's golden era — every room holds a century of whispered secrets.
        </p>
      </div>

      {/* BaranasiBorder — above story cards */}
      <BaranasiBorder className="w-full h-6" color="rgba(212,168,83,0.14)" />

      {/* Story Cards stacked */}
      <div className="flex flex-col border-t border-luxury-border/20">
        {heritageContent.map((item, index) => (
          <React.Fragment key={item.id}>
            <StoryCard
              item={item}
              index={index}
              isImageLeft={item.layoutVariant === 'image-left'}
            />
            {/* AnimatedGoldLine separator between rows (not after last) */}
            {index < heritageContent.length - 1 && (
              <div className="flex items-center justify-center py-6">
                <AnimatedGoldLine className="w-full max-w-2xl mx-auto" length={500} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* BaranasiBorder — below story cards */}
      <BaranasiBorder className="w-full h-6" color="rgba(212,168,83,0.14)" />

      {/* Bottom marquee strip (reverse) */}
      <div className="relative w-full overflow-hidden border-t border-luxury-border/20 bg-luxury-surfaceMuted/20 py-3">
        <div className="flex animate-marquee-slow whitespace-nowrap" style={{ animationDirection: 'reverse' }}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="mx-8 text-2xs tracking-[0.3em] uppercase text-luxury-borderLight font-sans inline-block">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeritageSection;
