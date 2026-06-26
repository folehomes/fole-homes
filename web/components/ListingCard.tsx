'use client';

import { Listing } from '@/shared/listings';
import { Heart } from 'lucide-react';
import { formatPrice, formatRelativeDate } from '@/lib/utils';

interface Props {
  listing: Listing;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClick: (listing: Listing) => void;
}

export default function ListingCard({ listing, isSaved, onToggleSave, onClick }: Props) {
  const priceLabel = listing.listingType === 'rent' 
    ? `${formatPrice(listing.price)} / muaj` 
    : formatPrice(listing.price);

  const typeBadge = listing.listingType === 'sale' ? 'For sale' : 'For rent';

  return (
    <div 
      onClick={() => onClick(listing)}
      className="listing-card group bg-white border border-slate-200 rounded-3xl overflow-hidden cursor-pointer flex flex-col"
    >
      <div className="relative">
        <img 
          src={listing.images[0]} 
          alt={listing.title}
          className="w-full aspect-[16/10] object-cover group-hover:scale-[1.015] transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-3 py-1 rounded-2xl text-xs font-semibold text-white shadow ${listing.listingType === 'sale' ? 'bg-emerald-600' : 'bg-blue-600'}`}>
            {typeBadge}
          </span>
          {listing.propertyType === 'villa' && (
            <span className="px-3 py-1 rounded-2xl text-xs font-semibold bg-white/90 text-slate-800 shadow">Vilë</span>
          )}
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); onToggleSave(listing.id); }}
          className="absolute top-3 right-3 bg-white/95 hover:bg-white p-2 rounded-2xl shadow transition-all active:scale-95"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}`} />
        </button>

        <div className="absolute bottom-3 right-3 bg-white/95 px-3 py-1 rounded-2xl text-sm font-semibold shadow rightmove-style">
          {priceLabel}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="font-semibold text-[15px] leading-snug line-clamp-2">{listing.title}</div>
        <div className="text-sm text-slate-500 mt-0.5">{listing.location.area}, {listing.location.city}</div>

        <div className="mt-auto pt-4 flex items-center gap-3 text-sm">
          <div className="flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-2xl">
            {listing.bedrooms > 0 && <span>{listing.bedrooms} dhoma</span>}
            {listing.bedrooms === 0 && <span>Studio</span>}
          </div>
          <div className="text-slate-400">•</div>
          <div className="text-slate-600">{listing.size} m²</div>
          {listing.bathrooms > 0 && (
            <>
              <div className="text-slate-400">•</div>
              <div className="text-slate-600">{listing.bathrooms} banjo</div>
            </>
          )}
        </div>

        <div className="mt-3 flex justify-between items-center text-xs text-slate-500">
          <div>{listing.agent.name} · {listing.agent.agency}</div>
          <div>{formatRelativeDate(listing.postedAt)}</div>
        </div>
      </div>
    </div>
  );
}
