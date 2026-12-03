# BASSOO Siargao — Missing & Login-Walled Assets Manifest

This project strictly enforces **zero generative AI imagery** and **zero fabricated menu prices**.

During the multi-platform public scrape across Google Maps (`cid=13845525363862269242`), Threads (`@bassoo_siargao`), Facebook (`Bassoo CoffeeBar`), and Instagram (`@bassoo_siargao`):
- **20 authentic high-resolution Bassoo photographs** (up to `1536×2048`) and **4 verified 5.0-star Google Maps guest reviews** were extracted, optimized via Sharp into `/public/media/*.webp`, and wired directly into the site.
- Sections gated behind unauthenticated platform login walls or without publicly visible menu sheets are listed below with exact drop-in paths.

---

## 1. Login-Walled Platform Sources Encountered

| Platform | Gated Resource | Reason |
|---|---|---|
| Instagram (`@bassoo_siargao`) | Story Highlights (`Menu`, `Day`, `Night`, `Cigars`, `Visit Us`, `REVIEWS`) & Reels `.mp4` files | HTTP 429 / Instagram login wall on unauthenticated sessions |
| Threads (`@bassoo_siargao`) | Full thread feed beyond profile emblem (`bassoo-avatar.webp` was captured) | Threads login wall (`Log in to see more from bassoo_siargao`) |
| Facebook (`Bassoo CoffeeBar`) | Full Photos tab (`See all photos`) & Timeline albums | Redirects to `/login/` modal after profile picture & cover preview |
| Google Maps (`ChIJE2axo5z3AzMROu2rMfYvJcA`) | Remaining 22 of 42 gallery photos & Menu photo tab | Unauthenticated Google Maps view caps gallery before requiring Google Sign-In |

---

## 2. Optional Drop-In Media Slots

All 24 visual slots on the website render cleanly today: **22 slots** display authentic self-hosted Bassoo photography, and **2 signature cocktail slots** (`Magpupungco` and `Afam Bridge`) render non-AI branded editorial typographic plates until dedicated glass photos are dropped in.

To add or replace any photo or ambient reel:
1. Drop the authentic WebP/JPG or muted MP4 file into `/public/media/` at the path below.
2. Set the corresponding `src` (or `videoSrc`) field in [`src/data/media.ts`](./src/data/media.ts).

| Slot ID in `src/data/media.ts` | Drop-In File Path | Current State |
|---|---|---|
| `sigMagpupungco` | `public/media/sig-magpupungco.webp` | Branded non-AI editorial plate (`src: null`) — awaiting dedicatedJim Beam & hibiscus cocktail photo |
| `sigAfamBridge` | `public/media/sig-afam-bridge.webp` | Branded non-AI editorial plate (`src: null`) — awaiting dedicated bourbon golden-hour pour photo |
| `heroDay` (`videoSrc`) | `public/media/hero-day-reel.mp4` | Uses authentic `public/media/hero-day.webp` (`1536×2048`); optional muted espresso reel |
| `heroNight` (`videoSrc`) | `public/media/hero-night-reel.mp4` | Uses authentic `public/media/hero-night.webp` (`1536×2048`); optional muted bar reel |
| `spiritConejos` | `public/media/spirit-400-conejos.webp` | Uses authentic Bassoo agave shelf crop (`public/media/spirit-clase-azul.webp` showing Clase Azul & 400 Conejos); optional solo bottle close-up |
| `spiritHavana` | `public/media/spirit-havana-club-7.webp` | Uses authentic Bassoo rum shelf crop (`public/media/spirit-kasa-kana.webp` showing Rhum J.M, Havana Club 7 & Kasa Kaña Morena); optional solo bottle close-up |
| `spiritRhumJM` | `public/media/spirit-rhum-jm.webp` | Uses authentic Bassoo rum shelf crop (`public/media/spirit-kasa-kana.webp`); optional solo bottle close-up |

---

## 3. Menu Items Awaiting Verified PHP (`₱`) Prices

Currently verified PHP prices in [`src/data/menu.ts`](./src/data/menu.ts):
- **Hot Spanish Latté:** `₱200`
- **San Mig Super Dry:** `₱120`

All other items currently have `pricePhp: null` (rendered cleanly as `Ask server` in both `#menu` and `/menu`). Once the printed menu sheet or Instagram `Menu` Story Highlight is exported, update `pricePhp` in [`src/data/menu.ts`](./src/data/menu.ts) for:

- **Siargao Signatures (`signature-cocktails`):** `Cloud 9`, `Alegria`, `Pacifico`, `Secret Beach`, `Magpupungco`, `Afam Bridge`
- **Classic Cocktails (`classic-cocktails`):** `Margarita`, `Mojito`, `Negroni`, `Cosmopolitan`, `Old Fashioned`
- **Hot Coffee (`hot-coffee`):** `Americano`, `Cappuccino`, `Cafe Latté`, `Cafe Mocha`, `White Mocha`, `Salted Caramel Latté`
- **Iced Coffee (`iced-coffee`):** `Iced Spanish Latté`, `Biscoff Latté`, `Iced Americano`, `Dark Mocha`, `Iced White Mocha`, `Iced Salted Caramel`
- **Non-Coffee (`non-coffee`):** `Matcha Latté`, `Honey Orange Lemon`, `Honey Lemon`, `Signature Chocolate`
- **Breakfast & Eggs (`breakfast`):** `Avocado Toast`, `Egg Sandwich`, `Protein Bowl`, `Eggs All The Way (Scrambled / Sunny Side Up / Poached)`
- **Lunch, Pasta & Dinner Steaks (`lunch-dinner`):** `Lamb Steak (Dinner Only)`, `Angus Beefsteak (Dinner Only)`, `Honey Glaze Chicken Tenders`, `Chicken Sriracha`, `Pasta Aglio Olio`, `Pasta Pomodoro`
- **Bar Bites (`bites`):** `Spam Fries`, `Camote Fries`, `Mozzarella Sticks`, `Onion Rings`, `Shrimp Cracker`
- **Highballs & Mocktails (`highballs-mocktails`):** `Gin Tonic`, `Gin Soda`, `Rhum Coke`, `Rhum Sprite`, `Vodka Soda`, `Vodka Sprite`, `Vodka Redbull`, `Virgin Colada`, `Virgin Mojito`
- **Beers (`beers`):** `San Mig Light`, `San Miguel Pale Pilsen`, `Heineken`, `Corona Extra`, `Hoegaarden`
- **Top-Shelf Spirits & Humidor (`top-shelf-cigars`):** `Hand-Rolled Cigars`, `The Yamazaki Distiller's Reserve`, `Clase Azul Reposado`, `400 Conejos Joven Mezcal`, `Havana Club Añejo 7 Años`, `Rhum J.M`, `Kasa Kaña Morena`
