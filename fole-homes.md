# Fole Homes Platform

**Name**: Fole Homes  
**Markets**: Albania + Kosovo  
**Inspiration**: Rightmove.co.uk (clean powerful UX) — not a copy

## What was built

### Web — Next.js (ready to run)
- Professional homepage with hero
- Full-featured search page with advanced filters:
  - Cities (multi)
  - Sale / Rent
  - Property types
  - Price range + bedrooms
  - Sort
- Beautiful property cards (Rightmove style)
- Rich detail modal (gallery, description, features, agent, mini map)
- Save / unsave (localStorage)
- "List your property" form (posts locally)
- Fully responsive + mobile nav

### iOS — SwiftUI native
- Tab bar: Explore • Search • Map • Saved • Profile
- Property cards + filter sheet
- Full detail screen with image carousel + MapKit
- Favorites using SwiftData
- Add listing flow
- Contact agent with phone / WhatsApp

### Data
- 15 realistic listings
- Albanian cities + Kosovo cities
- Titles and descriptions primarily in Albanian
- Prices in EUR
- Proper coordinates for each city/area

## Files

fole-homes/
├── shared/
├── web/          (Next.js 14 + TS + Tailwind)
├── ios/          (SwiftUI source files)
├── README.md
└── QUICKSTART.md

## To run

**Web**:
```bash
cd web
npm install
npm run dev
```

**iOS**:
- Create Xcode project → copy files from ios/Fole
- Run

## Future
- Backend + auth
- Real image hosting
- Agent portal + verification
- Notifications + saved searches

This is a complete foundation for a production-grade real estate marketplace focused on the Albanian & Kosovar markets.
