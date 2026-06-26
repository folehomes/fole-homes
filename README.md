# Fole Homes

**Fole Homes** — The leading real estate platform for Albania and Kosovo.

Inspired by the clean, powerful experience of Rightmove, Fole Homes brings modern search, beautiful listings, and local market focus to buyers, renters, and sellers in Shqipëri and Kosovë.

## Platform

- **Web**: Modern Next.js website (Fole Homes)
- **iOS**: Native SwiftUI app

## Features (MVP)

### Web & iOS
- Browse hundreds of verified listings (sale & rent)
- Powerful filters: location (Albania + Kosovo cities), price, beds, baths, size, property type
- Keyword search across title and description
- Sort by newest, price low-high, price high-low
- Beautiful property cards and full detail views
- Interactive map search
- Save / favorite listings (persisted)
- "List your property" — add new listings (demo, local state)
- Contact agent flow
- Fully responsive + native feel

### Albania & Kosovo focus
- Cities: Tirana, Durrës, Vlorë, Shkodër, Sarandë, Prishtina, Prizren, Pejë, Gjilan, Mitrovicë + more
- Content primarily in Albanian with English support
- Realistic local pricing in € (common in both markets)
- Local agent names and areas

## Project Structure

```
fole-homes/
├── README.md
├── shared/               # Shared mock data + types
│   └── listings.ts       # (also usable as JSON)
├── web/                  # Next.js 14+ website
│   ├── app/
│   ├── components/
│   └── ...
└── ios/                  # SwiftUI iOS app (Fole)
    ├── Fole/
    ├── README.md
    └── ...
```

## Getting Started

### Web (Next.js)

1. Install Node.js (18+) if not present:
   - Download from https://nodejs.org or `brew install node`

2. In `/web`:
   ```bash
   npm install
   npm run dev
   ```

3. Open http://localhost:3000

### iOS App

1. Open Xcode (15.4+ recommended)
2. File > Open > select `ios/Fole/Fole.xcodeproj` (create project if only sources provided)
3. Select iPhone simulator and run (⌘R)

See [ios/README.md](./ios/README.md) for full setup details.

## Deploying to Production

### Website (Vercel)

A `vercel.json` config file is already set up at the root.

**Recommended steps:**

1. Push the project to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the `fole-homes` repo
4. Vercel will use `rootDirectory: "web"` from the config
5. Deploy

Or use the CLI:
```bash
npm install -g vercel
vercel
```

After deploying, you can add a custom domain like `fole.homes` in the Vercel dashboard.

### iOS App

See the full guide in [ios/README.md](./ios/README.md) and the "How to publish" instructions.

## Production Notes

- Currently uses mock data + localStorage (perfect for MVP/demo)
- Images served from picsum.photos (works in production)
- When you're ready for real data, connect Supabase, Firebase, or a custom backend
- The vercel.json includes basic security headers

See [QUICKSTART.md](./QUICKSTART.md) for more details.

## Tech Stack

**Web**
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Leaflet (maps)
- Lucide icons

**iOS**
- SwiftUI
- MapKit
- SwiftData (favorites persistence)
- iOS 17+

## Next Steps (Production)

- Backend (Supabase / Firebase / custom Node API)
- Real image uploads + property management
- User auth + agent dashboards
- Advanced search / saved searches + alerts
- Albanian + English full i18n
- Admin verification of listings

Built for the Albanian and Kosovar markets ❤️

Fole Homes
