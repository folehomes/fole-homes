# Fole Homes — Quick Start

## Web (Next.js)

```bash
cd web
npm install
npm run dev
```

Open http://localhost:3000

## iOS (SwiftUI)

1. Install the latest Xcode
2. Create a new iOS App project named "Fole"
3. Copy every file from `ios/Fole/` into the project
4. Run on simulator

Both platforms share similar realistic Albanian + Kosovo listings.

## Key flows ready

- Powerful search & filters
- Save listings (local)
- View details + map
- Add new listings
- Contact via WhatsApp/phone

## Deploying

### Website
- A `vercel.json` is already configured at the root.
- Easiest: Push to GitHub → import on [vercel.com](https://vercel.com)
- Or run `vercel` from the project root.

### iOS App
- Create Xcode project → copy files from `ios/Fole/`
- Archive → upload to App Store Connect for TestFlight or release.

## Next steps for production

- Add real backend (Supabase recommended)
- User accounts + agent dashboard
- Image upload + verification
- Notifications for price changes / new listings

Fole Homes
