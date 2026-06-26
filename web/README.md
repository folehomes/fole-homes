# Fole Homes — Web (Next.js)

Beautiful Rightmove-inspired real estate platform for Albania & Kosovo.

## Run locally

1. Install Node 18+
2. `cd web`
3. `npm install`
4. `npm run dev`
5. Open http://localhost:3000

## Features implemented

- Homepage hero + featured listings + city quick links
- Full search + filters (multi city, price, bedrooms, types, sale/rent)
- Listing cards with image, price badge, quick specs
- Detailed property modal with gallery, features, agent, save button
- Saved listings persisted via localStorage
- "Sell / List property" form that creates local listings
- Contact agent opens WhatsApp with prefilled text
- Fully responsive + mobile bottom navigation

## Adding a real map

Uncomment and install leaflet in future:
```
npm install leaflet react-leaflet
npm install -D @types/leaflet
```

## Deploy to Vercel

A `vercel.json` is already included at the project root for easy deployment.

### Fastest way (recommended)

1. Push your project to GitHub
2. Go to [vercel.com](https://vercel.com/new)
3. Import your repository
4. Set **Root Directory** to `web` (or let Vercel auto-detect)
5. Click Deploy

### Using Vercel CLI (from project root)

```bash
npm install -g vercel
vercel
```

Vercel will automatically use the configuration in the root `vercel.json`.

For a production deployment:
```bash
vercel --prod
```

### Custom Domain

After deploying:
- Go to your project on Vercel → Settings → Domains
- Add your domain (e.g. `fole.homes`)
- Vercel automatically provides HTTPS

This is ready for connecting to a real backend (listings API + auth).
