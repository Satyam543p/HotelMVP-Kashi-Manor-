import React, { useRef, useState, useCallback, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── Scramble Text Hook ───────────────────────────────────────────────── */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function useTextScramble(original) {
  const [display, setDisplay] = useState(original);
  const frameRef = useRef(null);

  const scramble = useCallback(() => {
    let iteration = 0;
    clearInterval(frameRef.current);
    frameRef.current = setInterval(() => {
      setDisplay(
        original
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return original[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      iteration += 1 / 2;
      if (iteration > original.length) {
        setDisplay(original);
        clearInterval(frameRef.current);
      }
    }, 35);
  }, [original]);

  const reset = useCallback(() => {
    clearInterval(frameRef.current);
    setDisplay(original);
  }, [original]);

  return { display, scramble, reset };
}

/* ─── Nav Link with scramble ───────────────────────────────────────────── */
function NavLink({ label, href }) {
  const { display, scramble, reset } = useTextScramble(label);

  return (
    <a
      href={href}
      onMouseEnter={scramble}
      onMouseLeave={reset}
      className="relative group transition-colors duration-300 hover:text-luxury-gold font-mono"
      style={{ fontFamily: '"Outfit", monospace', minWidth: `${label.length * 0.7}em` }}
    >
      {display}
      {/* Animated underline with glow */}
      <span className="absolute -bottom-1 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
        style={{ background: 'linear-gradient(90deg, #c5a059, #f0d080, #c5a059)' }}
      />
      <span className="absolute -bottom-1 left-0 h-[2px] w-0 blur-[3px] transition-all duration-500 group-hover:w-full"
        style={{ background: 'linear-gradient(90deg, transparent, #c5a059, transparent)' }}
      />
    </a>
  );
}

/* ─── Magnetic Button ──────────────────────────────────────────────────── */
function MagneticButton({ children, onClick, className }) {
  const btnRef = useRef(null);

  const handleMove = (e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.3, ease: 'power2.out' });
  };

  const handleLeave = () => {
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
  };

  return (
    <button
      ref={btnRef}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </button>
  );
}

/* ─── Main Navbar ──────────────────────────────────────────────────────── */
const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'OUR STORY', href: '#story' },
  { label: 'SUITES', href: '#suites' },
  { label: 'EXPERIENCES', href: '#experiences' },
];

function Navbar({ onBookClick }) {
  const navbarRef       = useRef(null);
  const progressRef     = useRef(null);
  const innerRef        = useRef(null);
  const [isScrolled, setIsScrolled]   = useState(false);
  const [isVisible, setIsVisible]     = useState(true);
  const lastScrollY     = useRef(0);
  const ticking         = useRef(false);

  /* ── Scroll-based show/hide logic ───────────────────────────────────── */
  useEffect(() => {
    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const heroHeight = window.innerHeight;

        // Scrolled past hero → add glass bg
        setIsScrolled(currentY > heroHeight * 0.15);

        // Show on scroll-up, hide on scroll-down (after hero)
        if (currentY > heroHeight * 0.5) {
          if (currentY < lastScrollY.current - 5) {
            setIsVisible(true);
          } else if (currentY > lastScrollY.current + 5) {
            setIsVisible(false);
          }
        } else {
          setIsVisible(true);
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── Scroll progress bar (GSAP) ─────────────────────────────────────── */
  useGSAP(() => {
    if (!progressRef.current) return;
    gsap.to(progressRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    });
  });

  /* ── Initial entrance ───────────────────────────────────────────────── */
  useGSAP(() => {
    gsap.fromTo(innerRef.current,
      { y: -70, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, delay: 0.4, ease: 'power3.out' }
    );
  });

  return (
    <header
      ref={navbarRef}
      className="fixed top-0 left-0 right-0 z-[100] transition-all duration-500"
      style={{
        transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
      }}
    >
      {/* ── Scroll progress bar ──────────────────────────────────────── */}
      <div className="absolute top-0 left-0 right-0 h-[2px] z-10 overflow-hidden">
        <div
          ref={progressRef}
          className="h-full origin-left"
          style={{
            transform: 'scaleX(0)',
            background: 'linear-gradient(90deg, #8c703d, #c5a059, #f0d080, #c5a059, #8c703d)',
          }}
        />
      </div>

      {/* ── Backdrop ─────────────────────────────────────────────────── */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background: isScrolled
            ? 'rgba(8, 8, 9, 0.82)'
            : 'linear-gradient(to bottom, rgba(8,8,9,0.6) 0%, transparent 100%)',
          backdropFilter: isScrolled ? 'blur(20px) saturate(1.5)' : 'blur(0px)',
          WebkitBackdropFilter: isScrolled ? 'blur(20px) saturate(1.5)' : 'blur(0px)',
          borderBottom: isScrolled ? '1px solid rgba(197,160,89,0.1)' : '1px solid transparent',
          boxShadow: isScrolled ? '0 10px 40px rgba(0,0,0,0.4)' : 'none',
        }}
      />

      {/* ── Content ──────────────────────────────────────────────────── */}
      <div
        ref={innerRef}
        className="relative z-10 mx-auto flex max-w-7xl items-center justify-between transition-all duration-500"
        style={{
          padding: isScrolled ? '14px 24px' : '28px 24px',
        }}
      >
        {/* Logo */}
        <a href="#home" className="flex flex-col leading-none group">
          <span className="font-serif text-xl sm:text-2xl font-light tracking-[0.2em] text-luxury-cream uppercase transition-all duration-300">
            Kashi<span className="text-shimmer font-normal"> Manor</span>
          </span>
          <span
            className="mt-0.5 text-2xs tracking-[0.3em] text-luxury-textMuted uppercase font-sans overflow-hidden transition-all duration-500 hidden sm:block"
            style={{
              maxHeight: isScrolled ? '0px' : '20px',
              opacity: isScrolled ? 0 : 1,
            }}
          >
            Heritage Boutique · Est. 1762
          </span>
        </a>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-9 text-[11px] font-medium tracking-[0.22em] text-luxury-text/70">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.label} label={item.label} href={item.href} />
          ))}
        </nav>

        {/* CTA — Magnetic */}
        <MagneticButton
          onClick={onBookClick}
          className="btn-ripple group relative overflow-hidden border border-luxury-gold/40 bg-luxury-gold/8 px-5 py-2.5 text-2xs font-semibold tracking-ultra text-luxury-gold uppercase transition-all duration-500 hover:bg-luxury-gold hover:text-black hover:border-luxury-gold hover:shadow-gold-sm"
        >
          <span className="relative z-10 flex items-center gap-2">
            Book Stay
            <svg className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </span>
        </MagneticButton>
      </div>
    </header>
  );
}

export default Navbar;
