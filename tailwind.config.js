/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          // Deep backgrounds — midnight navy-black with warm undertone
          bg:           '#060710',
          bgAlt:        '#090a14',
          bgWarm:       '#0b0a08',
          
          // Surfaces — rich dark with subtle depth
          surface:      '#0e0f18',
          surfaceLight: '#151420',
          surfaceMuted: '#1a1825',
          surfaceWarm:  '#141110',
          
          // Borders
          border:       '#2a2535',
          borderLight:  '#3a3345',
          borderGold:   '#3d2e14',
          
          // Text
          text:         '#f5f0e6',
          textMuted:    '#a09688',
          textFaint:    '#4a4555',
          cream:        '#f8f2e4',
          
          // Primary gold — richer, warmer
          gold:         '#d4a853',
          goldLight:    '#f0d080',
          goldHover:    '#e0be6a',
          goldMuted:    '#8c703d',
          goldFaint:    '#2d2210',
          goldDeep:     '#b8852e',
          
          // Accent — rose gold / saffron
          rose:         '#c9896d',
          roseLight:    '#dba995',
          roseMuted:    '#6b3d2d',
          saffron:      '#e8932f',
          saffronMuted: '#7a4d18',
          
          // Heritage tones
          maroon:       '#6b1d2f',
          maroonHover:  '#85293d',
          teal:         '#0a3d3d',
          tealLight:    '#0d5252',
          indigo:       '#1a1640',
          
          // Spiritual accents
          incense:      '#8b7aa8',
          lotus:        '#d4618a',
          river:        '#2a5a7a',
        }
      },
      fontFamily: {
        serif:  ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:   ['"Outfit"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs':  ['0.625rem', { lineHeight: '1rem' }],
        '10xl': ['10rem',    { lineHeight: '1' }],
      },
      letterSpacing: {
        'ultra':   '0.35em',
        'extreme': '0.5em',
      },
      backgroundImage: {
        'gold-gradient':       'linear-gradient(135deg, #d4a853 0%, #f0d080 45%, #d4a853 100%)',
        'gold-radial':         'radial-gradient(ellipse at center, #d4a853 0%, #8c703d 100%)',
        'dark-gradient':       'linear-gradient(180deg, #060710 0%, #090a14 100%)',
        'hero-vignette':       'radial-gradient(ellipse at center, transparent 30%, #060710 100%)',
        'overlay-bottom':      'linear-gradient(to top, #060710 0%, transparent 60%)',
        'overlay-top':         'linear-gradient(to bottom, #060710 0%, transparent 60%)',
        'sacred-gradient':     'linear-gradient(135deg, #060710 0%, #0e0a18 40%, #0b0a08 100%)',
      },
      boxShadow: {
        'gold-sm':  '0 0 15px rgba(212, 168, 83, 0.15)',
        'gold-md':  '0 0 30px rgba(212, 168, 83, 0.25)',
        'gold-lg':  '0 0 50px rgba(212, 168, 83, 0.35)',
        'gold-xl':  '0 0 80px rgba(212, 168, 83, 0.45)',
        'inner-gold': 'inset 0 0 40px rgba(212, 168, 83, 0.06)',
        'deep':     '0 30px 80px -20px rgba(0,0,0,0.85)',
        'card':     '0 25px 70px -12px rgba(0,0,0,0.7), 0 0 0 1px rgba(212,168,83,0.06)',
        'card-hover':'0 35px 90px -15px rgba(0,0,0,0.8), 0 0 30px rgba(212,168,83,0.12)',
        'rose':     '0 0 25px rgba(201, 137, 109, 0.2)',
      },
      transitionTimingFunction: {
        'luxury':    'cubic-bezier(0.23, 1, 0.32, 1)',
        'smooth-in': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'shimmer':       'shimmer 4s linear infinite',
        'float':         'float 6s ease-in-out infinite',
        'float-slow':    'float-slow 9s ease-in-out infinite',
        'marquee':       'marquee 30s linear infinite',
        'marquee-slow':  'marquee 50s linear infinite',
        'rotate-slow':   'rotate-slow 25s linear infinite',
        'rotate-reverse':'rotate-slow 30s linear infinite reverse',
        'pulse-gold':    'pulse-gold 3s ease-in-out infinite',
        'fade-up':       'fade-up 0.8s ease-out both',
        'scale-in':      'scale-in 0.6s ease-out both',
        'ripple':        'ripple 1s ease-out forwards',
        'wave':          'wave 8s ease-in-out infinite',
        'flicker':       'flicker 3s ease-in-out infinite',
        'breathe':       'breathe 6s ease-in-out infinite',
        'draw':          'draw 3s ease-out forwards',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-22px)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'rotate-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'pulse-gold': {
          '0%, 100%': { opacity: '0.2' },
          '50%':      { opacity: '0.8' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.94)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
        ripple: {
          '0%':   { transform: 'scale(0.8)', opacity: '1' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        wave: {
          '0%, 100%': { transform: 'translateX(0) translateY(0)' },
          '25%':      { transform: 'translateX(-10px) translateY(-5px)' },
          '50%':      { transform: 'translateX(0) translateY(-10px)' },
          '75%':      { transform: 'translateX(10px) translateY(-5px)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '25%':      { opacity: '0.85', transform: 'scale(0.97) skewX(1deg)' },
          '50%':      { opacity: '1', transform: 'scale(1.03)' },
          '75%':      { opacity: '0.9', transform: 'scale(0.98) skewX(-0.5deg)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.6' },
          '50%':      { transform: 'scale(1.08)', opacity: '1' },
        },
        draw: {
          from: { strokeDashoffset: '1000' },
          to:   { strokeDashoffset: '0' },
        },
      },
    },
  },
  plugins: [],
}
