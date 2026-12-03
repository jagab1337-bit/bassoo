# BASSOO Siargao Coffee Bar — Official Website

Flagship editorial website and printable QR table menu for **BASSOO COFFEE BAR** (`@bassoo_siargao`) — 2nd Floor, Tourism Road (near Prime Fit, above Daytwelve Tattoo Studio), Barangay 3 Poblacion, General Luna, Siargao, Philippines.

## Highlights

- **Day-to-Night Manila Time Engine (`Asia/Manila`, GMT+8):** Automatically adapts the hero and navigation between **Day Mode (Specialty Cafe · 9 AM – 5 PM)** and **Night Mode (Cocktails & Cigars · 5 PM – 2 AM)** with instant manual toggle and a live **"Open Now · Currently Serving …"** status pill.
- **Luxury Editorial Architecture:** Built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, and Embla Carousel (60fps auto-play, pause-on-hover, touch swipe, and reduced-motion support).
- **100% Authentic Bassoo Photography:** 20 self-hosted WebP photographs in `/public/media/` optimized via `sharp` — strictly zero generative AI imagery. See [`MISSING_ASSETS.md`](./MISSING_ASSETS.md) for drop-in paths for any login-walled items or updated PHP prices.
- **Table QR Menu (`/menu`) & Printable Tent (`/menu/qr`):** Fast mobile-first menu route and dynamic SVG QR card driven by `NEXT_PUBLIC_SITE_URL`.
- **Functional Reservations & Wayfinding:** Live embedded Google Map (`cid=13845525363862269242`), 2nd-floor red lightbox wayfinding card, and reservation modal routing pre-filled bookings to WhatsApp (`+63 950 173 4527`), Facebook, or Instagram.

## Development & Verification

```bash
npm install
npm run dev        # Local development server
npm run lint       # ESLint check
npx tsc --noEmit   # TypeScript strict check
npm test           # Vitest unit suite (Manila service hours & booking builder)
npm run build      # Production static & SSR build
```

## Switching from `bassoo.vercel.app` to the Official `bassoo.` Custom Domain

1. In Vercel Project Settings → **Domains**, attach the official `bassoo.` custom domain.
2. In Vercel Project Settings → **Environment Variables**, set:
   ```env
   NEXT_PUBLIC_SITE_URL=https://your-official-bassoo-domain
   ```
3. Redeploy. Canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt`, `BarOrPub` + `CafeOrCoffeeShop` JSON-LD, `/menu/qr` printable QR codes, and the temporary `.vercel.app` footer preview notice update automatically.
