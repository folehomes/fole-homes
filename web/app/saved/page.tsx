'use client';

import { useEffect, useState } from 'react';
import { listings, Listing } from '@/shared/listings';
import ListingCard from '@/components/ListingCard';
import PropertyModal from '@/components/PropertyModal';

export default function SavedPage() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [selected, setSelected] = useState<Listing | null>(null);

  useEffect(() => {
    const ids = JSON.parse(localStorage.getItem('fole_saved') || '[]');
    setSavedIds(ids);
  }, []);

  const savedListings = listings.filter(l => savedIds.includes(l.id));

  const toggleSave = (id: string) => {
    const next = savedIds.filter(x => x !== id);
    setSavedIds(next);
    localStorage.setItem('fole_saved', JSON.stringify(next));
  };

  const handleContact = (listing: Listing) => {
    const phone = listing.agent.phone.replace(/\s+/g, '');
    window.open(`https://wa.me/${phone.replace('+', '')}?text=Përshëndetje,%20jam%20i%20interesuar%20për%20${encodeURIComponent(listing.title)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-semibold tracking-tighter">Saved homes</h1>
        <p className="text-slate-500">Quickly return to homes you loved</p>
      </div>

      {savedListings.length === 0 ? (
        <div className="text-center py-20 border border-dashed rounded-3xl">
          <div className="text-lg text-slate-500">You haven&apos;t saved any homes yet.</div>
          <a href="/search" className="mt-4 inline-block text-brand underline">Browse homes</a>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedListings.map(l => (
            <ListingCard
              key={l.id}
              listing={l}
              isSaved={true}
              onToggleSave={toggleSave}
              onClick={setSelected}
            />
          ))}
        </div>
      )}

      <PropertyModal
        listing={selected}
        isSaved={!!selected && savedIds.includes(selected.id)}
        onClose={() => setSelected(null)}
        onToggleSave={toggleSave}
        onContact={handleContact}
      />
    </div>
  );
}
