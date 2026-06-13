import React, { useRef, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeRoomDetails } from '../features/rooms/roomsSlice';
import { setSelectedRoom, expandWidget } from '../features/bookingWidget/bookingWidgetSlice';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import * as LucideIcons from 'lucide-react';
import amenitiesData from '../data/amenities.json';

function RoomDetailsDrawer() {
  const dispatch = useDispatch();
  const { items: rooms, activeRoomId, isDrawerOpen } = useSelector((state) => state.rooms);
  const room = rooms.find((r) => r.id === activeRoomId);

  const drawerRef = useRef(null);
  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const contentRef = useRef(null);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [shouldRender, setShouldRender] = useState(false);

  // Sync rendering state with Redux open state
  useEffect(() => {
    if (isDrawerOpen) {
      setShouldRender(true);
      setActiveImageIndex(0);
    }
  }, [isDrawerOpen]);

  // Dynamic Lucide Icon retrieval
  const renderAmenityIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName];
    if (!IconComponent) return <LucideIcons.Sparkles className="h-4 w-4 text-luxury-gold" />;
    return <IconComponent className="h-4 w-4 text-luxury-gold" />;
  };

  const timelineRef = useRef(null);

  useGSAP(() => {
    if (!shouldRender) return;

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Create a timeline that can be reversed
    const tl = gsap.timeline({
      paused: true,
      onComplete: () => {
        // Timeline completed opening
      },
      onReverseComplete: () => {
        // Timeline completed closing, safe to unmount
        setShouldRender(false);
      },
    });

    timelineRef.current = tl;

    if (isReduced) {
      tl.set(backdropRef.current, { opacity: 0.85 })
        .set(panelRef.current, { x: '0%' })
        .fromTo(contentRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    } else {
      tl.to(backdropRef.current, { opacity: 0.85, duration: 0.4, ease: 'power2.out' })
        .to(panelRef.current, { x: '0%', duration: 0.6, ease: 'power3.out' }, '-=0.2')
        .fromTo(
          contentRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          '-=0.2'
        );
    }

    if (isDrawerOpen) {
      tl.play();
    } else {
      tl.reverse();
    }
  }, { dependencies: [isDrawerOpen, shouldRender], scope: drawerRef });

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen]);

  const handleClose = () => {
    dispatch(closeRoomDetails());
  };

  const handleSelectRoom = () => {
    if (room) {
      dispatch(setSelectedRoom(room.id));
      dispatch(expandWidget());
      handleClose();
    }
  };

  if (!shouldRender || !room) return null;

  return (
    <div
      ref={drawerRef}
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={handleClose}
        className="absolute inset-0 bg-black opacity-0 transition-opacity pointer-events-auto"
      />

      {/* Drawer Panel */}
      <div
        ref={panelRef}
        className="relative z-10 w-full sm:max-w-2xl translate-x-full h-full bg-luxury-surface border-l border-luxury-border/30 shadow-2xl flex flex-col pointer-events-auto overflow-hidden"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 md:px-8 border-b border-luxury-border/20 bg-black/10">
          <div>
            <span className="text-[10px] tracking-widest text-luxury-gold uppercase font-sans font-medium">
              {room.tagline}
            </span>
            <h2 className="font-serif text-2xl text-luxury-text tracking-wide mt-1">
              {room.name}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="rounded-full border border-luxury-border/40 p-2 text-luxury-textMuted hover:text-luxury-text hover:border-luxury-gold hover:bg-luxury-gold/5 transition-all"
            aria-label="Close details"
          >
            <LucideIcons.X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div ref={contentRef} className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
          {/* Image Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[2px] border border-luxury-border/20">
              <img
                src={room.images[activeImageIndex]}
                alt={`${room.name} view`}
                className="h-full w-full object-cover object-center transition-all duration-500"
              />
            </div>
            {/* Thumbnail Indicators */}
            {room.images.length > 1 && (
              <div className="flex space-x-2">
                {room.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 aspect-[16/9] overflow-hidden rounded-[2px] border transition-all ${
                      idx === activeImageIndex
                        ? 'border-luxury-gold ring-1 ring-luxury-gold/50'
                        : 'border-luxury-border/40 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-luxury-gold font-semibold font-sans">
              About the Suite
            </h4>
            <p className="font-sans text-sm md:text-base font-light text-luxury-textMuted leading-relaxed">
              {room.description}
            </p>
          </div>

          {/* Amenities Grid */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-luxury-gold font-semibold font-sans">
              Amenities & Inclusions
            </h4>
            <div className="grid grid-cols-2 gap-4">
              {room.amenities.map((key) => {
                const amenity = amenitiesData[key];
                if (!amenity) return null;
                return (
                  <div
                    key={key}
                    className="flex items-center space-x-3 p-3 bg-luxury-surfaceMuted/50 border border-luxury-border/10 rounded-[2px]"
                  >
                    <div className="p-1.5 bg-luxury-gold/5 rounded-[2px] border border-luxury-gold/10">
                      {renderAmenityIcon(amenity.icon)}
                    </div>
                    <span className="font-sans text-xs text-luxury-text/90 font-light">
                      {amenity.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pricing & Booking CTA */}
          <div className="pt-6 border-t border-luxury-border/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-luxury-textMuted block">
                Nightly Rate
              </span>
              <span className="font-serif text-3xl font-bold text-luxury-gold mt-1 block">
                ₹{room.pricePerNight.toLocaleString('en-IN')}
                <span className="text-sm font-normal text-luxury-textMuted font-sans"> / night</span>
              </span>
            </div>

            <button
              onClick={handleSelectRoom}
              className="flex-1 sm:flex-initial bg-luxury-gold hover:bg-luxury-goldHover text-black text-xs font-bold tracking-widest uppercase px-8 py-4 rounded-[2px] transition-all duration-300 hover:shadow-[0_0_15px_rgba(197,160,89,0.25)] flex items-center justify-center space-x-2"
            >
              <span>Select & Book Suite</span>
              <LucideIcons.Check className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoomDetailsDrawer;
