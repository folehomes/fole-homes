'use client';

import { useState, useMemo } from 'react';
import { listings, Listing } from '@/shared/listings';
import ListingCard from '@/components/ListingCard';
import FiltersPanel from '@/components/FiltersPanel';
import PropertyModal from '@/components/PropertyModal';
import { matchesFilters } from '@/lib/utils';
import { ArrowUpDown } from 'lucide-react';

type Sort = 'newest' | 'price-low' | 'price-high';

interface Filters {
  search: string;
  cities: string[];
  types: string[];
  listingTypes: ('sale' | 'rent')[];
  minPrice: number;
  maxPrice: number;
  minBeds: number;
  maxBeds: number;
}

export default function SearchPage() {
  const [filters, setFilters] = useState<Filters>({
    search: '',
    cities: [],
    types: [],
    listingTypes: [],
    minPrice: 0,
    maxPrice: 1000000,
    minBeds: 0,
    maxBeds: 10,
  });

  const [sort, setSort] = useState<Sort>('newest');
  const [selected, setSelected] = useState<Listing | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    return JSON.parse(localStorage.getItem('fole_saved') || '[]');
  });

  const filtered = useMemo(() => {
    let res = listings.filter(l => matchesFilters(l, filters));

    res.sort((a, b) => {
      if (sort === 'newest') {
        return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
      }
      if (sort === 'price-low') return a.price - b.price;
      return b.price - a.price;
    });

    return res;
  }, [filters, sort]);

  const toggleSave = (id: string) => {
    let next: string[];
    if (savedIds.includes(id)) {
      next = savedIds.filter(s => s !== id);
    } else {
      next = [...savedIds, id];
    }
    setSavedIds(next);
    localStorage.setItem('fole_saved', JSON.stringify(next));
  };

  const handleContact = (listing: Listing) => {
    const phone = listing.agent.phone.replace(/\s+/g, '');
    alert(`Hapni WhatsApp ose thirrni: ${listing.agent.phone}\n\nPronë: ${listing.title}\nAgjenti: ${listing.agent.name}`);
    // In real app this would open wa.me link
    window.open(`https://wa.me/${phone.replace('+', '')}?text=Përshëndetje,%20jam%20i%20interesuar%20për%20${encodeURIComponent(listing.title)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h1 className="text-4xl font-semibold tracking-tighter">Browse homes</h1>
          <p className="text-slate-500 mt-1">Albania &amp; Kosovo — {listings.length} homes</p>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <ArrowUpDown className="w-4 h-4 text-slate-400" />
          <select 
            value={sort} 
            onChange={(e) => setSort(e.target.value as Sort)}
            className="border border-slate-200 bg-white rounded-2xl px-3 py-1.5 text-sm"
          >
            <option value="newest">Më të rejat</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Filters */}
        <div className="lg:col-span-3">
          <FiltersPanel 
            filters={filters} 
            setFilters={setFilters} 
            resultsCount={filtered.length} 
          />
        </div>

        {/* Results */}
        <div className="lg:col-span-9">
          {filtered.length === 0 && (
            <div className="text-center py-20 text-slate-500">Nuk u gjet asnjë pronë me këto filtra.</div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map(listing => (
              <ListingCard
                key={listing.id}
                listing={listing}
                isSaved={savedIds.includes(listing.id)}
                onToggleSave={toggleSave}
                onClick={setSelected}
              />
            ))}
          </div>
        </div>
      </div>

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
