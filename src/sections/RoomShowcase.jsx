import React, { useRef, useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { openRoomDetails } from '../features/rooms/roomsSlice';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Eye, ArrowRight } from 'lucide-react';
import { SacredGrid, HaveliArch } from '../components/SvgElements';

gsap.registerPlugin(ScrollTrigger);

/* ── Floating Corner Ornament (inline SVG) ────────────────────────────── */
function FloatingOrnament({ position = 'top-left' }) {
  const ref = useRef(null);

  useGSAP(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      y: position.includes('top') ? 12 : -12,
      rotation: position.includes('left') ? 4 : -4,
      duration: 5 + Math.random() * 3,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  });

  const posClasses = {
    'top-left': 'top-8 left-8',
    'top-right': 'top-8 right-8',
    'bottom-left': 'bottom-8 left-8',
    'bottom-right': 'bottom-8 right-8',
  };
  const rot = {
    'top-left': 0,
    'top-right': 90,
    'bottom-right': 180,
    'bottom-left': 270,
  };

  return (
    <div
      ref={ref}
      className={`absolute ${posClasses[position]} pointer-events-none z-[1] hidden lg:block`}
    >
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        fill="none"
        style={{ transform: `rotate(${rot[position]}deg)` }}
      >
        {/* Ornate filigree corner */}
        <path
          d="M0,0 L28,0 Q16,6 10,16 Q4,28 0,48 Z"
          fill="rgba(212,168,83,0.04)"
          stroke="rgba(212,168,83,0.12)"
          strokeWidth="0.5"
        />
        <path
          d="M0,0 L20,0 Q10,5 7,12 Q3,22 0,36 Z"
          fill="none"
          stroke="rgba(212,168,83,0.08)"
          strokeWidth="0.3"
        />
        {/* Diamond accent */}
        <path d="M8,8 L11,5 L14,8 L11,11 Z" fill="rgba(212,168,83,0.15)" />
        {/* Dot trail */}
        <circle cx="4" cy="18" r="1" fill="rgba(212,168,83,0.1)" />
        <circle cx="18" cy="4" r="1" fill="rgba(212,168,83,0.1)" />
        {/* Curving tendril */}
        <path
          d="M14,0 Q18,8 14,14 Q8,18 0,14"
          stroke="rgba(212,168,83,0.06)"
          strokeWidth="0.4"
          fill="none"
        />
      </svg>
    </div>
  );
}

