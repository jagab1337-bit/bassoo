export type MediaSlotId =
  | "avatar"
  | "heroDay"
  | "heroNight"
  | "storyVertical"
  | "sigCloud9"
  | "sigAlegria"
  | "sigPacifico"
  | "sigSecretBeach"
  | "sigMagpupungco"
  | "sigAfamBridge"
  | "humidorCigars"
  | "spiritYamazaki"
  | "spiritClaseAzul"
  | "spiritConejos"
  | "spiritHavana"
  | "spiritRhumJM"
  | "spiritKasaKana"
  | "bentoMenu"
  | "bentoDay"
  | "bentoNight"
  | "bentoCigars"
  | "bentoVisit"
  | "bentoReviews"
  | "happyHoursPoster"
  | "wayfindingLightbox";

export interface MediaAsset {
  slot: MediaSlotId;
  /** Self-hosted path under /public/media/... or null when login-walled */
  src: string | null;
  videoSrc?: string | null;
  alt: string;
  eyebrow: string;
  placeholderTitle: string;
  placeholderSubtitle: string;
  dropInPath: string;
  credit?: string;
}

/**
 * Authentic Bassoo media manifest.
 * STRICT RULE: Zero generative AI imagery. Every non-null `src` is an authentic
 * Bassoo photograph scraped from Bassoo's verified Google Maps / Threads / Facebook
 * listings and self-hosted under `/public/media/`.
 */
