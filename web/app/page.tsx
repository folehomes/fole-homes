'use client';

import Link from 'next/link';
import { listings } from '@/shared/listings';
import ListingCard from '@/components/ListingCard';
import { useState } from 'react';

export default function Home() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const featured = listings.slice(0, 6);

  const toggleSave = (id: string) => {
    setSavedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-950 text-white">
        <div className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
          <div className="inline-block px-4 py-1 rounded-3xl bg-white/10 text-sm mb-4">Shqipëri &amp; Kosovë</div>
          <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter leading-none">
            Find your<br />dream home.
          </h1>
          <p className="mt-4 text-xl text-white/80 max-w-lg mx-auto">
            Thousands of homes for sale and rent across Albania &amp; Kosovo.
          </p>

          <div className="mt-10">
            <Link 
              href="/search" 
              className="inline-block bg-white hover:bg-slate-100 active:bg-white text-slate-950 font-medium px-10 py-4 rounded-3xl text-lg transition"
            >
              Browse homes
            </Link>
            <div className="mt-3 text-sm text-white/50">or <Link href="/sell" className="underline hover:text-white">list your home</Link></div>
          </div>

          {/* Mini search bar */}
          <div className="mt-8 max-w-lg mx-auto">
            <Link href="/search" className="block">
              <div className="bg-white/95 text-slate-950 flex items-center gap-3 px-6 py-4 rounded-3xl text-left shadow-xl">
                <span className="text-xl">🔎</span>
                <span className="text-slate-600">Search by city, price or type...</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Popular areas */}
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="flex justify-between items-end mb-5">
          <div>
            <div className="uppercase tracking-widest text-xs font-semibold text-brand">Zona të kërkuara</div>
            <div className="text-2xl font-semibold tracking-tight">Shfleto sipas qytetit</div>
          </div>
          <Link href="/search" className="text-sm font-medium text-brand">Shiko të gjitha →</Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {['Tirana', 'Prishtina', 'Durrës', 'Vlorë', 'Prizren', 'Sarandë'].map(city => (
            <Link 
              key={city} 
              href={`/search?city=${encodeURIComponent(city)}`}
              className="rounded-3xl border border-slate-200 bg-white px-5 py-5 hover:border-brand group"
            >
              <div className="font-medium group-hover:text-brand">{city}</div>
              <div className="text-xs text-slate-500">Browse homes</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-center justify-between mb-5">
          <div className="text-2xl font-semibold tracking-tight">Featured homes</div>
          <Link href="/search" className="text-sm font-medium text-brand">Shiko të gjitha →</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map(l => (
            <ListingCard 
              key={l.id} 
              listing={l} 
              isSaved={savedIds.includes(l.id)} 
              onToggleSave={toggleSave} 
              onClick={(listing) => window.location.href = `/search#${listing.id}`} 
            />
          ))}
        </div>
      </div>

      {/* Trust / CTA */}
      <div className="bg-white border-y">
        <div className="max-w-4xl mx-auto px-6 py-14 text-center">
          <div className="text-3xl font-semibold tracking-tight">Trusted homes. Real agents.</div>
          <p className="mt-3 text-slate-600 max-w-md mx-auto">
            Every home is verified. Local agents. A clean experience built for Albania &amp; Kosovo.
          </p>
          <Link href="/sell" className="mt-8 inline-block bg-brand text-white px-8 py-3 rounded-2xl font-medium">List your home</Link>
        </div>
      </div>
    </div>
  );
}