/* ── Room Card with 3D Tilt ────────────────────────────────────────────── */
function RoomCard({ room, onViewDetails, index }) {
  const { name, tagline, pricePerNight, images, maxGuests, description } = room;
  const cardRef    = useRef(null);
  const imageRef   = useRef(null);
  const overlayRef = useRef(null);
  const tiltRef    = useRef(null);
  const [hovered, setHovered] = useState(false);

  useGSAP(() => {
    // Card entrance
    gsap.fromTo(cardRef.current,
      { opacity: 0, y: 80, filter: 'blur(6px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1.1,
        delay: index * 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: cardRef });

  /* 3D Tilt — calculate rotateX/Y from cursor position relative to card center */
  const handleMouseMove = useCallback((e) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    // Normalise to -1…1 range then scale to max 8deg tilt
    const rotateY = (mouseX / (rect.width / 2)) * 8;
    const rotateX = -(mouseY / (rect.height / 2)) * 8;

    gsap.to(el, {
      rotateX,
      rotateY,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  }, []);

  const handleMouseEnter = useCallback((e) => {
    setHovered(true);
    gsap.to(imageRef.current, { scale: 1.08, duration: 0.7, ease: 'power2.out' });
    gsap.to(overlayRef.current, { opacity: 1, duration: 0.4 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    gsap.to(imageRef.current, { scale: 1, duration: 0.7, ease: 'power2.out' });
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.4 });
    // Reset tilt with elastic ease
    gsap.to(tiltRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 1.2,
      ease: 'elastic.out(1, 0.4)',
      overwrite: 'auto',
    });
  }, []);

  return (
    <div
      ref={cardRef}
      className="room-card-wrapper"
      style={{ perspective: '1000px' }}
      data-cursor-text="EXPLORE"
    >
      <div
        ref={tiltRef}
        className="room-card group relative flex flex-col bg-luxury-surface border border-luxury-border/20 overflow-hidden transition-[border-color,box-shadow] duration-500 hover:border-luxury-gold/35 hover:shadow-card will-change-transform"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ borderRadius: '2px', transformStyle: 'preserve-3d' }}
      >
        {/* ── Image Block ────────────────────────────────────────────── */}
        <div className="relative aspect-[16/10] overflow-hidden" style={{ transformStyle: 'preserve-3d' }}>
          <img
            ref={imageRef}
            src={images[0]}
            alt={name}
            className="h-full w-full object-cover will-change-transform"
            style={{ transform: 'translateZ(-15px) scale(1.06)' }}
          />

          {/* Gradient base overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-surface/90 via-luxury-surface/20 to-transparent" style={{ transform: 'translateZ(-5px)' }} />

          {/* Hover overlay */}
          <div
            ref={overlayRef}
            className="absolute inset-0 flex flex-col items-center justify-center opacity-0"
            style={{ background: 'rgba(8,8,9,0.65)', backdropFilter: 'blur(2px)', transform: 'translateZ(10px)' }}
          >
            <button
              onClick={() => onViewDetails(room.id)}
              className="group/btn flex items-center gap-2.5 border border-luxury-gold/60 bg-luxury-gold/10 px-7 py-3.5 text-2xs font-bold tracking-ultra text-luxury-gold uppercase transition-all duration-300 hover:bg-luxury-gold hover:text-black hover:border-luxury-gold"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>View Suite Details</span>
            </button>
          </div>

          {/* Price pill */}
          <div className="absolute bottom-4 right-4 glass px-3.5 py-2" style={{ transform: 'translateZ(50px)' }}>
            <span className="block text-2xs uppercase tracking-widest text-luxury-textMuted mb-0.5">From</span>
            <span className="font-serif text-xl font-light text-luxury-gold">
              ₹{pricePerNight.toLocaleString('en-IN')}
              <span className="text-xs font-normal text-luxury-textMuted font-sans"> /night</span>
            </span>
          </div>

          {/* Room index */}
          <div className="absolute top-4 left-4 w-8 h-8 border border-luxury-gold/25 flex items-center justify-center" style={{ transform: 'translateZ(30px)' }}>
            <span className="font-serif italic text-xs text-luxury-gold/70">
              0{index + 1}
            </span>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-luxury-gold/20 pointer-events-none" style={{ transform: 'translateZ(20px)' }} />
        </div>

        {/* ── Content Block ─────────────────────────────────────────── */}
        <div className="flex flex-col flex-1 p-7" style={{ transformStyle: 'preserve-3d' }}>
          {/* Tagline & guests row */}
          <div className="flex items-center justify-between mb-3" style={{ transform: 'translateZ(25px)' }}>
            <span className="text-2xs tracking-ultra text-luxury-gold font-sans uppercase font-medium">
              {tagline}
            </span>
            <div className="flex items-center gap-1.5 text-luxury-textMuted text-xs">
              <Users className="h-3 w-3 text-luxury-gold/60" />
              <span>Max {maxGuests}</span>
            </div>
          </div>

          {/* Name */}
          <h3 className="font-serif text-2xl md:text-3xl font-light text-luxury-cream mb-4 tracking-tight leading-tight group-hover:text-shimmer transition-all duration-500" style={{ transform: 'translateZ(40px)' }}>
            {name}
          </h3>

          {/* Description */}
          <p className="font-sans text-xs font-light text-luxury-textMuted leading-[1.9] line-clamp-3 mb-6" style={{ transform: 'translateZ(20px)' }}>
            {description}
          </p>

          {/* Footer row */}
          <div className="mt-auto pt-5 border-t border-luxury-border/20 flex items-center justify-between" style={{ transform: 'translateZ(35px)' }}>
            <button
              onClick={() => onViewDetails(room.id)}
              className="group/cta flex items-center gap-2 text-2xs font-semibold tracking-ultra text-luxury-textMuted uppercase transition-colors duration-300 hover:text-luxury-gold"
            >
              <span>Explore Details</span>
              <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover/cta:translate-x-1.5" />
            </button>

            {/* Mini image thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-1.5">
                {images.slice(0, 3).map((img, i) => (
                  <div key={i} className={`w-8 h-6 overflow-hidden border transition-all duration-200 ${i === 0 ? 'border-luxury-gold/50' : 'border-luxury-border/30 opacity-50 hover:opacity-100'}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 3D shine layer — moves with tilt for depth */}
        <div
          className="absolute inset-0 pointer-events-none rounded-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'linear-gradient(105deg, transparent 40%, rgba(212,168,83,0.04) 45%, rgba(212,168,83,0.08) 50%, rgba(212,168,83,0.04) 55%, transparent 60%)',
            transform: 'translateZ(15px)',
          }}
        />
      </div>
    </div>
  );
}

