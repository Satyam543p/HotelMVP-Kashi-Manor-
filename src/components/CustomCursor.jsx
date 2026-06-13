import React, { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const textRef = useRef(null);
  const [cursorText, setCursorText] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useGSAP(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return;

    // quickSetter is extremely fast for high-frequency events like mousemove
    const setDotX = gsap.quickSetter(dotRef.current, 'x', 'px');
    const setDotY = gsap.quickSetter(dotRef.current, 'y', 'px');
    
    // For the lagging ring, we use a quickSetter but interpolate with a lag
    const ringX = { val: 0 };
    const ringY = { val: 0 };
    
    const setRingX = gsap.quickSetter(ringRef.current, 'x', 'px');
    const setRingY = gsap.quickSetter(ringRef.current, 'y', 'px');

    const handleMouseMove = (e) => {
      if (!isVisible) setIsVisible(true);

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Move the dot instantly (or with very slight lag)
      setDotX(mouseX);
      setDotY(mouseY);

      // Interpolate the ring position with GSAP to create a elastic/fluid drag
      gsap.to(ringX, {
        val: mouseX,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
        onUpdate: () => setRingX(ringX.val)
      });
      gsap.to(ringY, {
        val: mouseY,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
        onUpdate: () => setRingY(ringY.val)
      });
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
    };
  }, [isVisible]);

  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      // 1. Check if hovering over any clickable/interactive element
      const interactiveEl = target.closest('button, a, select, input, [role="button"], .room-card, .btn-ripple');
      if (interactiveEl) {
        setIsHovering(true);
        gsap.to(ringRef.current, {
          scale: 2.2,
          backgroundColor: 'rgba(212, 168, 83, 0.08)',
          borderColor: 'rgba(212, 168, 83, 0.8)',
          boxShadow: '0 0 15px rgba(212, 168, 83, 0.2)',
          duration: 0.3,
          ease: 'power1.out',
        });
        gsap.to(dotRef.current, {
          scale: 0.5,
          opacity: 0.8,
          duration: 0.3,
        });
      }

      // 2. Check if the element specifies custom cursor text (e.g. data-cursor-text="VIEW")
      const textEl = target.closest('[data-cursor-text]');
      if (textEl) {
        const text = textEl.getAttribute('data-cursor-text');
        setCursorText(text);
        gsap.to(ringRef.current, {
          scale: 3.2,
          backgroundColor: 'rgba(212, 168, 83, 0.15)',
          borderColor: 'rgba(212, 168, 83, 0.9)',
          duration: 0.3,
        });
        gsap.fromTo(textRef.current,
          { opacity: 0, scale: 0.6 },
          { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(1.5)' }
        );
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (!target) return;

      const interactiveEl = target.closest('button, a, select, input, [role="button"], .room-card, .btn-ripple');
      if (interactiveEl) {
        setIsHovering(false);
        gsap.to(ringRef.current, {
          scale: 1,
          backgroundColor: 'transparent',
          borderColor: 'rgba(212, 168, 83, 0.4)',
          boxShadow: 'none',
          duration: 0.3,
          ease: 'power1.out',
        });
        gsap.to(dotRef.current, {
          scale: 1,
          opacity: 1,
          duration: 0.3,
        });
      }

      const textEl = target.closest('[data-cursor-text]');
      if (textEl) {
        setCursorText('');
        gsap.to(textRef.current, { opacity: 0, duration: 0.2 });
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  // Hide custom cursor on mobile touch devices
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkTouch = () => {
      setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();
  }, []);

  if (isMobile) return null;

  return (
    <div className={`pointer-events-none fixed inset-0 z-[10000] transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Outer elastic ring */}
      <div
        ref={ringRef}
        className="absolute -left-5 -top-5 flex h-10 w-10 items-center justify-center rounded-full border border-luxury-gold/45 bg-transparent will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        {/* Custom text label inside ring */}
        <span
          ref={textRef}
          className="font-sans text-[7px] font-bold tracking-[0.2em] text-black uppercase opacity-0 pointer-events-none select-none text-shimmer"
        >
          {cursorText}
        </span>
      </div>

      {/* Inner solid dot */}
      <div
        ref={dotRef}
        className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-luxury-gold shadow-[0_0_8px_rgba(212,168,83,0.6)] will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      />
    </div>
  );
}

export default CustomCursor;
