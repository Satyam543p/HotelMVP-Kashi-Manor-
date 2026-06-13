import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setDates, setGuests, setSelectedRoom, collapseWidget } from '../features/bookingWidget/bookingWidgetSlice';
import { checkAvailability, resetBookingFlow } from '../features/booking/bookingSlice';
import { Calendar, Users, Home, Plus, Minus } from 'lucide-react';

function BookingModal() {
  const dispatch = useDispatch();
  const rooms = useSelector((state) => state.rooms.items);
  const { checkIn, checkOut, guests, selectedRoomId } = useSelector((state) => state.bookingWidget);

  const handleDateChange = (type, value) => {
    dispatch(setDates({ [type]: value }));
  };

  const handleClose = () => {
    dispatch(collapseWidget());
    dispatch(resetBookingFlow());
  };

  const handleGuestChange = (type, operation) => {
    let currentCount = guests[type];
    if (operation === 'increment' && currentCount < 6) {
      currentCount += 1;
    } else if (operation === 'decrement') {
      if (type === 'adults' && currentCount > 1) {
        currentCount -= 1;
      } else if (type === 'children' && currentCount > 0) {
        currentCount -= 1;
      }
    }
    dispatch(setGuests({ [type]: currentCount }));
  };

  const handleRoomChange = (e) => {
    dispatch(setSelectedRoom(e.target.value));
  };

  const handleCheckAvailability = (e) => {
    e.preventDefault();
    if (!selectedRoomId) {
      alert('Please select a suite before checking availability.');
      return;
    }
    dispatch(
      checkAvailability({
        roomId: selectedRoomId,
        checkIn,
        checkOut,
        guests,
      })
    );
  };

  return (
    <div className="max-w-xl mx-auto bg-luxury-surface border border-luxury-border/30 p-6 md:p-8 rounded-[2px] shadow-2xl relative">
      {/* Top Close/Back row directly on the card */}
      <div className="flex items-center justify-between mb-6 border-b border-luxury-border/15 pb-4">
        <button
          type="button"
          onClick={handleClose}
          className="flex items-center gap-1.5 text-[10px] tracking-ultra text-luxury-textMuted uppercase hover:text-luxury-gold transition-colors duration-300"
        >
          <span className="text-xs">←</span> Go Back
        </button>
        <span className="text-[9px] tracking-widest text-luxury-gold font-sans uppercase font-medium">
          Chamber Booking
        </span>
      </div>

      <h3 className="font-serif text-2xl text-luxury-text tracking-wide mb-6 text-center">
        Secure Your Chambers
      </h3>

      <form onSubmit={handleCheckAvailability} className="space-y-6">
        {/* Room Selection Dropdown */}
        <div className="space-y-2">
          <label className="text-[10px] tracking-wider text-luxury-gold uppercase font-semibold block">
            Select Suite
          </label>
          <div className="relative">
            <Home className="absolute left-3 top-3.5 h-4 w-4 text-luxury-gold/50" />
            <select
              value={selectedRoomId}
              onChange={handleRoomChange}
              className="w-full bg-luxury-bg/50 border border-luxury-border/50 rounded-[2px] py-3 pl-10 pr-4 text-sm font-light text-luxury-text appearance-none focus:outline-none focus:border-luxury-gold transition-colors cursor-pointer"
            >
              <option value="" disabled>Select your heritage suite...</option>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name} — ₹{room.pricePerNight.toLocaleString('en-IN')}/night
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-4 pointer-events-none text-luxury-gold/50 text-xs">
              ▼
            </div>
          </div>
        </div>

        {/* Date Selectors */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] tracking-wider text-luxury-gold uppercase font-semibold block">
              Check-In Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-luxury-gold/50 pointer-events-none" />
              <input
                type="date"
                value={checkIn}
                onChange={(e) => handleDateChange('checkIn', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-luxury-bg/50 border border-luxury-border/50 rounded-[2px] py-3 pl-10 pr-4 text-sm font-light text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] tracking-wider text-luxury-gold uppercase font-semibold block">
              Check-Out Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-luxury-gold/50 pointer-events-none" />
              <input
                type="date"
                value={checkOut}
                onChange={(e) => handleDateChange('checkOut', e.target.value)}
                min={checkIn || new Date().toISOString().split('T')[0]}
                className="w-full bg-luxury-bg/50 border border-luxury-border/50 rounded-[2px] py-3 pl-10 pr-4 text-sm font-light text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Guest Selector Steppers */}
        <div className="grid grid-cols-2 gap-6 bg-luxury-surfaceMuted/50 border border-luxury-border/20 p-4 rounded-[2px]">
          {/* Adults Stepper */}
          <div className="flex flex-col justify-between">
            <label className="text-[9px] tracking-wider text-luxury-textMuted uppercase font-sans mb-2 block">
              Adults
            </label>
            <div className="flex items-center space-x-4">
              <button
                type="button"
                onClick={() => handleGuestChange('adults', 'decrement')}
                className="p-1.5 border border-luxury-border/50 rounded-full hover:border-luxury-gold hover:bg-luxury-gold/5 text-luxury-textMuted hover:text-luxury-text transition-colors"
                disabled={guests.adults <= 1}
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="font-sans text-sm font-semibold text-luxury-text">
                {guests.adults}
              </span>
              <button
                type="button"
                onClick={() => handleGuestChange('adults', 'increment')}
                className="p-1.5 border border-luxury-border/50 rounded-full hover:border-luxury-gold hover:bg-luxury-gold/5 text-luxury-textMuted hover:text-luxury-text transition-colors"
                disabled={guests.adults >= 6}
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Children Stepper */}
          <div className="flex flex-col justify-between">
            <label className="text-[9px] tracking-wider text-luxury-textMuted uppercase font-sans mb-2 block">
              Children
            </label>
            <div className="flex items-center space-x-4">
              <button
                type="button"
                onClick={() => handleGuestChange('children', 'decrement')}
                className="p-1.5 border border-luxury-border/50 rounded-full hover:border-luxury-gold hover:bg-luxury-gold/5 text-luxury-textMuted hover:text-luxury-text transition-colors"
                disabled={guests.children <= 0}
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="font-sans text-sm font-semibold text-luxury-text">
                {guests.children}
              </span>
              <button
                type="button"
                onClick={() => handleGuestChange('children', 'increment')}
                className="p-1.5 border border-luxury-border/50 rounded-full hover:border-luxury-gold hover:bg-luxury-gold/5 text-luxury-textMuted hover:text-luxury-text transition-colors"
                disabled={guests.children >= 6}
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Submit Check Button */}
        <div>
          <button
            type="submit"
            className="w-full bg-luxury-gold hover:bg-luxury-goldHover text-black text-xs font-bold tracking-widest uppercase py-4 rounded-[2px] transition-all duration-300 hover:shadow-[0_0_15px_rgba(197,160,89,0.3)]"
          >
            Check Suite Availability
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookingModal;
