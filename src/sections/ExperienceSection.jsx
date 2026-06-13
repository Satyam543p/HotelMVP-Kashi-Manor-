import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
  {
    id: 'sunrise-aarti',
    icon: '🪔',
    title: 'Ganga Sunrise Aarti',
    description: 'Witness the ancient fire ritual from our private boat as dawn breaks over the ghats — an awakening of the soul.',
    detail: 'Daily at 5:30 AM',
  },
  {
    id: 'silk-trail',
    icon: '🧣',
    title: 'Banarasi Silk Trail',
    description: 'Journey into the hidden weaving villages with our master artisan guide. Commission a bespoke silk creation.',
    detail: 'By reservation',
  },
  {
    id: 'culinary',
    icon: '🍛',
    title: 'Heritage Culinary Journey',
    description: 'A private 12-course exploration of Banarasi cuisine — ancient recipes from the royal household kitchens.',
    detail: 'Nightly at 7 PM',
  },
  {
    id: 'yoga',
    icon: '🧘',
    title: 'Ghat-Side Yoga',
    description: 'Practise sacred Hatha yoga on our private ghat terrace as the river awakens and temple bells ring across the water.',
    detail: 'Dawn & Dusk',
  },
];

const TESTIMONIALS = [
  {
    quote: 'The most transcendent stay of my life. Kashi Manor is not just a hotel — it is a portal to another world.',
    author: 'Priya Rajan',
    role: 'Travel Editor, Condé Nast Traveller India',
    avatar: 'PR',
  },
  {
    quote: 'Watching the Ganga Aarti from our private balcony at sunrise was a moment I will carry forever. Perfection.',
    author: 'James & Eleanor Whitfield',
    role: 'London, United Kingdom',
    avatar: 'JE',
  },
  {
    quote: 'The butler remembered my chai preferences from a previous stay two years ago. That is the standard of Kashi Manor.',
    author: 'Arjun Mehrotra',
    role: 'Mumbai, India',
    avatar: 'AM',
  },
];

function ExperienceCard({ exp, index }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.fromTo(ref.current,
      { opacity: 0, y: 50, filter: 'blur(4px)' },
      {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: 0.9,
        delay: index * 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 86%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: ref });

  return (
    <div
      ref={ref}
      className="group relative p-8 border border-luxury-border/20 bg-luxury-surface hover:border-luxury-gold/30 transition-all duration-500 hover:shadow-card overflow-hidden"
      style={{ borderRadius: '2px' }}
    >
      {/* Background glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: 'radial-gradient(ellipse at 30% 30%, rgba(197,160,89,0.04) 0%, transparent 70%)' }}
      />

      {/* Corner line */}
      <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-luxury-gold/20 pointer-events-none transition-all duration-300 group-hover:border-luxury-gold/50" />

      <div className="relative z-10">
        <div className="text-3xl mb-5">{exp.icon}</div>
        <span className="text-2xs tracking-ultra uppercase text-luxury-gold font-semibold font-sans block mb-2">
          {exp.detail}
        </span>
        <h3 className="font-serif text-2xl font-light text-luxury-cream mb-4 leading-tight tracking-tight">
          {exp.title}
        </h3>
        <p className="font-sans text-xs font-light text-luxury-textMuted leading-[1.9] tracking-wide">
          {exp.description}
        </p>
      </div>
    </div>
  );
}

function TestimonialCard({ t, index }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.fromTo(ref.current,
      { opacity: 0, x: index % 2 === 0 ? -30 : 30 },
      {
        opacity: 1, x: 0,
        duration: 1,
        delay: index * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: ref });

  return (
    <div
      ref={ref}
      className="glass p-8 relative overflow-hidden"
      style={{ borderRadius: '2px' }}
    >
      {/* Large quote mark */}
      <span className="absolute top-2 left-5 font-serif text-7xl text-luxury-gold/8 leading-none select-none pointer-events-none">
        "
      </span>
      <p className="font-serif text-lg md:text-xl font-light text-luxury-cream/90 italic leading-relaxed mb-7 relative z-10">
        "{t.quote}"
      </p>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-luxury-gold/15 border border-luxury-gold/30 flex items-center justify-center">
          <span className="text-2xs font-bold text-luxury-gold font-sans">{t.avatar}</span>
        </div>
        <div>
          <span className="font-sans text-sm font-medium text-luxury-cream block">{t.author}</span>
          <span className="text-2xs text-luxury-textMuted font-sans tracking-wide">{t.role}</span>
        </div>
      </div>
    </div>
  );
}

function ExperienceSection() {
  const containerRef = useRef(null);
  const headerRef    = useRef(null);
  const dividerRef   = useRef(null);

  useGSAP(() => {
    gsap.fromTo(headerRef.current?.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0,
        stagger: 0.13,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
    gsap.fromTo(dividerRef.current,
      { scaleX: 0, transformOrigin: 'center' },
      {
        scaleX: 1,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: dividerRef.current,
          start: 'top 85%',
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      id="experiences"
      ref={containerRef}
      className="relative w-full bg-luxury-bg py-28 px-6 md:px-12 overflow-hidden"
    >
      {/* Background texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 100%, rgba(197,160,89,0.04) 0%, transparent 70%)' }}
      />

      <div className="mx-auto max-w-7xl relative">

        {/* ── Experiences Block ────────────────────────────────────── */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="text-2xs tracking-ultra uppercase text-luxury-gold font-semibold font-sans">
            Curated for the Discerning
          </span>
          <h2 className="mt-4 font-serif text-5xl md:text-6xl font-light text-luxury-cream tracking-tight">
            The <span className="italic text-shimmer">Experience</span>
          </h2>
          <div ref={dividerRef} className="mt-5 mx-auto gold-divider w-28" />
          <p className="mt-5 max-w-lg mx-auto font-sans text-sm font-light text-luxury-textMuted leading-relaxed">
            Immerse yourself in experiences that exist nowhere else on earth — curated around the sacred rhythm of Varanasi.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-28">
          {EXPERIENCES.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>

        {/* ── Testimonials Block ───────────────────────────────────── */}
        <div className="text-center mb-14">
          <div className="flex items-center gap-4 justify-center mb-3">
            <div className="h-px w-12 bg-luxury-gold/30" />
            <span className="text-2xs tracking-ultra uppercase text-luxury-gold font-semibold font-sans">
              Guest Chronicles
            </span>
            <div className="h-px w-12 bg-luxury-gold/30" />
          </div>
          <h2 className="font-serif text-4xl font-light text-luxury-cream tracking-tight">
            Words from our <span className="italic text-shimmer">Guests</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={i} t={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
