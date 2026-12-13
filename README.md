# MyKucing v1.0.0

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
- Minimal service worker cache `mykucing-cache-v1.0.0`.

## Important engineering decisions
1. Google proposed localStorage for every record. This was not adopted for photo-bearing records because localStorage is synchronous and quota-limited. IndexedDB is used for records/photos; localStorage is reserved for preferences and small licence metadata.
2. TKC activation checks only the key's shape on this device. It is not commercial entitlement verification. Real activation requires a server-side endpoint.
3. AI is not live. No API key is embedded in client code.
4. Vet search links are live map searches, not a verified clinic directory.
5. The app has no old-record migration from v0.x. This is a clean start.

## Deploy
Upload `index.html`, `app.js`, `manifest.json`, `sw.js`, and the complete `assets/` folder to the root of a new GitHub repository named `MyKucing`. Enable GitHub Pages from `main` / root.
