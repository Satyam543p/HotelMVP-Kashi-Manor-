import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Calendar, User, Check, Copy } from 'lucide-react';

function BookingSuccess({ room, checkIn, checkOut, guests, confirmationCode, totalPrice, onClose }) {
  const svgRef = useRef(null);
  const circleRef = useRef(null);
  const checkmarkRef = useRef(null);
  const cardRef = useRef(null);

  useGSAP(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isReduced) {
      gsap.set([circleRef.current, checkmarkRef.current], { strokeDashoffset: 0 });
      gsap.set(cardRef.current, { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline();

    tl.fromTo(
      circleRef.current,
      { strokeDashoffset: 200 },
      { strokeDashoffset: 0, duration: 0.8, ease: 'power2.out' }
    )
      .fromTo(
        checkmarkRef.current,
        { strokeDashoffset: 60 },
        { strokeDashoffset: 0, duration: 0.5, ease: 'power2.out' },
        '-=0.3'
      )
      .fromTo(
        svgRef.current,
        { scale: 0.8, rotation: -20 },
        { scale: 1, rotation: 0, duration: 0.6, ease: 'back.out(2)' },
        '-=0.4'
      )
      .fromTo(
        cardRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.2'
      );
  }, { scope: svgRef });

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(confirmationCode);
    alert('Confirmation code copied to clipboard!');
  };

  return (
    <div className="max-w-md mx-auto flex flex-col items-center justify-center text-center p-4">
      {/* SVG Checkmark seal */}
      <svg
        ref={svgRef}
        className="w-24 h-24 text-luxury-gold mb-6"
        viewBox="0 0 60 60"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle
          ref={circleRef}
          cx="30"
          cy="30"
          r="26"
          strokeDasharray="200"
          strokeDashoffset="200"
          className="stroke-luxury-gold"
        />
        <path
          ref={checkmarkRef}
          d="M18 30l8 8 16-16"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="60"
          strokeDashoffset="60"
          className="stroke-luxury-gold"
        />
      </svg>

      <div ref={cardRef} className="space-y-6 w-full">
        {/* Success message */}
        <div className="space-y-2">
          <span className="text-[10px] tracking-[0.35em] text-luxury-gold uppercase font-semibold font-sans">
            Reservation Confirmed
          </span>
          <h2 className="font-serif text-3xl text-luxury-text tracking-wide leading-tight">
            An Imperial Stay Awaits
          </h2>
          <p className="font-sans text-xs text-luxury-textMuted max-w-sm mx-auto leading-relaxed">
            Your private chambers at Kashi Manor are fully secured. We have dispatched a confirmation package and airport transfer details to your registered correspondence.
          </p>
        </div>

        {/* Confirmation Code Card */}
        <div className="bg-luxury-surfaceMuted/50 border border-luxury-border/30 p-5 rounded-[2px] space-y-4">
          <div className="flex items-center justify-between border-b border-luxury-border/10 pb-3">
            <span className="text-[9px] uppercase tracking-wider text-luxury-textMuted font-sans">
              Confirmation Code
            </span>
            <button
              onClick={handleCopyCode}
              className="flex items-center space-x-1 text-[10px] text-luxury-gold hover:text-luxury-goldHover uppercase font-semibold tracking-wider transition-colors"
            >
              <span>{confirmationCode}</span>
              <Copy className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-3 text-left">
            {/* Room */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-luxury-textMuted">Suite:</span>
              <span className="text-luxury-text font-medium">{room.name}</span>
            </div>
            {/* Dates */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-luxury-textMuted">Check-In:</span>
              <span className="text-luxury-text font-medium">{formatDate(checkIn)}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-luxury-textMuted">Check-Out:</span>
              <span className="text-luxury-text font-medium">{formatDate(checkOut)}</span>
            </div>
            {/* Total */}
            <div className="flex justify-between items-center text-xs border-t border-luxury-border/10 pt-3">
              <span className="text-luxury-textMuted font-serif">Total Amount Paid:</span>
              <span className="text-luxury-gold font-serif font-bold text-sm">
                ₹{(totalPrice + room.pricePerNight * calculateNights(checkIn, checkOut) * 0.18).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div>
          <button
            onClick={onClose}
            className="w-full bg-luxury-gold hover:bg-luxury-goldHover text-black text-xs font-bold tracking-widest uppercase py-4 rounded-[2px] transition-all duration-300 hover:shadow-[0_0_15px_rgba(197,160,89,0.3)]"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookingSuccess;
