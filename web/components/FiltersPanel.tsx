'use client';

import { useState } from 'react';
import { allCities, propertyTypeLabels } from '@/shared/listings';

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

interface Props {
  filters: Filters;
  setFilters: (f: Filters) => void;
  resultsCount: number;
}

const propertyTypes = ['apartment', 'house', 'villa', 'land', 'commercial'] as const;

export default function FiltersPanel({ filters, setFilters, resultsCount }: Props) {
  const toggleCity = (city: string) => {
    const next = filters.cities.includes(city)
      ? filters.cities.filter(c => c !== city)
      : [...filters.cities, city];
    setFilters({ ...filters, cities: next });
  };

  const toggleType = (type: string) => {
    const next = filters.types.includes(type)
      ? filters.types.filter(t => t !== type)
      : [...filters.types, type];
    setFilters({ ...filters, types: next });
  };

  const toggleListingType = (lt: 'sale' | 'rent') => {
    const next = filters.listingTypes.includes(lt)
      ? filters.listingTypes.filter(x => x !== lt)
      : [...filters.listingTypes, lt];
    setFilters({ ...filters, listingTypes: next });
  };

  const reset = () => {
    setFilters({
      search: '',
      cities: [],
      types: [],
      listingTypes: [],
      minPrice: 0,
      maxPrice: 1000000,
      minBeds: 0,
      maxBeds: 10,
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sticky top-20">
      <div className="flex items-center justify-between mb-4">
        <div className="font-semibold text-lg">Filters</div>
        <button onClick={reset} className="text-sm text-brand hover:underline">Clear</button>
      </div>

      <div className="filter-section">
        <div className="text-sm font-medium mb-2">Search</div>
        <input
          type="text"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          placeholder="City, neighborhood, keyword..."
          className="w-full rounded-2xl border border-slate-200 px-4 py-2.5 text-sm placeholder:text-slate-400 focus:outline-none focus:border-brand"
        />
      </div>

      <div className="filter-section">
        <div className="text-sm font-medium mb-2">Listing type</div>
        <div className="flex gap-2">
          {(['sale', 'rent'] as const).map(lt => (
            <button 
              key={lt}
              onClick={() => toggleListingType(lt)}
              className={`flex-1 py-2 text-sm rounded-2xl border transition ${filters.listingTypes.includes(lt) ? 'bg-brand text-white border-brand' : 'border-slate-200 hover:bg-slate-50'}`}
            >
              {lt === 'sale' ? 'For sale' : 'For rent'}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <div className="text-sm font-medium mb-2">Cities ({filters.cities.length} selected)</div>
        <div className="grid grid-cols-2 gap-2 max-h-56 overflow-auto pr-1">
          {allCities.map(city => (
            <label key={city} className="flex items-center gap-2 text-sm cursor-pointer">
              <input 
                type="checkbox" 
                checked={filters.cities.includes(city)}
                onChange={() => toggleCity(city)} 
                className="accent-brand" 
              />
              {city}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <div className="text-sm font-medium mb-2">Property type</div>
        <div className="space-y-2">
          {propertyTypes.map(pt => (
            <label key={pt} className="flex items-center gap-2 text-sm cursor-pointer">
              <input 
                type="checkbox" 
                checked={filters.types.includes(pt)}
                onChange={() => toggleType(pt)} 
                className="accent-brand" 
              />
              {propertyTypeLabels[pt]}
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <div className="text-sm font-medium mb-2">Price (€)</div>
        <div className="flex gap-3">
          <input 
            type="number" 
            placeholder="Min" 
            value={filters.minPrice || ''} 
            onChange={e => setFilters({ ...filters, minPrice: Number(e.target.value) || 0 })} 
            className="w-1/2 border border-slate-200 rounded-2xl px-3 py-2 text-sm" 
          />
          <input 
            type="number" 
            placeholder="Max" 
            value={filters.maxPrice === 1000000 ? '' : filters.maxPrice} 
            onChange={e => setFilters({ ...filters, maxPrice: Number(e.target.value) || 1000000 })} 
            className="w-1/2 border border-slate-200 rounded-2xl px-3 py-2 text-sm" 
          />
        </div>
      </div>

      <div className="filter-section">
        <div className="text-sm font-medium mb-2">Bedrooms</div>
        <div className="flex gap-3">
          <select 
            value={filters.minBeds} 
            onChange={e => setFilters({ ...filters, minBeds: Number(e.target.value) })}
            className="border border-slate-200 rounded-2xl px-3 py-2 text-sm flex-1"
          >
            <option value={0}>Çdo</option>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}+</option>)}
          </select>
          <span className="self-center text-sm text-slate-400">deri</span>
          <select 
            value={filters.maxBeds} 
            onChange={e => setFilters({ ...filters, maxBeds: Number(e.target.value) })}
            className="border border-slate-200 rounded-2xl px-3 py-2 text-sm flex-1"
          >
            <option value={10}>Çdo</option>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>

      <div className="pt-3 text-xs text-slate-500">
        {resultsCount} homes found
      </div>
    </div>
  );
}
