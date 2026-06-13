import React, { useState } from 'react';
import { CreditCard, Calendar, User, ShieldAlert } from 'lucide-react';
import { calculateNights } from '../utils/pricing';

function PaymentScreen({ room, checkIn, checkOut, guests, totalPrice, onSubmitPayment, onBack }) {
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [errors, setErrors] = useState({});

  const nights = calculateNights(checkIn, checkOut);

  // Auto-format card number: 1234 5678 1234 5678
  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const formatted = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
  };

  // Auto-format expiry date: MM/YY
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setCardExpiry(value);
  };

  // Format CVV: Max 3 or 4 digits
  const handleCvvChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    setCardCvv(value);
  };

  const validate = () => {
    const newErrors = {};
    if (!cardName.trim()) newErrors.cardName = 'Name on card is required';
    if (cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }
    const expiryPattern = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/;
    if (!expiryPattern.test(cardExpiry)) {
      newErrors.cardExpiry = 'Expiry must be MM/YY format';
    }
    if (cardCvv.length < 3) {
      newErrors.cardCvv = 'CVV must be 3 or 4 digits';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmitPayment({
        cardName,
        cardNumber,
        cardExpiry,
        cardCvv,
      });
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Summary */}
      <div className="lg:col-span-5 bg-luxury-surfaceMuted/45 border border-luxury-border/30 p-6 rounded-[2px] space-y-6">
        <h3 className="font-serif text-lg text-luxury-gold tracking-wide border-b border-luxury-border/20 pb-3">
          Booking Summary
        </h3>

        {/* Selected Room Details */}
        <div className="space-y-3">
          <span className="text-[10px] tracking-widest text-luxury-gold uppercase font-sans font-medium block">
            Selected Suite
          </span>
          <h4 className="font-serif text-xl text-luxury-text">{room.name}</h4>
          <span className="text-xs text-luxury-textMuted block">{room.tagline}</span>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4 text-xs font-sans">
          <div>
            <span className="text-[9px] uppercase tracking-wider text-luxury-textMuted block mb-1">
              Check-In
            </span>
            <span className="text-luxury-text font-medium">{formatDate(checkIn)}</span>
          </div>
          <div>
            <span className="text-[9px] uppercase tracking-wider text-luxury-textMuted block mb-1">
              Check-Out
            </span>
            <span className="text-luxury-text font-medium">{formatDate(checkOut)}</span>
          </div>
        </div>

        {/* Nights & Guests */}
        <div className="flex justify-between text-xs text-luxury-text border-t border-luxury-border/10 pt-4">
          <span>Duration:</span>
          <span className="font-medium text-luxury-gold">{nights} Nights</span>
        </div>
        <div className="flex justify-between text-xs text-luxury-text border-t border-luxury-border/10 pt-3">
          <span>Guests:</span>
          <span className="font-medium text-luxury-gold">
            {guests.adults} Adults, {guests.children} Children
          </span>
        </div>

        {/* Price Breakdown */}
        <div className="border-t border-luxury-border/20 pt-4 space-y-2">
          <div className="flex justify-between text-xs text-luxury-textMuted">
            <span>Room Rate (x{nights} nights):</span>
            <span>₹{(room.pricePerNight * nights).toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between text-xs text-luxury-textMuted">
            <span>Taxes & Luxury Resort Fees (18%):</span>
            <span>₹{(room.pricePerNight * nights * 0.18).toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between text-sm text-luxury-text font-serif font-semibold border-t border-luxury-border/10 pt-3">
            <span>Total Amount:</span>
            <span className="text-luxury-gold text-lg">
              ₹{(totalPrice + room.pricePerNight * nights * 0.18).toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>

      {/* Right Column: Checkout Form */}
      <div className="lg:col-span-7 bg-luxury-surface border border-luxury-border/30 p-6 md:p-8 rounded-[2px] shadow-lg">
        <h3 className="font-serif text-2xl text-luxury-text tracking-wide mb-6">
          Payment Details
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Card Name */}
          <div className="space-y-2">
            <label className="text-[10px] tracking-wider text-luxury-gold uppercase font-semibold block">
              Name on Card
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3.5 h-4 w-4 text-luxury-gold/50" />
              <input
                type="text"
                placeholder="Maharaja Man Singh"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className={`w-full bg-luxury-bg/50 border ${
                  errors.cardName ? 'border-red-500' : 'border-luxury-border/50'
                } rounded-[2px] py-3 pl-10 pr-4 text-sm font-light text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors`}
              />
            </div>
            {errors.cardName && (
              <span className="text-red-500 text-xs font-light block">{errors.cardName}</span>
            )}
          </div>

          {/* Card Number */}
          <div className="space-y-2">
            <label className="text-[10px] tracking-wider text-luxury-gold uppercase font-semibold block">
              Card Number
            </label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-3.5 h-4 w-4 text-luxury-gold/50" />
              <input
                type="text"
                placeholder="4111 2222 3333 4444"
                value={cardNumber}
                onChange={handleCardNumberChange}
                className={`w-full bg-luxury-bg/50 border ${
                  errors.cardNumber ? 'border-red-500' : 'border-luxury-border/50'
                } rounded-[2px] py-3 pl-10 pr-4 text-sm font-light text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors`}
              />
            </div>
            {errors.cardNumber && (
              <span className="text-red-500 text-xs font-light block">{errors.cardNumber}</span>
            )}
          </div>

          {/* Expiry & CVV */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] tracking-wider text-luxury-gold uppercase font-semibold block">
                Expiry Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 h-4 w-4 text-luxury-gold/50" />
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={cardExpiry}
                  onChange={handleExpiryChange}
                  className={`w-full bg-luxury-bg/50 border ${
                    errors.cardExpiry ? 'border-red-500' : 'border-luxury-border/50'
                  } rounded-[2px] py-3 pl-10 pr-4 text-sm font-light text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors`}
                />
              </div>
              {errors.cardExpiry && (
                <span className="text-red-500 text-xs font-light block">{errors.cardExpiry}</span>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-[10px] tracking-wider text-luxury-gold uppercase font-semibold block">
                CVV
              </label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-3.5 h-4 w-4 text-luxury-gold/50" />
                <input
                  type="password"
                  placeholder="•••"
                  value={cardCvv}
                  onChange={handleCvvChange}
                  className={`w-full bg-luxury-bg/50 border ${
                    errors.cardCvv ? 'border-red-500' : 'border-luxury-border/50'
                  } rounded-[2px] py-3 pl-10 pr-4 text-sm font-light text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors`}
                />
              </div>
              {errors.cardCvv && (
                <span className="text-red-500 text-xs font-light block">{errors.cardCvv}</span>
              )}
            </div>
          </div>

          {/* Secure Note */}
          <div className="flex items-center space-x-2.5 p-3.5 bg-luxury-gold/5 border border-luxury-gold/10 rounded-[2px] text-xs text-luxury-gold/80 font-sans font-light">
            <ShieldAlert className="h-4 w-4 shrink-0 text-luxury-gold" />
            <span>
              Secure 256-bit SSL encrypted connection. Your data remains fully confidential.
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4 pt-4">
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-4 text-xs font-bold tracking-widest text-luxury-textMuted hover:text-luxury-text uppercase transition-colors"
            >
              Back
            </button>
            <button
              type="submit"
              className="flex-1 bg-luxury-gold hover:bg-luxury-goldHover text-black text-xs font-bold tracking-widest uppercase py-4 rounded-[2px] transition-all duration-300 hover:shadow-[0_0_15px_rgba(197,160,89,0.3)]"
            >
              Pay & Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PaymentScreen;
