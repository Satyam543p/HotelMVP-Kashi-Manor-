import React, { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SacredYantra } from './SvgElements';

function Preloader({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const leftPanelRef = useRef(null);
  const rightPanelRef = useRef(null);
  const percentRef = useRef(null);
  const yantraWrapperRef = useRef(null);

  useGSAP(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Simulated loading progress
    const counterObj = { value: 0 };
    const progressDuration = isReduced ? 1 : 2.5;

    const progressTl = gsap.timeline({
      onComplete: () => {
        // When progress hits 100%, trigger curtain split exit animation
        const exitTl = gsap.timeline({
          onComplete: () => {
            if (onComplete) onComplete();
          }
        });

        if (isReduced) {
          exitTl.to(containerRef.current, { opacity: 0, duration: 0.4 });
        } else {
          exitTl.to([percentRef.current, textRef.current, yantraWrapperRef.current], {
            opacity: 0,
            y: -30,
            filter: 'blur(10px)',
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.in',
          })
          .to(leftPanelRef.current, {
            xPercent: -100,
            duration: 0.9,
            ease: 'power3.inOut',
          }, '-=0.2')
          .to(rightPanelRef.current, {
            xPercent: 100,
            duration: 0.9,
            ease: 'power3.inOut',
          }, '<')
          .set(containerRef.current, { display: 'none' });
        }
      }
    });

    progressTl.to(counterObj, {
      value: 100,
      duration: progressDuration,
      ease: 'power1.inOut',
      onUpdate: () => {
        setPercent(Math.floor(counterObj.value));
      }
    });

    if (!isReduced) {
      // Animate Yantra drawing & rotating
      gsap.fromTo(yantraWrapperRef.current, 
        { scale: 0.8, opacity: 0, rotate: -30 },
        { scale: 1, opacity: 1, rotate: 0, duration: 1.5, ease: 'power2.out' }
      );

      // Letter slide-up stagger for title
      const chars = textRef.current.querySelectorAll('.preloader-char');
      gsap.fromTo(chars,
        { y: '120%', rotateX: 30, opacity: 0 },
        { y: '0%', rotateX: 0, opacity: 1, duration: 1.2, stagger: 0.05, ease: 'power4.out', delay: 0.2 }
      );

      // Subtle glow pulse
      gsap.to(containerRef.current, {
        background: 'radial-gradient(circle, rgba(12,10,8,0.95) 0%, rgba(6,7,16,1) 100%)',
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
    }
  }, { scope: containerRef });

  const titleText = "KASHI MANOR";

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#060710]"
    >
      {/* Split background curtains */}
      <div 
        ref={leftPanelRef} 
        className="absolute left-0 top-0 w-1/2 h-full bg-[#080809] border-r border-luxury-gold/5" 
      />
      <div 
        ref={rightPanelRef} 
        className="absolute right-0 top-0 w-1/2 h-full bg-[#080809] border-l border-luxury-gold/5" 
      />

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
        
        {/* Animated Sacred Yantra */}
        <div ref={yantraWrapperRef} className="mb-8 relative flex items-center justify-center">
          <SacredYantra size={260} opacity={0.15} />
          {/* Inner pulsating glow */}
          <div className="absolute w-24 h-24 rounded-full bg-luxury-gold/5 blur-xl animate-pulse" />
        </div>

        {/* Text Title */}
        <div className="overflow-hidden mb-4 h-12 flex items-center justify-center" style={{ perspective: '1000px' }}>
          <h2 
            ref={textRef}
            className="font-serif text-3xl md:text-4.5xl tracking-[0.25em] text-luxury-cream flex"
          >
            {titleText.split('').map((char, index) => (
              <span 
                key={index} 
                className="preloader-char inline-block will-change-transform"
                style={{ marginRight: char === ' ' ? '12px' : '2px' }}
              >
                {char}
              </span>
            ))}
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-[10px] tracking-[0.35em] uppercase text-luxury-gold/50 mb-10 font-sans font-light">
          Heritage Haveli · Varanasi
        </p>

        {/* Percentage Counter */}
        <div ref={percentRef} className="font-serif text-xl md:text-2xl text-shimmer font-light tracking-widest">
          {percent}%
        </div>
        
        {/* Subtle loading line */}
        <div className="mt-4 w-40 h-[1px] bg-luxury-border/10 relative overflow-hidden">
          <div 
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-luxury-gold/40 to-luxury-gold" 
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default Preloader;
