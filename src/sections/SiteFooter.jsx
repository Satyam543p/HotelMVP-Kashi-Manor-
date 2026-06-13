import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useDispatch } from 'react-redux';
import { expandWidget } from '../features/bookingWidget/bookingWidgetSlice';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = {
  'Explore': ['Rooms & Suites', 'Experiences', 'Our Heritage', 'Photo Gallery'],
  'Information': ['Arrival Guide', 'Dining', 'Wellness', 'Local Attractions'],
  'Legal': ['Privacy Policy', 'Terms of Stay', 'Cookie Policy', 'Sustainability'],
};

function SiteFooter() {
  const dispatch   = useDispatch();
  const footerRef  = useRef(null);
  const ctaBannerRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(ctaBannerRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ctaBannerRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} className="relative bg-luxury-bg border-t border-luxury-border/25 overflow-hidden">

      {/* ── CTA Banner ─────────────────────────────────────────────── */}
      <div
        ref={ctaBannerRef}
        className="relative overflow-hidden border-b border-luxury-border/20"
        style={{
          background: 'linear-gradient(135deg, #0c0b0a 0%, #100d08 50%, #0c0b0a 100%)',
        }}
      >
        {/* Decorative grid pattern */}
        <div className="absolute inset-0 dot-grid opacity-50" />
        {/* Gold glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(197,160,89,0.08) 0%, transparent 100%)' }}
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center py-24 px-6">
          <span className="text-2xs tracking-ultra uppercase text-luxury-gold font-semibold font-sans block mb-5">
            Begin Your Journey
          </span>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-luxury-cream tracking-tight mb-6">
            Reserve Your<br />
            <span className="italic text-shimmer">Sacred Stay</span>
          </h2>
          <p className="font-sans text-sm font-light text-luxury-textMuted mb-10 max-w-md mx-auto leading-relaxed">
            A handful of suites. Infinite moments. Let us craft your most unforgettable Varanasi experience.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => dispatch(expandWidget())}
              className="btn-ripple bg-luxury-gold hover:bg-luxury-goldHover text-black text-2xs font-bold tracking-ultra uppercase px-10 py-4 transition-all duration-400 hover:shadow-gold-md min-w-[200px]"
            >
              Book Your Suite
            </button>
            <a
              href="mailto:reservations@kashimanor.com"
              className="text-2xs tracking-ultra uppercase text-luxury-textMuted hover:text-luxury-gold transition-colors duration-300 border border-luxury-border/40 hover:border-luxury-gold/40 px-8 py-4 min-w-[200px] text-center"
            >
              Send Enquiry
            </a>
          </div>
        </div>
      </div>

      {/* ── Footer Body ────────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">

          {/* ── Brand Column ─────────────────────────────────────── */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="font-serif text-3xl font-light tracking-[0.2em] text-luxury-cream uppercase">
                Kashi<span className="text-shimmer font-normal"> Manor</span>
              </span>
              <div className="mt-1 text-2xs tracking-ultra uppercase text-luxury-textMuted font-sans">
                Heritage Boutique · Varanasi · Est. 1762
              </div>
            </div>

            <p className="font-sans text-xs font-light text-luxury-textMuted leading-[1.9] max-w-xs mb-8">
              Nestled on the banks of the sacred Ganga, Kashi Manor is a restored 18th-century haveli offering an unparalleled window into the soul of Varanasi.
            </p>

            <div className="space-y-3 text-xs text-luxury-textMuted font-sans">
              <div className="flex items-start gap-3">
                <MapPin className="h-3.5 w-3.5 text-luxury-gold mt-0.5 flex-shrink-0" />
                <span>D-14, Assi Ghat, Varanasi, Uttar Pradesh 221005, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-3.5 w-3.5 text-luxury-gold flex-shrink-0" />
                <span>+91 542 000 1762</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-3.5 w-3.5 text-luxury-gold flex-shrink-0" />
                <span>reservations@kashimanor.com</span>
              </div>
            </div>

            <div className="flex gap-3 mt-7">
              {['Instagram', 'Facebook', 'Pinterest'].map((s) => (
                <a key={s} href="#" className="w-9 h-9 border border-luxury-border/40 hover:border-luxury-gold/50 flex items-center justify-center text-luxury-textMuted hover:text-luxury-gold transition-all duration-300 text-2xs font-sans">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* ── Nav Columns ─────────────────────────────────────── */}
          {Object.entries(NAV_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-2xs tracking-ultra uppercase text-luxury-gold font-semibold font-sans mb-5">
                {section}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-luxury-textMuted hover:text-luxury-gold font-sans transition-colors duration-300 tracking-wide"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Bottom bar ─────────────────────────────────────────── */}
        <div className="mt-16 pt-8 border-t border-luxury-border/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-2xs text-luxury-textFaint font-sans tracking-wide">
            © 2024 Kashi Manor. All rights reserved. Crafted with reverence.
          </span>
          <div className="flex items-center gap-2">
            <div className="h-px w-8 bg-luxury-gold/30" />
            <span className="text-luxury-gold text-xs">✦</span>
            <div className="h-px w-8 bg-luxury-gold/30" />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
