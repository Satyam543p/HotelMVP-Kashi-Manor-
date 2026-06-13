import React from 'react';
import { Users, ArrowRight } from 'lucide-react';

function RoomCard({ room, onViewDetails }) {
  const { name, tagline, pricePerNight, images, maxGuests } = room;
  const heroImage = images[0];

  return (
    <div className="room-card group relative flex flex-col bg-luxury-surface border border-luxury-border/30 rounded-[2px] overflow-hidden transition-all duration-500 hover:border-luxury-gold/40 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)]">
      {/* Room Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <img
          src={heroImage}
          alt={name}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Price Tag Overlay */}
        <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1.5 border border-luxury-border/30 rounded-[2px]">
          <span className="text-[10px] uppercase tracking-widest text-luxury-textMuted block">From</span>
          <span className="font-serif text-lg font-bold text-luxury-gold">
            ₹{pricePerNight.toLocaleString('en-IN')}
            <span className="text-xs font-normal text-luxury-textMuted font-sans"> / night</span>
          </span>
        </div>
      </div>

      {/* Room Details Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase font-medium">
            {tagline}
          </span>
          <div className="flex items-center space-x-1.5 text-luxury-textMuted text-xs">
            <Users className="h-3.5 w-3.5 text-luxury-gold/75" />
            <span>Max {maxGuests} Guests</span>
          </div>
        </div>

        <h3 className="font-serif text-2xl font-light text-luxury-text mb-3 tracking-wide group-hover:text-luxury-gold transition-colors duration-300">
          {name}
        </h3>

        <p className="font-sans text-xs font-light text-luxury-textMuted leading-relaxed line-clamp-3 mb-6">
          {room.description}
        </p>

        {/* View Details CTA */}
        <div className="mt-auto pt-4 border-t border-luxury-border/20">
          <button
            onClick={() => onViewDetails(room.id)}
            className="w-full flex items-center justify-center space-x-2 border border-luxury-border/50 bg-transparent py-3 text-xs font-semibold tracking-widest text-luxury-text uppercase transition-all duration-300 group-hover:border-luxury-gold group-hover:bg-luxury-gold group-hover:text-black"
          >
            <span>Explore Suite Details</span>
            <ArrowRight className="h-3 w-3 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoomCard;
