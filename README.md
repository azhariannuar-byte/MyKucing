# MyKucing v1.0.2

A fresh, lightweight, mobile-first PWA for multi-cat households.

## Included
- Seven direct tabs: Home, My Cats, Health & Care, Expenses, Food & Litter, Nearby Vets, Memories.
- Original approved MyKucing cat-and-wordmark logo restored; the same artwork is used for app icons.
- Day/Night palette controlled by one root `data-theme` attribute.
- Plus Jakarta Sans with system fallback.
- EN/BM preference, owner greeting and Settings.
- Cat profiles with compressed photos, care reminders, expenses, products and memories.
- IndexedDB stores application records and photo data. Small preferences and TKC key-format record use localStorage.
- JSON export/import backup.
- AI placeholder functions are exposed but deliberately inactive until a secure server-side gateway is connected.
- Nearby vet actions open map searches. No fabricated clinic names, phone numbers or hours.
- Minimal service worker cache `mykucing-cache-v1.0.2`.

## Important engineering decisions
1. Google proposed localStorage for every record. This was not adopted for photo-bearing records because localStorage is synchronous and quota-limited. IndexedDB is used for records/photos; localStorage is reserved for preferences and small licence metadata.
2. TKC activation checks only the key's shape on this device. It is not commercial entitlement verification. Real activation requires a server-side endpoint.
3. AI is not live. No API key is embedded in client code.
4. Vet search links are live map searches, not a verified clinic directory.
5. The app has no old-record migration from v0.x. This is a clean start.

## Deploy
Upload `index.html`, `app.js`, `manifest.json`, `sw.js`, and the complete `assets/` folder to the root of a new GitHub repository named `MyKucing`. Enable GitHub Pages from `main` / root.

## v1.0.1 mobile UI fixes
- Removed accidental literal `\\n` sequences from the HTML.
- Added responsive two-row mobile header so the Settings gear stays beside the theme and language controls.
- Standardised primary green and badge colours for Day and Night themes.
- Made the owner greeting update and persist while the name is entered in Settings.
- Synced EN/BM active states between the header and Settings; translated the header tagline.
- Rewrote BM interface copy in everyday Malaysian Malay.
- Moved the Home hero and three summary cards inside the Home tab panel.
- Updated the Settings version label and service-worker cache to v1.0.1.

## v1.0.2 Android follow-up
- Replaced narrow-screen header flex layout with a four-column grid so the owner greeting, language switch, theme button and Settings button remain on one row.
- Added an explicit Save name button; typing still auto-saves the owner name.
- Added app.js cache-busting and service-worker registration with `updateViaCache: none` plus an update check.
- Settings version label and cache name updated to v1.0.2.
