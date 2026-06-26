# Fole Homes iOS — SwiftUI App

Native iOS app for Fole Homes (Albania & Kosovo real estate).

## Setup

1. Install Xcode (15.4+ recommended)
2. Open Xcode → File → New → Project → iOS App (SwiftUI, Swift)
   - Product Name: **Fole**
   - Interface: SwiftUI
   - Language: Swift
   - Storage: SwiftData (optional but nice)

3. Delete the generated ContentView.swift and App file content.

4. Copy the entire contents of the `Fole/` folder into your project:
   - Add all .swift files
   - Make sure the folder structure is preserved in Xcode

5. Add capabilities if needed:
   - Maps (MapKit)
   - In Info.plist add: NSLocationWhenInUseUsageDescription (for future map)

6. Run on iPhone 15 / 16 simulator (iOS 17+)

## Features

- Bottom tab bar: Explore / Search / Map / Saved / Profile
- Powerful search + filter sheet (same fields as web)
- Beautiful property cards
- Full screen detail with image carousel, specs, description, MapKit snippet, agent
- Favorites persisted with SwiftData
- "Add listing" flow
- Contact agent (opens Messages or call alert)
- Localized for Albanian market

## Architecture (MVP)

- Pure SwiftUI
- `@Observable` or `@StateObject` view models
- SwiftData model for SavedListing
- Hardcoded mock data (same as web/shared)

## Future improvements

- Real backend sync
- Photos picker for new listings
- Push saved search notifications
- Deep linking from web

## Notes

Images use URLSession / AsyncImage. For production, integrate proper image cache or Kingfisher.

Enjoy building the Albanian & Kosovar real estate future!
