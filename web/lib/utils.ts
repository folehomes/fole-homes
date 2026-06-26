import { Listing } from '../shared/listings';

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
  }).format(price);
}

export function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diff === 0) return 'Sot';
  if (diff === 1) return 'Dje';
  if (diff < 7) return `${diff} ditë më parë`;
  return date.toLocaleDateString('sq-AL', { month: 'short', day: 'numeric' });
}

export function matchesFilters(
  listing: Listing, 
  filters: {
    search: string;
    cities: string[];
    types: string[];
    listingTypes: ('sale' | 'rent')[];
    minPrice: number;
    maxPrice: number;
    minBeds: number;
    maxBeds: number;
  }
): boolean {
  const s = filters.search.toLowerCase().trim();
  if (s) {
    const haystack = `${listing.title} ${listing.titleEn} ${listing.description} ${listing.descriptionEn} ${listing.location.city} ${listing.location.area}`.toLowerCase();
    if (!haystack.includes(s)) return false;
  }
  if (filters.cities.length && !filters.cities.includes(listing.location.city)) return false;
  if (filters.types.length && !filters.types.includes(listing.propertyType)) return false;
  if (filters.listingTypes.length && !filters.listingTypes.includes(listing.listingType)) return false;
  if (listing.price < filters.minPrice || listing.price > filters.maxPrice) return false;
  if (filters.minBeds > 0 && listing.bedrooms < filters.minBeds) return false;
  if (filters.maxBeds < 10 && listing.bedrooms > filters.maxBeds) return false;
  return true;
}