/* ── Featured Room Banner ──────────────────────────────────────────────── */
function FeaturedBanner({ room, onViewDetails }) {
  const bannerRef = useRef(null);
  const imgRef    = useRef(null);

  useGSAP(() => {
    gsap.fromTo(bannerRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bannerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    gsap.fromTo(imgRef.current,
      { scale: 1.08 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: bannerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      }
    );
  }, { scope: bannerRef });

  return (
    <div
      ref={bannerRef}
      className="relative w-full overflow-hidden border border-luxury-border/20 mb-12"
      style={{ minHeight: 380, borderRadius: '2px' }}
    >
      {/* HaveliArch behind the banner for depth */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-[1]">
        <HaveliArch className="opacity-60" width={480} height={420} />
      </div>

      <img
        ref={imgRef}
        src={room.images[0]}
        alt={room.name}
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-bg/95 via-luxury-bg/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-bg/80 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-10 md:p-14 max-w-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-6 bg-luxury-gold/60" />
          <span className="text-2xs tracking-ultra uppercase text-luxury-gold font-semibold">
            Crown Jewel
          </span>
        </div>
        <h3 className="font-serif text-4xl md:text-5xl font-light text-luxury-cream tracking-tight mb-4">
          {room.name}
        </h3>
        <p className="font-sans text-sm font-light text-luxury-textMuted leading-relaxed mb-7 max-w-sm">
          {room.description}
        </p>
        <div className="flex items-center gap-6">
          <button
            onClick={() => onViewDetails(room.id)}
            className="btn-ripple bg-luxury-gold hover:bg-luxury-goldHover text-black text-2xs font-bold tracking-ultra uppercase px-7 py-3.5 transition-all duration-300 hover:shadow-gold-sm"
          >
            View Suite
          </button>
          <div>
            <span className="block text-2xs uppercase tracking-widest text-luxury-textMuted">From</span>
            <span className="font-serif text-2xl text-luxury-gold">₹{room.pricePerNight.toLocaleString('en-IN')}<span className="text-xs text-luxury-textMuted font-sans">/night</span></span>
          </div>
        </div>
      </div>

      {/* Corner lines */}
      <div className="absolute top-5 right-5 w-12 h-12 border-t border-r border-luxury-gold/20 pointer-events-none" />
      <div className="absolute bottom-5 right-5 w-12 h-12 border-b border-r border-luxury-gold/20 pointer-events-none" />
    </div>
  );
}

/* ── Main Section ──────────────────────────────────────────────────────── */
function RoomShowcase() {
  const containerRef = useRef(null);
  const headerRef    = useRef(null);
  const dispatch     = useDispatch();
  const rooms        = useSelector((state) => state.rooms.items);

  useGSAP(() => {
    if (headerRef.current?.children) {
      gsap.fromTo(headerRef.current.children,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }
  }, { scope: containerRef });

  const handleViewDetails = (roomId) => {
    dispatch(openRoomDetails(roomId));
  };

  const [featuredRoom, ...restRooms] = rooms;

  return (
    <section
      id="suites"
      ref={containerRef}
      className="relative w-full bg-luxury-bgAlt py-24 px-6 md:px-12"
    >
      {/* SacredGrid background pattern — replaces dot-grid */}
      <SacredGrid />

      {/* Radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,168,83,0.04) 0%, transparent 70%)' }}
      />

      {/* Floating SVG ornaments in corners */}
      <FloatingOrnament position="top-left" />
      <FloatingOrnament position="top-right" />
      <FloatingOrnament position="bottom-left" />
      <FloatingOrnament position="bottom-right" />

      <div className="mx-auto max-w-7xl relative">
        {/* ── Section Header ──────────────────────────────────────── */}
        <div ref={headerRef} className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-2xs tracking-ultra uppercase text-luxury-gold font-semibold font-sans">
              Sanctuaries of Rest
            </span>
            <h2 className="mt-3 font-serif text-5xl md:text-6xl font-light text-luxury-cream tracking-tight">
              Rooms &amp; <span className="italic text-shimmer">Suites</span>
            </h2>
          </div>
          <p className="max-w-xs font-sans text-xs font-light tracking-wider text-luxury-textMuted leading-relaxed">
            Curated spaces balancing vintage architecture with modern luxury, overlooking the timeless sacred river.
          </p>
        </div>

        <div className="gold-divider w-full mb-16" />

        {/* ── Featured Banner ─────────────────────────────────────── */}
        {featuredRoom && (
          <FeaturedBanner room={featuredRoom} onViewDetails={handleViewDetails} />
        )}

        {/* ── Room Grid ───────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {restRooms.map((room, i) => (
            <RoomCard
              key={room.id}
              room={room}
              index={i}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {/* Bottom ornament */}
        <div className="mt-20 flex items-center justify-center gap-4">
          <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-transparent to-luxury-border/40" />
          <span className="text-luxury-gold text-lg">✦</span>
          <div className="h-px flex-1 max-w-xs bg-gradient-to-l from-transparent to-luxury-border/40" />
        </div>
      </div>
    </section>
  );
}

export default RoomShowcase;
