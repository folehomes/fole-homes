'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Plus, Search, User } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const navLink = (href: string, label: string, icon?: React.ReactNode) => {
    const active = pathname === href;
    return (
      <Link 
        href={href} 
        className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-colors
          ${active ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
      >
        {icon}
        {label}
      </Link>
    );
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-brand flex items-center justify-center">
              <span className="text-white font-bold text-xl tracking-tighter">F</span>
            </div>
            <div>
              <div className="font-semibold tracking-tight text-xl">Fole</div>
              <div className="text-[10px] text-slate-500 -mt-1">Shqipëri &amp; Kosovë</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLink('/search', 'Browse', <Search className="w-4 h-4" />)}
            {navLink('/sell', 'Sell / Rent', <Plus className="w-4 h-4" />)}
            {navLink('/saved', 'Të ruajturat', <Heart className="w-4 h-4" />)}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link 
            href="/sell" 
            className="hidden sm:flex items-center gap-2 bg-brand hover:bg-brand-dark transition-colors text-white px-5 py-2 rounded-2xl text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            List home
          </Link>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-slate-200 hover:bg-slate-50 rounded-2xl">
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">Hyr</span>
          </button>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t z-50 flex justify-around py-2 text-xs">
        <Link href="/search" className="flex flex-col items-center text-slate-600">
          <Search className="w-5 h-5" />
          <span>Browse</span>
        </Link>
        <Link href="/sell" className="flex flex-col items-center text-slate-600">
          <Plus className="w-5 h-5" />
          <span>List</span>
        </Link>
        <Link href="/saved" className="flex flex-col items-center text-slate-600">
          <Heart className="w-5 h-5" />
          <span>Saved</span>
        </Link>
      </div>
    </nav>
  );
}
