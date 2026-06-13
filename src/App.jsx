import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { expandWidget } from './features/bookingWidget/bookingWidgetSlice';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import GangaJourneySection from './sections/GangaJourneySection';
import HeritageSection from './sections/HeritageSection';
import RoomShowcase from './sections/RoomShowcase';
import ExperienceSection from './sections/ExperienceSection';
import SiteFooter from './sections/SiteFooter';
import RoomDetailsDrawer from './components/RoomDetailsDrawer';
import FloatingBookingWidget from './components/FloatingBookingWidget';

// Custom Visual & Auditory Enhancements
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Soundscape from './components/Soundscape';
import WaterRipple from './components/WaterRipple';
import { FloatingPetals } from './components/SvgElements';

function App() {
  const dispatch = useDispatch();
  const [isLoaded, setIsLoaded] = useState(false);

  const handleBookStay = () => {
    dispatch(expandWidget());
  };

  return (
    <>
      {/* ── Editorial Preloader ── */}
      {!isLoaded && <Preloader onComplete={() => setIsLoaded(true)} />}

      {/* ── Immersive Interactive Enhancements ── */}
      <CustomCursor />
      <WaterRipple />
      <Soundscape />
      <FloatingPetals count={10} />

      {/* ── Main Application ── */}
      <div 
        className={`bg-luxury-bg text-luxury-text min-h-screen font-sans antialiased selection:bg-luxury-gold selection:text-black transition-opacity duration-1000 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Fixed Navbar — always visible on scroll */}
        <Navbar onBookClick={handleBookStay} />

        <Hero onExploreClick={handleBookStay} />

        <main>
          {/* Scroll-driven Ganga River Journey & Hotel/Varanasi Scenery */}
          <GangaJourneySection />

          <HeritageSection />
          <RoomShowcase />
          <ExperienceSection />
        </main>

        <SiteFooter />

        {/* Floating Booking Widget & Full-Screen Modal overlay */}
        <FloatingBookingWidget />

        {/* Persistent Drawer for Room Details */}
        <RoomDetailsDrawer />
      </div>
    </>
  );
}

export default App;