export const MEDIA: Record<MediaSlotId, MediaAsset> = {
  avatar: {
    slot: "avatar",
    src: "/media/bassoo-avatar.webp",
    alt: "BASSOO Siargao Coffee Bar neon emblem featuring martini glass and coffee cup",
    eyebrow: "BASSOO · SIARGAO",
    placeholderTitle: "BASSOO",
    placeholderSubtitle: "Coffee Bar · General Luna",
    dropInPath: "public/media/bassoo-avatar.webp",
  },
  heroDay: {
    slot: "heroDay",
    src: "/media/hero-day.webp",
    videoSrc: null,
    alt: "Hot specialty latte in front of Bassoo's Sanremo espresso machine and spirit shelves",
    eyebrow: "SPECIALTY CAFE · 09:00 – 17:00",
    placeholderTitle: "Morning Espresso & Island Light",
    placeholderSubtitle: "Sanremo extraction · Chilled indoor sanctuary",
    dropInPath: "public/media/hero-day.webp",
  },
  heroNight: {
    slot: "heroNight",
    src: "/media/hero-night.webp",
    videoSrc: null,
    alt: "Bassoo's amber-lit cocktail bar, pressed-tin ceiling, wall humidor, and bar stools at night",
    eyebrow: "COCKTAILS & CIGARS · 17:00 – 02:00",
    placeholderTitle: "Backlit Amber & Second-Floor Nights",
    placeholderSubtitle: "Signature island pours · Hand-rolled cigars",
    dropInPath: "public/media/hero-night.webp",
  },
  storyVertical: {
    slot: "storyVertical",
    src: "/media/story-balcony.webp",
    alt: "Air-conditioned indoor dining room looking out to Bassoo's 2nd-floor nipa balcony and red BASSOO sign",
    eyebrow: "2ND FLOOR · TOURISM ROAD",
    placeholderTitle: "Indoor AC Sanctuary & Open-Air Balcony",
    placeholderSubtitle: "Above the bustle of General Luna",
    dropInPath: "public/media/story-balcony.webp",
  },
  sigCloud9: {
    slot: "sigCloud9",
    src: "/media/sig-cloud-9.webp",
    alt: "Cloud 9 strawberry-vodka signature cocktail on Bassoo's bar counter",
    eyebrow: "NO. 01 · SIARGAO SIGNATURE",
    placeholderTitle: "Cloud 9",
    placeholderSubtitle: "Vodka · Fresh Strawberry · Silky Citrus Crest",
    dropInPath: "public/media/sig-cloud-9.webp",
  },
  sigAlegria: {
    slot: "sigAlegria",
    src: "/media/cocktail-martini-snacks.webp",
    alt: "Tropical pineapple-gold cocktail in stemmed glass on candlelit table at Bassoo",
    eyebrow: "NO. 02 · SIARGAO SIGNATURE",
    placeholderTitle: "Alegria",
    placeholderSubtitle: "Bacardi Rum · Sun-Ripened Pineapple · North-Coast Brightness",
    dropInPath: "public/media/sig-alegria.webp",
  },
  sigPacifico: {
    slot: "sigPacifico",
    src: "/media/sig-blue-cocktail.webp",
    alt: "Pacific-blue gin and Cointreau cocktail in stemmed glass on Bassoo's bar",
    eyebrow: "NO. 03 · SIARGAO SIGNATURE",
    placeholderTitle: "Pacifico",
    placeholderSubtitle: "Botanical Gin · Cointreau · Crisp Pacific Citrus",
    dropInPath: "public/media/sig-pacifico.webp",
  },
  sigSecretBeach: {
    slot: "sigSecretBeach",
    src: "/media/cocktails-pair.webp",
    alt: "Pair of vibrant blue and crimson signature cocktails on Bassoo's bar counter",
    eyebrow: "NO. 04 · SIARGAO SIGNATURE",
    placeholderTitle: "Secret Beach",
    placeholderSubtitle: "Vodka · House Tropical Infusion · Hidden Cove Finish",
    dropInPath: "public/media/sig-secret-beach.webp",
  },
  sigMagpupungco: {
    slot: "sigMagpupungco",
    src: null,
    alt: "Magpupungco signature cocktail — Jim Beam bourbon and hibiscus",
    eyebrow: "NO. 05 · SIARGAO SIGNATURE",
    placeholderTitle: "Magpupungco",
    placeholderSubtitle: "Jim Beam Bourbon · Ruby Hibiscus · Tidal Rock-Pool Inspiration",
    dropInPath: "public/media/sig-magpupungco.webp",
  },
  sigAfamBridge: {
    slot: "sigAfamBridge",
    src: null,
    alt: "Afam Bridge signature cocktail — golden-hour bourbon whiskey pour",
    eyebrow: "NO. 06 · SIARGAO SIGNATURE",
    placeholderTitle: "Afam Bridge",
    placeholderSubtitle: "Bourbon Whiskey · Warm Amber Bitters · Catangnan Golden Hour",
    dropInPath: "public/media/sig-afam-bridge.webp",
  },
  humidorCigars: {
    slot: "humidorCigars",
    src: "/media/humidor-cigars.webp",
    alt: "Bassoo's glass-front cigar humidor displaying Macanudo, Montecristo, and hand-rolled cigars",
    eyebrow: "THE HUMIDOR · HAND-ROLLED",
    placeholderTitle: "Cedar Humidor Selection",
    placeholderSubtitle: "Conditioned hand-rolled vitolas for balcony & lounge",
    dropInPath: "public/media/humidor-cigars.webp",
  },
  spiritYamazaki: {
    slot: "spiritYamazaki",
    src: "/media/spirit-yamazaki.webp",
    alt: "The Yamazaki Distiller's Reserve Japanese Single Malt Whisky on Bassoo's backlit shelf",
    eyebrow: "JAPANESE SINGLE MALT",
    placeholderTitle: "The Yamazaki",
    placeholderSubtitle: "Distiller's Reserve · Suntory Single Malt Whisky",
    dropInPath: "public/media/spirit-yamazaki.webp",
  },
  spiritClaseAzul: {
    slot: "spiritClaseAzul",
    src: "/media/spirit-clase-azul.webp",
    alt: "Clase Azul Reposado hand-painted ceramic decanters on Bassoo's backlit agave shelf",
    eyebrow: "HIGHLAND AGAVE · MEXICO",
    placeholderTitle: "Clase Azul Reposado",
    placeholderSubtitle: "100% Blue Weber Agave · 8-Month Oak Rest",
    dropInPath: "public/media/spirit-clase-azul.webp",
  },
  spiritConejos: {
    slot: "spiritConejos",
    src: "/media/spirit-clase-azul.webp",
    alt: "400 Conejos Joven Mezcal alongside agave spirits on Bassoo's bar shelf",
    eyebrow: "ARTISANAL MEZCAL · OAXACA",
    placeholderTitle: "400 Conejos",
    placeholderSubtitle: "Espadín Agave · Gentle Woodsmoke & Citrus",
    dropInPath: "public/media/spirit-400-conejos.webp",
  },
  spiritHavana: {
    slot: "spiritHavana",
    src: "/media/spirit-kasa-kana.webp",
    alt: "Havana Club Añejo 7 Años, Rhum J.M, and Kasa Kaña Morena on Bassoo's rum shelf",
    eyebrow: "CUBAN AÑEJO RUM",
    placeholderTitle: "Havana Club 7",
    placeholderSubtitle: "Añejo 7 Años · Cocoa, Vanilla & Cedar Tobacco",
    dropInPath: "public/media/spirit-havana-club-7.webp",
  },
  spiritRhumJM: {
    slot: "spiritRhumJM",
    src: "/media/spirit-kasa-kana.webp",
    alt: "Rhum J.M Martinique Agricole Rum on Bassoo's backlit rum shelf",
    eyebrow: "RHUM AGRICOLE · MARTINIQUE",
    placeholderTitle: "Rhum J.M",
    placeholderSubtitle: "AOC Martinique · Fresh Sugarcane & Toasted Spice",
    dropInPath: "public/media/spirit-rhum-jm.webp",
  },
  spiritKasaKana: {
    slot: "spiritKasaKana",
    src: "/media/spirit-kasa-kana.webp",
    alt: "Kasa Kaña Morena Filipino Craft Rum illuminated on Bassoo's bar shelf",
    eyebrow: "FILIPINO CRAFT RUM",
    placeholderTitle: "Kasa Kaña Morena",
    placeholderSubtitle: "Philippine Small-Batch Rum · Roasted Molasses & Warm Oak",
    dropInPath: "public/media/spirit-kasa-kana.webp",
  },
  bentoMenu: {
    slot: "bentoMenu",
    src: "/media/bento-menu.webp",
    alt: "Warm egg sandwich on black stoneware paired with specialty latte art at Bassoo",
    eyebrow: "B · MENU",
    placeholderTitle: "All-Day Kitchen & Bar",
    placeholderSubtitle: "Avocado toast at nine, Angus beefsteak after dark",
    dropInPath: "public/media/bento-menu.webp",
  },
  bentoDay: {
    slot: "bentoDay",
    src: "/media/bento-day.webp",
    alt: "Rosetta latte art poured at Bassoo Siargao Coffee Bar",
    eyebrow: "A · DAY",
    placeholderTitle: "Specialty Cafe (9 AM – 5 PM)",
    placeholderSubtitle: "Spanish lattés, Biscoff pours & crisp indoor air-con",
    dropInPath: "public/media/bento-day.webp",
  },
  bentoNight: {
    slot: "bentoNight",
    src: "/media/bento-night.webp",
    alt: "Bartenders mixing evening drinks behind Bassoo's amber-lit bar",
    eyebrow: "S · NIGHT",
    placeholderTitle: "Lounge & Late Pours (5 PM – 2 AM)",
    placeholderSubtitle: "Low crimson light, cocktails & top-shelf spirits",
    dropInPath: "public/media/bento-night.webp",
  },
  bentoCigars: {
    slot: "bentoCigars",
    src: "/media/cigar-whisky-pairing.webp",
    alt: "Hand-rolled cigar, cigar cutter, ashtray, and single malt whisky on rocks at Bassoo",
    eyebrow: "S · CIGARS",
    placeholderTitle: "The Balcony Humidor",
    placeholderSubtitle: "Hand-rolled cigars paired with single malt & aged rum",
    dropInPath: "public/media/cigar-whisky-pairing.webp",
  },
  bentoVisit: {
    slot: "bentoVisit",
    src: "/media/wayfinding-street.webp",
    alt: "2nd-floor balcony and glowing red BASSOO sign above Daytwelve Tattoo Studio on Tourism Road",
    eyebrow: "O · VISIT US",
    placeholderTitle: "2nd Floor, Tourism Road",
    placeholderSubtitle: "Near Prime Fit, above Daytwelve Tattoo Studio",
    dropInPath: "public/media/wayfinding-street.webp",
  },
  bentoReviews: {
    slot: "bentoReviews",
    src: "/media/bento-reviews.webp",
    alt: "Guests enjoying evening drinks inside Bassoo's air-conditioned lounge",
    eyebrow: "O · REVIEWS",
    placeholderTitle: "5.0 ★ Rated on Google",
    placeholderSubtitle: "Loved by travelers & locals in General Luna",
    dropInPath: "public/media/bento-reviews.webp",
  },
  happyHoursPoster: {
    slot: "happyHoursPoster",
    src: "/media/happy-hours.webp",
    alt: "Guests raising cocktail glasses in a toast before Bassoo's amber-lit bar",
    eyebrow: "HAPPY HOURS · TUE–SUN 4–8 PM",
    placeholderTitle: "Buy 1 Take 1 Cocktails",
    placeholderSubtitle: "Selected classic & Siargao signature pours every afternoon",
    dropInPath: "public/media/happy-hours.webp",
  },
  wayfindingLightbox: {
    slot: "wayfindingLightbox",
    src: "/media/wayfinding-lightbox.webp",
    alt: "Red BASSOO hanging lightbox sign on the 2nd floor along Tourism Road near Prime Fit",
    eyebrow: "LOOK UP · 2ND FLOOR",
    placeholderTitle: "Look Up for the Red BASSOO Sign",
    placeholderSubtitle: "2nd Floor, near Prime Fit · Above Daytwelve Tattoo Studio",
    dropInPath: "public/media/wayfinding-lightbox.webp",
  },
};
