import React, { useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════════════════════════════════════════════
   1. LOTUS MANDALA — Multi-ring sacred geometry that rotates on scroll
   ═══════════════════════════════════════════════════════════════════════════ */
export function LotusMandala({ className = '', size = 500, scrollTriggerEl }) {
  const containerRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const ring3Ref = useRef(null);
  const coreRef  = useRef(null);

  useGSAP(() => {
    const trigger = scrollTriggerEl || document.documentElement;

    // Each ring rotates at different speeds on scroll
    gsap.to(ring1Ref.current, {
      rotation: 360,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top top', end: 'bottom bottom', scrub: 2 },
    });
    gsap.to(ring2Ref.current, {
      rotation: -200,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top top', end: 'bottom bottom', scrub: 3 },
    });
    gsap.to(ring3Ref.current, {
      rotation: 120,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top top', end: 'bottom bottom', scrub: 4 },
    });

    // Core breathes
    gsap.to(coreRef.current, {
      scale: 1.15,
      opacity: 0.9,
      duration: 3,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  });

  const cx = size / 2;
  const cy = size / 2;

  // Generate lotus petals
  const createPetals = (count, radius, petalW, petalH, opacity) => {
    const petals = [];
    for (let i = 0; i < count; i++) {
      const angle = (360 / count) * i;
      petals.push(
        <ellipse
          key={i}
          cx={cx}
          cy={cy - radius}
          rx={petalW}
          ry={petalH}
          fill="none"
          stroke={`rgba(212, 168, 83, ${opacity})`}
          strokeWidth="0.6"
          transform={`rotate(${angle} ${cx} ${cy})`}
        />
      );
    }
    return petals;
  };

  return (
    <div ref={containerRef} className={`pointer-events-none ${className}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
        <defs>
          <radialGradient id="mandala-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d4a853" stopOpacity="0.12" />
            <stop offset="70%" stopColor="#d4a853" stopOpacity="0.03" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f0d080" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#d4a853" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient glow */}
        <circle cx={cx} cy={cy} r={cx * 0.9} fill="url(#mandala-glow)" />

        {/* Ring 1 — Outer: 16 large petals */}
        <g ref={ring1Ref} style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {createPetals(16, 180, 18, 55, 0.2)}
          <circle cx={cx} cy={cy} r={195} stroke="rgba(212,168,83,0.08)" strokeWidth="0.5" strokeDasharray="3 6" fill="none" />
          {/* Cardinal dots */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const rad = (a * Math.PI) / 180;
            return <circle key={a} cx={cx + 195 * Math.cos(rad)} cy={cy + 195 * Math.sin(rad)} r="2" fill="rgba(212,168,83,0.25)" />;
          })}
        </g>

        {/* Ring 2 — Middle: 12 petals + star */}
        <g ref={ring2Ref} style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {createPetals(12, 120, 14, 40, 0.25)}
          <circle cx={cx} cy={cy} r={130} stroke="rgba(212,168,83,0.1)" strokeWidth="0.5" strokeDasharray="2 4" fill="none" />
          {/* 8-pointed star */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
            const rad = (a * Math.PI) / 180;
            return (
              <line key={a}
                x1={cx + 90 * Math.cos(rad)} y1={cy + 90 * Math.sin(rad)}
                x2={cx + 130 * Math.cos(rad)} y2={cy + 130 * Math.sin(rad)}
                stroke="rgba(212,168,83,0.12)" strokeWidth="0.5"
              />
            );
          })}
        </g>

        {/* Ring 3 — Inner: 8 petals */}
        <g ref={ring3Ref} style={{ transformOrigin: `${cx}px ${cy}px` }}>
          {createPetals(8, 60, 10, 30, 0.3)}
          <circle cx={cx} cy={cy} r={70} stroke="rgba(212,168,83,0.12)" strokeWidth="0.5" fill="none" />
        </g>

        {/* Core — Bindu */}
        <g ref={coreRef} style={{ transformOrigin: `${cx}px ${cy}px` }}>
          <circle cx={cx} cy={cy} r={20} fill="url(#core-glow)" />
          <circle cx={cx} cy={cy} r={5} fill="rgba(212,168,83,0.4)" />
          <circle cx={cx} cy={cy} r={2} fill="rgba(240,208,128,0.7)" />
        </g>
      </svg>
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════════════════
   2. TEMPLE SKYLINE — Varanasi ghats silhouette for parallax layers
   ═══════════════════════════════════════════════════════════════════════════ */
export function TempleSkyline({ className = '', color = 'rgba(212,168,83,0.06)', flip = false }) {
  return (
    <div className={`pointer-events-none ${className}`} style={{ transform: flip ? 'scaleX(-1)' : 'none' }}>
      <svg viewBox="0 0 1440 200" fill="none" preserveAspectRatio="none" className="w-full h-full">
        <path
          d={`M0,200 L0,160 L40,160 L45,120 L50,160 L80,155 L90,90 L95,70 L100,90 L110,155 
               L160,150 L170,110 L175,60 L178,40 L181,60 L190,110 L200,145 
               L250,140 L260,100 L265,80 L270,55 L275,35 L280,55 L285,80 L290,100 L300,140 
               L340,135 L350,105 L355,85 L358,60 L360,45 L362,60 L365,85 L370,105 L380,135 
               L430,130 L435,120 L440,130 L470,128 L480,85 L483,55 L486,30 L489,55 L492,85 L500,128 
               L540,125 L560,120 L580,125 L600,118 L610,80 L614,50 L616,25 L618,50 L622,80 L630,118 
               L680,115 L700,112 L720,108 L725,70 L728,45 L730,20 L732,45 L735,70 L740,108 
               L790,110 L820,105 L830,75 L835,50 L838,30 L841,50 L845,75 L850,105 
               L900,100 L920,95 L940,100 L960,92 L970,65 L975,40 L978,18 L981,40 L985,65 L990,92 
               L1040,95 L1060,90 L1080,95 L1100,88 L1110,60 L1115,35 L1118,15 L1121,35 L1125,60 L1130,88 
               L1180,90 L1200,85 L1210,70 L1215,50 L1218,30 L1221,50 L1225,70 L1230,85 
               L1280,82 L1310,78 L1320,55 L1325,35 L1328,22 L1331,35 L1335,55 L1340,78 
               L1380,80 L1400,75 L1420,80 L1440,78 L1440,200 Z`}
          fill={color}
        />
      </svg>
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════════════════
   3. SACRED YANTRA — Sri Yantra-inspired geometric pattern
   ═══════════════════════════════════════════════════════════════════════════ */
export function SacredYantra({ className = '', size = 300, opacity = 0.08 }) {
  const ref = useRef(null);

  useGSAP(() => {
    gsap.fromTo(ref.current,
      { rotation: 0 },
      { rotation: 60, ease: 'none', scrollTrigger: {
        trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 3,
      }}
    );
  });

  const cx = size / 2;
  const cy = size / 2;
  const o = opacity;

  // Nested triangles
  const triangles = [
    { r: 120, up: true },
    { r: 100, up: false },
    { r: 80, up: true },
    { r: 60, up: false },
    { r: 40, up: true },
  ];

  return (
    <div ref={ref} className={`pointer-events-none ${className}`} style={{ transformOrigin: 'center center' }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none">
        {/* Outer circle */}
        <circle cx={cx} cy={cy} r={140} stroke={`rgba(212,168,83,${o})`} strokeWidth="0.5" />
        <circle cx={cx} cy={cy} r={135} stroke={`rgba(212,168,83,${o * 0.6})`} strokeWidth="0.3" strokeDasharray="2 3" />

        {/* Interlocking triangles */}
        {triangles.map(({ r, up }, i) => {
          const points = up
            ? `${cx},${cy - r} ${cx - r * 0.866},${cy + r * 0.5} ${cx + r * 0.866},${cy + r * 0.5}`
            : `${cx},${cy + r} ${cx - r * 0.866},${cy - r * 0.5} ${cx + r * 0.866},${cy - r * 0.5}`;
          return (
            <polygon
              key={i}
              points={points}
              stroke={`rgba(212,168,83,${o + i * 0.01})`}
              strokeWidth="0.5"
              fill="none"
            />
          );
        })}

        {/* Inner lotus ring (8 arcs) */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (360 / 8) * i;
          const rad = (angle * Math.PI) / 180;
          return (
            <ellipse
              key={i}
              cx={cx}
              cy={cy - 25}
              rx={8}
              ry={20}
              stroke={`rgba(212,168,83,${o * 1.5})`}
              strokeWidth="0.5"
              fill="none"
              transform={`rotate(${angle} ${cx} ${cy})`}
            />
          );
        })}

        {/* Bindu */}
        <circle cx={cx} cy={cy} r={3} fill={`rgba(212,168,83,${o * 2})`} />
      </svg>
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════════════════
   4. GANGA WAVE DIVIDER — Animated SVG wave separator
   ═══════════════════════════════════════════════════════════════════════════ */
export function WaveDivider({ className = '', inverted = false, color1 = '#060710', color2 = '#090a14' }) {
  const wave1Ref = useRef(null);
  const wave2Ref = useRef(null);
  const wave3Ref = useRef(null);

  useGSAP(() => {
    gsap.to(wave1Ref.current, { x: -100, duration: 8, ease: 'none', repeat: -1 });
    gsap.to(wave2Ref.current, { x: 80, duration: 12, ease: 'none', repeat: -1 });
    gsap.to(wave3Ref.current, { x: -60, duration: 10, ease: 'none', repeat: -1 });
  });

  return (
    <div className={`relative w-full overflow-hidden ${className}`}
      style={{ height: 120, transform: inverted ? 'rotate(180deg)' : 'none' }}
    >
      <svg viewBox="0 0 1540 120" preserveAspectRatio="none" className="absolute inset-0 w-[110%] h-full -left-[5%]">
        <defs>
          <linearGradient id={`wave-grad-${inverted ? 'inv' : 'norm'}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="100%" stopColor={color2} />
          </linearGradient>
        </defs>

        {/* Wave 3 — back */}
        <path ref={wave3Ref}
          d="M0,80 Q180,40 360,80 T720,80 T1080,80 T1440,80 T1800,80 L1800,120 L0,120 Z"
          fill={`rgba(212,168,83,0.03)`}
        />
        {/* Wave 2 — mid */}
        <path ref={wave2Ref}
          d="M0,90 Q200,55 400,90 T800,90 T1200,90 T1600,90 L1600,120 L0,120 Z"
          fill={`rgba(212,168,83,0.05)`}
        />
        {/* Wave 1 — front */}
        <path ref={wave1Ref}
          d="M0,95 Q160,70 320,95 T640,95 T960,95 T1280,95 T1600,95 L1600,120 L0,120 Z"
          fill={color2}
        />
      </svg>

      {/* Gold shimmer line at the crest */}
      <div className="absolute top-[65%] left-0 right-0 h-[1px]"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(212,168,83,0.15), transparent)' }}
      />
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════════════════
   5. DIYA LAMP — Animated oil lamp with flickering flame
   ═══════════════════════════════════════════════════════════════════════════ */
export function DiyaLamp({ className = '', size = 80 }) {
  const flameRef = useRef(null);
  const glowRef  = useRef(null);

  useGSAP(() => {
    // Flame flicker
    gsap.to(flameRef.current, {
      scaleX: 0.85,
      scaleY: 1.15,
      skewX: 3,
      duration: 0.4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      transformOrigin: 'center bottom',
    });

    // Glow pulse
    gsap.to(glowRef.current, {
      opacity: 0.6,
      scale: 1.2,
      duration: 1.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  });

  return (
    <div className={`inline-block ${className}`}>
      <svg width={size} height={size * 1.3} viewBox="0 0 80 104" fill="none">
        <defs>
          <radialGradient id="flame-glow" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#f0d080" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#d4a853" stopOpacity="0.15" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="flame-fill" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#d4a853" />
            <stop offset="40%" stopColor="#f0d080" />
            <stop offset="80%" stopColor="#ffe0a0" />
            <stop offset="100%" stopColor="#fff8e0" />
          </linearGradient>
          <linearGradient id="diya-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8c703d" />
            <stop offset="100%" stopColor="#5a4020" />
          </linearGradient>
        </defs>

        {/* Glow */}
        <circle ref={glowRef} cx="40" cy="35" r="30" fill="url(#flame-glow)" opacity="0.4"
          style={{ transformOrigin: '40px 35px' }}
        />

        {/* Flame */}
        <g ref={flameRef} style={{ transformOrigin: '40px 55px' }}>
          <path d="M40,15 Q45,30 44,42 Q42,50 40,55 Q38,50 36,42 Q35,30 40,15Z"
            fill="url(#flame-fill)" opacity="0.9"
          />
          {/* Inner bright core */}
          <path d="M40,28 Q42,38 41,46 Q40,50 40,50 Q40,50 39,46 Q38,38 40,28Z"
            fill="#fff8e0" opacity="0.6"
          />
        </g>

        {/* Wick */}
        <line x1="40" y1="52" x2="40" y2="60" stroke="#5a4020" strokeWidth="1" />

        {/* Diya body */}
        <path d="M25,65 Q20,60 22,58 L58,58 Q60,60 55,65 Q50,78 40,82 Q30,78 25,65Z"
          fill="url(#diya-body)" stroke="rgba(212,168,83,0.3)" strokeWidth="0.5"
        />
        {/* Oil surface */}
        <ellipse cx="40" cy="59" rx="18" ry="3" fill="rgba(212,168,83,0.15)" />
      </svg>
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════════════════
   6. BANARASI BORDER PATTERN — Ornamental repeating border
   ═══════════════════════════════════════════════════════════════════════════ */
export function BaranasiBorder({ className = '', color = 'rgba(212,168,83,0.12)' }) {
  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      <svg viewBox="0 0 240 24" preserveAspectRatio="none" className="w-full h-full" fill="none">
        <pattern id="banarasi-unit" x="0" y="0" width="60" height="24" patternUnits="userSpaceOnUse">
          {/* Paisley-inspired motif */}
          <path d="M30,4 Q40,4 42,12 Q40,20 30,20 Q20,20 18,12 Q20,4 30,4Z"
            stroke={color} strokeWidth="0.6" fill="none" />
          <circle cx="30" cy="12" r="3" stroke={color} strokeWidth="0.4" fill="none" />
          <circle cx="30" cy="12" r="1" fill={color} />
          {/* Connecting arcs */}
          <path d="M0,12 Q15,2 30,12" stroke={color} strokeWidth="0.3" fill="none" />
          <path d="M30,12 Q45,22 60,12" stroke={color} strokeWidth="0.3" fill="none" />
          {/* Dots */}
          <circle cx="10" cy="12" r="0.8" fill={color} />
          <circle cx="50" cy="12" r="0.8" fill={color} />
        </pattern>
        <rect width="240" height="24" fill="url(#banarasi-unit)" />
      </svg>
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════════════════
   7. FLOATING LOTUS PETALS — Petals drifting across screen
   ═══════════════════════════════════════════════════════════════════════════ */
export function FloatingPetals({ count = 6, className = '' }) {
  const containerRef = useRef(null);

  useGSAP(() => {
    const petals = containerRef.current?.querySelectorAll('.floating-petal');
    if (!petals) return;

    petals.forEach((petal, i) => {
      const startX = Math.random() * 100;
      const duration = 15 + Math.random() * 20;
      const delay = i * 2;

      gsap.set(petal, {
        x: `${startX}vw`,
        y: '-5vh',
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 0.5,
        opacity: 0,
      });

      gsap.to(petal, {
        y: '110vh',
        x: `+=${-30 + Math.random() * 60}vw`,
        rotation: '+=360',
        opacity: 0.15 + Math.random() * 0.15,
        duration,
        delay,
        ease: 'none',
        repeat: -1,
      });
    });
  });

  return (
    <div ref={containerRef} className={`fixed inset-0 pointer-events-none z-[5] overflow-hidden ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="floating-petal absolute" width="20" height="28" viewBox="0 0 20 28" fill="none">
          <path
            d="M10,0 Q18,7 16,18 Q14,26 10,28 Q6,26 4,18 Q2,7 10,0Z"
            fill="rgba(212,168,83,0.12)"
            stroke="rgba(212,168,83,0.15)"
            strokeWidth="0.3"
          />
        </svg>
      ))}
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════════════════
   8. HAVELI ARCH — Ornamental Mughal-style arch frame
   ═══════════════════════════════════════════════════════════════════════════ */
export function HaveliArch({ className = '', width = 400, height = 500 }) {
  const pathRef = useRef(null);

  useGSAP(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 3,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: path,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  return (
    <div className={`pointer-events-none ${className}`}>
      <svg width={width} height={height} viewBox="0 0 400 500" fill="none">
        <path
          ref={pathRef}
          d="M50,500 L50,200 Q50,50 200,30 Q350,50 350,200 L350,500"
          stroke="rgba(212,168,83,0.15)"
          strokeWidth="1"
          fill="none"
        />
        {/* Inner arch */}
        <path
          d="M80,500 L80,220 Q80,80 200,60 Q320,80 320,220 L320,500"
          stroke="rgba(212,168,83,0.08)"
          strokeWidth="0.5"
          fill="none"
        />
        {/* Keystone ornament */}
        <circle cx="200" cy="38" r="6" stroke="rgba(212,168,83,0.2)" strokeWidth="0.5" fill="none" />
        <circle cx="200" cy="38" r="2" fill="rgba(212,168,83,0.15)" />
        {/* Column bases */}
        <rect x="40" y="480" width="20" height="20" rx="1" fill="rgba(212,168,83,0.06)" stroke="rgba(212,168,83,0.1)" strokeWidth="0.5" />
        <rect x="340" y="480" width="20" height="20" rx="1" fill="rgba(212,168,83,0.06)" stroke="rgba(212,168,83,0.1)" strokeWidth="0.5" />
      </svg>
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════════════════
   9. SACRED GEOMETRY GRID — Background dot pattern with geometry
   ═══════════════════════════════════════════════════════════════════════════ */
export function SacredGrid({ className = '' }) {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      <svg width="100%" height="100%" className="opacity-[0.04]">
        <defs>
          <pattern id="sacred-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
            {/* Center circle */}
            <circle cx="40" cy="40" r="1.5" fill="#d4a853" />
            {/* Flower of life arcs */}
            <circle cx="40" cy="40" r="20" stroke="#d4a853" strokeWidth="0.3" fill="none" />
            <circle cx="60" cy="40" r="20" stroke="#d4a853" strokeWidth="0.15" fill="none" />
            <circle cx="20" cy="40" r="20" stroke="#d4a853" strokeWidth="0.15" fill="none" />
            <circle cx="40" cy="20" r="20" stroke="#d4a853" strokeWidth="0.15" fill="none" />
            <circle cx="40" cy="60" r="20" stroke="#d4a853" strokeWidth="0.15" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sacred-grid)" />
      </svg>
    </div>
  );
}


/* ═══════════════════════════════════════════════════════════════════════════
   10. ANIMATED GOLD LINE — SVG line that draws on scroll
   ═══════════════════════════════════════════════════════════════════════════ */
export function AnimatedGoldLine({ className = '', vertical = false, length = 200 }) {
  const lineRef = useRef(null);

  useGSAP(() => {
    const el = lineRef.current;
    if (!el) return;
    const len = el.getTotalLength();
    gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(el, {
      strokeDashoffset: 0,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  return (
    <div className={`pointer-events-none ${className}`}>
      <svg width={vertical ? 2 : length} height={vertical ? length : 2} fill="none">
        <defs>
          <linearGradient id={`gold-line-${vertical ? 'v' : 'h'}`}
            x1="0" y1="0" x2={vertical ? '0' : '1'} y2={vertical ? '1' : '0'}>
            <stop offset="0%" stopColor="transparent" />
            <stop offset="30%" stopColor="#d4a853" />
            <stop offset="70%" stopColor="#f0d080" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <line
          ref={lineRef}
          x1="0" y1={vertical ? '0' : '1'}
          x2={vertical ? '1' : String(length)} y2={vertical ? String(length) : '1'}
          stroke={`url(#gold-line-${vertical ? 'v' : 'h'})`}
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
