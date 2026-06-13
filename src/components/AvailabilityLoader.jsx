import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

function AvailabilityLoader({ message }) {
  const containerRef = useRef(null);
  const ringRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    // Infinite rotation for the gold ring
    gsap.to(ringRef.current, {
      rotation: 360,
      duration: 3,
      repeat: -1,
      ease: 'none',
    });

    // Infinite breathing/pulsing animation for the text and monogram
    gsap.fromTo(
      textRef.current,
      { opacity: 0.5, scale: 0.98 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      }
    );
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center p-8 text-center min-h-[300px]"
    >
      {/* Golden Spinner Circle */}
      <div className="relative flex items-center justify-center h-28 w-28 mb-8">
        {/* Outer Rotating Segmented Gold Ring */}
        <div
          ref={ringRef}
          className="absolute inset-0 rounded-full border-2 border-transparent border-t-luxury-gold border-r-luxury-gold/40 border-b-luxury-gold/10"
        />
        {/* Inner Pulsing Ring */}
        <div className="absolute inset-2 rounded-full border border-luxury-gold/20 animate-ping" />
        {/* Central Monogram */}
        <div className="font-serif text-2xl font-semibold tracking-widest text-luxury-gold">
          KM
        </div>
      </div>

      {/* Loading Status Text */}
      <div ref={textRef} className="space-y-2">
        <h3 className="font-serif text-xl font-light tracking-wide text-luxury-text">
          {message || 'Connecting to Kashi Manor...'}
        </h3>
        <p className="font-sans text-[10px] tracking-[0.25em] text-luxury-textMuted uppercase">
          Please wait while we secure your request
        </p>
      </div>
    </div>
  );
}

export default AvailabilityLoader;
