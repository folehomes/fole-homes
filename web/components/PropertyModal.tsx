'use client';

import { Listing } from '@/shared/listings';
import { X, Heart, Phone, MapPin, Calendar, Square } from 'lucide-react';
import { formatPrice, formatRelativeDate } from '@/lib/utils';

interface Props {
  listing: Listing | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onContact: (listing: Listing) => void;
}

export default function PropertyModal({ listing, isSaved, onClose, onToggleSave, onContact }: Props) {
  if (!listing) return null;

  const priceText = listing.listingType === 'rent' 
    ? `${formatPrice(listing.price)} / muaj` 
    : formatPrice(listing.price);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div 
        className="modal bg-white rounded-3xl max-w-4xl w-full max-h-[95vh] overflow-auto shadow-2xl" 
        onClick={e => e.stopPropagation()}
      >
        {/* Header / Gallery */}
        <div className="relative">
          <div className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide">
            {listing.images.map((url, idx) => (
              <img 
                key={idx} 
                src={url} 
                alt={`${listing.title} ${idx}`} 
                className="w-full flex-none snap-center aspect-video object-cover" 
              />
            ))}
          </div>

          <button onClick={onClose} className="absolute top-4 right-4 bg-white p-2 rounded-2xl shadow">
            <X className="w-5 h-5" />
          </button>

          <button 
            onClick={() => onToggleSave(listing.id)}
            className="absolute top-4 right-16 bg-white p-2 rounded-2xl shadow"
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>

          <div className="absolute bottom-4 left-4 bg-white/95 px-4 py-1 rounded-2xl font-semibold text-lg shadow">
            {priceText}
          </div>
        </div>

        <div className="p-6 md:p-8 grid md:grid-cols-5 gap-8">
          <div className="md:col-span-3">
            <div className="uppercase text-xs tracking-[1.5px] font-semibold text-brand mb-1">
              {listing.listingType === 'sale' ? 'SHITET' : 'ME QIRA'} · {listing.propertyType.toUpperCase()}
            </div>
            <h1 className="text-3xl font-semibold tracking-tighter leading-tight">{listing.title}</h1>
            <div className="flex items-center gap-2 text-slate-600 mt-1">
              <MapPin className="w-4 h-4" /> {listing.location.area}, {listing.location.city}, {listing.location.country}
            </div>

            <div className="flex gap-4 mt-5">
              <div className="bg-slate-100 px-4 py-2 rounded-2xl text-sm flex items-center gap-1">
                <Square className="w-4 h-4" /> {listing.size} m²
              </div>
              <div className="bg-slate-100 px-4 py-2 rounded-2xl text-sm">{listing.bedrooms} dhoma gjumi</div>
              <div className="bg-slate-100 px-4 py-2 rounded-2xl text-sm">{listing.bathrooms} banjo</div>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold mb-2">Përshkrimi</h3>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                {listing.description}
              </p>
              <p className="text-sm mt-2 text-slate-500">{listing.descriptionEn}</p>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold mb-3">Veçori</h3>
              <div className="flex flex-wrap gap-2">
                {listing.features.map(f => (
                  <span key={f} className="text-sm bg-slate-100 px-3 py-1 rounded-2xl">{f}</span>
                ))}
              </div>
            </div>

            {/* Mini Map simulation */}
            <div className="mt-8">
              <h3 className="font-semibold mb-3">Vendndodhja</h3>
              <div className="h-64 bg-slate-100 rounded-3xl overflow-hidden relative border border-slate-200">
                <div className="absolute inset-0 flex items-center justify-center text-sm text-slate-500">
                  <div className="text-center">
                    <div className="font-medium text-slate-700 mb-1">Hartë interaktive</div>
                    <div>{listing.lat.toFixed(4)}, {listing.lng.toFixed(4)}</div>
                    <div className="text-xs mt-2 text-brand">Leaflet / MapKit në iOS</div>
                  </div>
                </div>
                {/* Simple pin */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-6 h-6 bg-brand rounded-full ring-4 ring-brand/30 flex items-center justify-center">
                    <MapPin className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="md:col-span-2 space-y-5">
            <div className="rounded-3xl border p-5">
              <div className="text-sm text-slate-500 mb-1">Agjenti</div>
              <div className="font-semibold text-xl">{listing.agent.name}</div>
              <div className="text-sm text-slate-500">{listing.agent.agency}</div>

              <button 
                onClick={() => onContact(listing)}
                className="mt-4 w-full flex justify-center items-center gap-2 bg-slate-900 hover:bg-black transition text-white rounded-2xl py-3 text-sm font-medium"
              >
                <Phone className="w-4 h-4" /> Kontakt telefon / WhatsApp
              </button>
              <button 
                onClick={() => onContact(listing)}
                className="mt-2 w-full flex justify-center items-center gap-2 border border-slate-200 hover:bg-slate-50 rounded-2xl py-3 text-sm font-medium"
              >
                Dërgo mesazh
              </button>
            </div>

            <div className="rounded-3xl border p-5 text-sm space-y-3 text-slate-600">
              <div className="flex justify-between"><span>Data e postimit</span> <span>{formatRelativeDate(listing.postedAt)}</span></div>
              <div className="flex justify-between"><span>Referenca</span> <span className="font-mono text-xs">{listing.id}</span></div>
              <div className="flex justify-between"><span>Sipërfaqja</span> <span>{listing.size} m²</span></div>
              <div className="flex justify-between"><span>Price per m²</span> <span>{formatPrice(Math.round(listing.price / Math.max(1, listing.size)))}</span></div>
            </div>

            <button 
              onClick={() => onToggleSave(listing.id)} 
              className="w-full py-3 border flex items-center justify-center gap-2 rounded-3xl text-sm hover:bg-slate-50"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
              {isSaved ? 'Hiq nga të ruajturat' : 'Ruaj këtë pronë'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
