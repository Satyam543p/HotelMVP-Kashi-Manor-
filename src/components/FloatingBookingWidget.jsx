import React, { useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleWidget, collapseWidget, expandWidget } from '../features/bookingWidget/bookingWidgetSlice';
import { resetBookingFlow, processPayment } from '../features/booking/bookingSlice';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Calendar, Users, ArrowRight, X, AlertTriangle } from 'lucide-react';

// Subcomponents
import BookingModal from './BookingModal';
import AvailabilityLoader from './AvailabilityLoader';
import PaymentScreen from './PaymentScreen';
import BookingSuccess from './BookingSuccess';

function FloatingBookingWidget() {
  const dispatch = useDispatch();

  const { isExpanded, checkIn, checkOut, guests, selectedRoomId } = useSelector(
    (state) => state.bookingWidget
  );
  const rooms = useSelector((state) => state.rooms.items);
  const { status, confirmationCode, totalPrice, error } = useSelector((state) => state.booking);

  const selectedRoom = rooms.find((r) => r.id === selectedRoomId);

  const widgetRef    = useRef(null);
  const collapsedRef = useRef(null);
  const expandedRef  = useRef(null);

  useGSAP(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isReduced) {
      if (isExpanded) {
        gsap.set(collapsedRef.current, { display: 'none', opacity: 0 });
        gsap.set(expandedRef.current,  { display: 'flex', opacity: 1 });
      } else {
        gsap.set(collapsedRef.current, { display: 'flex', opacity: 1 });
        gsap.set(expandedRef.current,  { display: 'none', opacity: 0 });
      }
      return;
    }

    if (isExpanded) {
      gsap.to(collapsedRef.current, {
        opacity: 0, y: 16, scale: 0.96, duration: 0.25, ease: 'power2.in',
        onComplete: () => {
          gsap.set(collapsedRef.current, { display: 'none' });
          gsap.set(expandedRef.current,  { display: 'flex' });
          gsap.fromTo(expandedRef.current,
            { opacity: 0, scale: 0.97, filter: 'blur(4px)' },
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.45, ease: 'power2.out' }
          );
        },
      });
    } else {
      gsap.to(expandedRef.current, {
        opacity: 0, scale: 0.97, filter: 'blur(4px)', duration: 0.25, ease: 'power2.in',
        onComplete: () => {
          gsap.set(expandedRef.current,  { display: 'none' });
          gsap.set(collapsedRef.current, { display: 'flex' });
          gsap.fromTo(collapsedRef.current,
            { opacity: 0, y: 16, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power2.out' }
          );
        },
      });
    }
  }, { dependencies: [isExpanded], scope: widgetRef });

  const handleToggle = () => {
    if (!isExpanded) dispatch(expandWidget());
  };
  const handleClose = () => {
    dispatch(collapseWidget());
    dispatch(resetBookingFlow());
  };
  const handlePaymentSubmit = (paymentDetails) => {
    dispatch(processPayment({ paymentDetails, totalPrice }));
  };
  const handleRetry = () => {
    dispatch(resetBookingFlow());
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  return (
    <div ref={widgetRef}>
      {/* ── 1. COLLAPSED DOCKED STATE ────────────────────────────── */}
      <div
        ref={collapsedRef}
        onClick={handleToggle}
        style={{ display: isExpanded ? 'none' : 'flex' }}
        className="fixed bottom-6 right-6 md:right-10 z-40 w-[92vw] sm:w-[500px] cursor-pointer pointer-events-auto"
      >
        <div className="w-full h-20 glass border border-luxury-border/40 shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex items-center justify-between px-6 py-4 transition-all duration-400 hover:border-luxury-gold/50 hover:shadow-gold-sm"
          style={{ borderRadius: '3px' }}
        >
          {/* Left: Date & Guest info */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <Calendar className="h-4 w-4 text-luxury-gold flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-2xs uppercase tracking-ultra text-luxury-textMuted font-sans">Dates</span>
                <span className="text-xs font-medium text-luxury-text">
                  {formatDate(checkIn)} – {formatDate(checkOut)}
                </span>
              </div>
            </div>

            <div className="h-8 w-px bg-luxury-border/40" />

            <div className="flex items-center gap-2.5">
              <Users className="h-4 w-4 text-luxury-gold flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-2xs uppercase tracking-ultra text-luxury-textMuted font-sans">Guests</span>
                <span className="text-xs font-medium text-luxury-text">
                  {guests.adults + guests.children} Guest{guests.adults + guests.children > 1 ? 's' : ''}
                </span>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={(e) => { e.stopPropagation(); dispatch(expandWidget()); }}
            className="bg-luxury-gold hover:bg-luxury-goldHover text-black text-2xs font-bold tracking-ultra uppercase px-5 py-3 transition-all duration-300 flex items-center gap-2 hover:shadow-gold-sm"
            style={{ borderRadius: '2px' }}
          >
            <span>{selectedRoomId ? 'Book Now' : 'Search'}</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* ── 2. EXPANDED FULL-SCREEN OVERLAY ──────────────────────── */}
      <div
        ref={expandedRef}
        style={{
          display: isExpanded ? 'flex' : 'none',
          background: 'rgba(8, 8, 9, 0.97)',
          backdropFilter: 'blur(20px)',
        }}
        className="fixed inset-0 z-50 w-screen h-screen overflow-y-auto flex-col items-center justify-center p-4 sm:p-8 pointer-events-auto"
      >
        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-6 right-6 rounded-full border border-luxury-border/40 p-2.5 text-luxury-textMuted hover:text-luxury-gold hover:border-luxury-gold hover:bg-luxury-gold/5 transition-all duration-300"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Logo watermark */}
        <div className="absolute top-6 left-8 hidden md:flex flex-col">
          <span className="font-serif text-xl font-light tracking-[0.2em] text-luxury-cream/60 uppercase">
            Kashi <span className="text-luxury-gold/60">Manor</span>
          </span>
        </div>

        {/* Decorative background radial */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(197,160,89,0.04) 0%, transparent 70%)' }}
        />

        {/* Flow Switchboard */}
        <div className="w-full max-w-4xl py-12 relative z-10">
          {status === 'idle' && <BookingModal />}

          {status === 'checkingAvailability' && (
            <AvailabilityLoader message="Confirming Suite Availability..." />
          )}

          {status === 'available' && selectedRoom && (
            <PaymentScreen
              room={selectedRoom}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
              totalPrice={totalPrice}
              onSubmitPayment={handlePaymentSubmit}
              onBack={handleRetry}
            />
          )}

          {status === 'processingPayment' && (
            <AvailabilityLoader message="Processing Secure Payment..." />
          )}

          {status === 'confirmed' && selectedRoom && (
            <BookingSuccess
              room={selectedRoom}
              checkIn={checkIn}
              checkOut={checkOut}
              guests={guests}
              confirmationCode={confirmationCode}
              totalPrice={totalPrice}
              onClose={handleClose}
            />
          )}

          {status === 'unavailable' && (
            <div className="max-w-md mx-auto text-center space-y-6 glass border border-luxury-border/30 p-10">
              <AlertTriangle className="h-14 w-14 text-luxury-gold mx-auto animate-pulse-gold" />
              <div className="space-y-3">
                <h3 className="font-serif text-3xl text-luxury-cream tracking-tight">
                  Chambers Fully Secured
                </h3>
                <p className="font-sans text-sm text-luxury-textMuted leading-relaxed">
                  Regrettably, {selectedRoom ? selectedRoom.name : 'the selected suite'} is fully occupied for your chosen dates. Our suites are in high demand during river festivals.
                </p>
              </div>
              <button
                onClick={handleRetry}
                className="w-full bg-luxury-gold hover:bg-luxury-goldHover text-black text-2xs font-bold tracking-ultra uppercase py-4 transition-colors duration-300 hover:shadow-gold-sm"
              >
                Choose Different Dates
              </button>
            </div>
          )}

          {status === 'failed' && (
            <div className="max-w-md mx-auto text-center space-y-6 glass border border-red-900/30 p-10">
              <AlertTriangle className="h-14 w-14 text-red-400 mx-auto" />
              <div className="space-y-3">
                <h3 className="font-serif text-3xl text-luxury-cream tracking-tight">
                  Transaction Interrupted
                </h3>
                <p className="font-sans text-sm text-luxury-textMuted leading-relaxed">
                  {error || 'An unexpected failure occurred while securing transaction authorization.'}
                </p>
              </div>
              <button
                onClick={handleRetry}
                className="w-full bg-luxury-gold hover:bg-luxury-goldHover text-black text-2xs font-bold tracking-ultra uppercase py-4 transition-colors duration-300"
              >
                Try Transaction Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FloatingBookingWidget;
