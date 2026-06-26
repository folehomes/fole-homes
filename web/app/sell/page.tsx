'use client';

import { useState } from 'react';
import { Listing, listings as initialListings } from '@/shared/listings';

export default function SellPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    title: '',
    titleEn: '',
    price: '',
    listingType: 'sale' as 'sale' | 'rent',
    propertyType: 'apartment' as 'apartment' | 'house' | 'villa' | 'land' | 'commercial',
    city: 'Tirana',
    area: '',
    bedrooms: '2',
    bathrooms: '1',
    size: '',
    description: '',
    name: '',
    phone: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // In real app: send to API. Here we simulate by storing in localStorage
    const newListing: Partial<Listing> = {
      id: 'user-' + Date.now(),
      title: form.title || 'New home',
      titleEn: form.titleEn || 'New Property',
      price: Number(form.price) || 100000,
      listingType: form.listingType,
      propertyType: form.propertyType,
      location: { city: form.city, area: form.area || 'Qendër', country: form.city === 'Prishtina' || form.city === 'Prizren' || form.city === 'Pejë' ? 'Kosovo' : 'Albania' },
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      size: Number(form.size) || 80,
      description: form.description || 'Përshkrim i plotë do të shtohet.',
      descriptionEn: form.description,
      features: ['E re'],
      images: ['https://picsum.photos/id/160/1200/800'],
      agent: { name: form.name || 'Ju', phone: form.phone || '+355 69 000 0000' },
      postedAt: new Date().toISOString(),
      lat: 41.32,
      lng: 19.81,
    };

    const existing = JSON.parse(localStorage.getItem('fole_user_listings') || '[]');
    localStorage.setItem('fole_user_listings', JSON.stringify([newListing, ...existing]));

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      // Reset form
      setForm({
        ...form, title: '', titleEn: '', price: '', area: '', size: '', description: '', name: '', phone: ''
      });
    }, 1600);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-semibold tracking-tighter mb-2">List your home</h1>
      <p className="text-slate-500 mb-8">Fill out the form below. It will appear on the site instantly (demo).</p>

      {submitted && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-2xl mb-8">
          Thank you! Your home was published successfully. Check in search.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Titulli (Shqip)</label>
            <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="mt-1 w-full rounded-2xl border px-4 py-2.5" placeholder="Apartament 2+1 në Bllok" />
          </div>
          <div>
            <label className="text-sm font-medium">Titulli (English)</label>
            <input value={form.titleEn} onChange={e => setForm({ ...form, titleEn: e.target.value })} className="mt-1 w-full rounded-2xl border px-4 py-2.5" placeholder="2+1 Apartment in Blloku" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="text-sm font-medium">Lloji</label>
            <select value={form.listingType} onChange={e => setForm({ ...form, listingType: e.target.value as any })} className="mt-1 w-full rounded-2xl border px-4 py-2.5">
              <option value="sale">For sale</option>
              <option value="rent">For rent</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Lloji i pronës</label>
            <select value={form.propertyType} onChange={e => setForm({ ...form, propertyType: e.target.value as any })} className="mt-1 w-full rounded-2xl border px-4 py-2.5">
              <option value="apartment">Apartament</option>
              <option value="house">Shtëpi</option>
              <option value="villa">Vilë</option>
              <option value="land">Tokë</option>
              <option value="commercial">Komercial</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Qyteti</label>
            <select value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} className="mt-1 w-full rounded-2xl border px-4 py-2.5">
              <option>Tirana</option><option>Durrës</option><option>Vlorë</option><option>Sarandë</option><option>Shkodër</option>
              <option>Prishtina</option><option>Prizren</option><option>Pejë</option><option>Gjilan</option><option>Mitrovicë</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Lagjja / Zona</label>
            <input value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} className="mt-1 w-full rounded-2xl border px-4 py-2.5" placeholder="Blloku, Qendër..." />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium">Çmimi (€)</label>
            <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required className="mt-1 w-full rounded-2xl border px-4 py-2.5" placeholder="165000" />
          </div>
          <div>
            <label className="text-sm font-medium">Dhoma gjumi</label>
            <input type="number" value={form.bedrooms} onChange={e => setForm({ ...form, bedrooms: e.target.value })} className="mt-1 w-full rounded-2xl border px-4 py-2.5" />
          </div>
          <div>
            <label className="text-sm font-medium">Banjo</label>
            <input type="number" value={form.bathrooms} onChange={e => setForm({ ...form, bathrooms: e.target.value })} className="mt-1 w-full rounded-2xl border px-4 py-2.5" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium">Sipërfaqja (m²)</label>
            <input type="number" value={form.size} onChange={e => setForm({ ...form, size: e.target.value })} required className="mt-1 w-full rounded-2xl border px-4 py-2.5" />
          </div>
          <div></div>
        </div>

        <div>
          <label className="text-sm font-medium">Përshkrimi</label>
          <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="mt-1 w-full rounded-3xl border px-4 py-3 h-28" placeholder="Përshkrimi i pronës..." />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="text-sm font-medium">Emri juaj</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded-2xl border px-4 py-2.5" placeholder="Arben Hoxha" />
          </div>
          <div>
            <label className="text-sm font-medium">Telefon / WhatsApp</label>
            <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="mt-1 w-full rounded-2xl border px-4 py-2.5" placeholder="+355 69 123 4567" />
          </div>
        </div>

        <button type="submit" className="w-full bg-brand hover:bg-brand-dark text-white font-medium py-4 rounded-3xl text-lg mt-2">
          Publish home
        </button>
        <p className="text-center text-xs text-slate-500">This is a demo. Your listing is saved locally in your browser.</p>
      </form>
    </div>
  );
}
