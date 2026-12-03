export type MenuBadge =
  | "dinner-only"
  | "happy-hour"
  | "house-favorite"
  | "hot-or-iced";

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  /** Verified price in PHP (₱), or null when awaiting menu sheet confirmation */
  pricePhp: number | null;
  badges?: MenuBadge[];
}

export interface MenuCategory {
  id: string;
  label: string;
  shortLabel: string;
  period: "day" | "night" | "all-day";
  subtitle: string;
  items: MenuItem[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "signature-cocktails",
    label: "Siargao Signatures",
    shortLabel: "Signatures",
    period: "night",
    subtitle:
      "Six house cocktails inspired by Siargao's surf breaks, coastlines & golden hour. Selected pours join Buy 1 Take 1 Happy Hours (4–8 PM).",
    items: [
      {
        id: "sig-cloud-9",
        name: "Cloud 9",
        description: "Vodka & ripe strawberry — inspired by Siargao's iconic surf break",
        pricePhp: null,
        badges: ["happy-hour", "house-favorite"],
      },
      {
        id: "sig-alegria",
        name: "Alegria",
        description: "Bacardi white rum & golden pineapple — northern shoreline brightness",
        pricePhp: null,
        badges: ["happy-hour"],
      },
      {
        id: "sig-pacifico",
        name: "Pacifico",
        description: "Botanical gin & Cointreau — crisp Pacific coast citrus",
        pricePhp: null,
        badges: ["happy-hour"],
      },
      {
        id: "sig-secret-beach",
        name: "Secret Beach",
        description: "Smooth vodka with Bassoo's tropical secret twist",
        pricePhp: null,
        badges: ["happy-hour"],
      },
      {
        id: "sig-magpupungco",
        name: "Magpupungco",
        description: "Jim Beam bourbon & crimson hibiscus — inspired by the tidal rock pools",
        pricePhp: null,
        badges: ["happy-hour"],
      },
      {
        id: "sig-afam-bridge",
        name: "Afam Bridge",
        description: "Composed bourbon whiskey pour — Catangnan golden hour in a glass",
        pricePhp: null,
        badges: ["house-favorite"],
      },
    ],
  },
  {
    id: "classic-cocktails",
    label: "Classic Cocktails",
    shortLabel: "Classics",
    period: "night",
    subtitle:
      "Timeless bar standards shaken and stirred to order. Selected classics included in Buy 1 Take 1 Happy Hours (Tue–Sun, 4–8 PM).",
    items: [
      {
        id: "classic-margarita",
        name: "Margarita",
        description: "Tequila blanco, triple sec, fresh lime & salted rim",
        pricePhp: null,
        badges: ["happy-hour"],
      },
      {
        id: "classic-mojito",
        name: "Mojito",
        description: "White rum, muddled mint, fresh lime, cane sugar & soda",
        pricePhp: null,
        badges: ["happy-hour"],
      },
      {
        id: "classic-negroni",
        name: "Negroni",
        description: "Dry gin, Campari, sweet vermouth & expressed orange peel",
        pricePhp: null,
        badges: ["happy-hour"],
      },
      {
        id: "classic-cosmopolitan",
        name: "Cosmopolitan",
        description: "Vodka, Cointreau, cranberry & fresh lime",
        pricePhp: null,
        badges: ["happy-hour"],
      },
      {
        id: "classic-old-fashioned",
        name: "Old Fashioned",
        description: "Bourbon whiskey, aromatic bitters, demerara & orange zest",
        pricePhp: null,
        badges: ["house-favorite"],
      },
    ],
  },
  {
    id: "hot-coffee",
    label: "Hot Coffee",
    shortLabel: "Hot Coffee",
    period: "day",
    subtitle:
      "Pulled fresh on our espresso bar from 9:00 AM — textured steamed milk and balanced roast.",
    items: [
      {
        id: "hot-spanish-latte",
        name: "Hot Spanish Latté",
        description: "Velvety double espresso sweetened with rich condensed milk",
        pricePhp: 200,
        badges: ["house-favorite"],
      },
      {
        id: "hot-americano",
        name: "Americano",
        description: "Double-shot espresso lengthened over hot water",
        pricePhp: null,
      },
      {
        id: "hot-cappuccino",
        name: "Cappuccino",
        description: "Equal parts espresso, steamed milk & dense microfoam",
        pricePhp: null,
      },
      {
        id: "hot-cafe-latte",
        name: "Cafe Latté",
        description: "Smooth espresso crowned with silky steamed milk",
        pricePhp: null,
      },
      {
        id: "hot-cafe-mocha",
        name: "Cafe Mocha",
        description: "Espresso folded with dark cocoa & textured milk",
        pricePhp: null,
      },
      {
        id: "hot-white-mocha",
        name: "White Mocha",
        description: "Espresso with creamy white chocolate & steamed milk",
        pricePhp: null,
      },
      {
        id: "hot-salted-caramel",
        name: "Salted Caramel Latté",
        description: "Espresso, warm caramel & a pinch of sea salt",
        pricePhp: null,
      },
    ],
  },
  {
    id: "iced-coffee",
    label: "Iced Coffee",
    shortLabel: "Iced Coffee",
    period: "day",
    subtitle:
      "Chilled island pours built to beat the midday General Luna heat.",
    items: [
      {
        id: "iced-spanish-latte",
        name: "Iced Spanish Latté",
        description: "Chilled espresso, milk & sweet condensed crema over ice",
        pricePhp: null,
        badges: ["house-favorite"],
      },
      {
        id: "iced-biscoff-latte",
        name: "Biscoff Latté",
        description: "Caramelized speculoos cookie butter, chilled milk & espresso",
        pricePhp: null,
        badges: ["house-favorite"],
      },
      {
        id: "iced-americano",
        name: "Iced Americano",
        description: "Crisp double espresso poured over crystal ice",
        pricePhp: null,
      },
      {
        id: "iced-dark-mocha",
        name: "Dark Mocha",
        description: "Rich dark chocolate, cold milk & bold espresso over ice",
        pricePhp: null,
      },
      {
        id: "iced-white-mocha",
        name: "Iced White Mocha",
        description: "Velvety white chocolate & espresso over ice",
        pricePhp: null,
      },
      {
        id: "iced-salted-caramel",
        name: "Iced Salted Caramel",
        description: "Cold milk, espresso & salted caramel drizzle",
        pricePhp: null,
      },
    ],
  },
  {
    id: "non-coffee",
    label: "Non-Coffee (Hot / Iced)",
    shortLabel: "Non-Coffee",
    period: "day",
    subtitle:
      "Caffeine-light and zero-espresso refreshers served hot or over ice.",
    items: [
      {
        id: "nc-matcha-latte",
        name: "Matcha Latté",
        description: "Whisked green tea matcha & silky milk",
        pricePhp: null,
        badges: ["hot-or-iced", "house-favorite"],
      },
      {
        id: "nc-honey-orange-lemon",
        name: "Honey Orange Lemon",
        description: "Bright citrus infusion sweetened with pure honey",
        pricePhp: null,
        badges: ["hot-or-iced"],
      },
      {
        id: "nc-honey-lemon",
        name: "Honey Lemon",
        description: "Soothing fresh lemon & golden honey",
        pricePhp: null,
        badges: ["hot-or-iced"],
      },
      {
        id: "nc-chocolate",
        name: "Signature Chocolate",
        description: "Rich cocoa melted into steamed or chilled milk",
        pricePhp: null,
        badges: ["hot-or-iced"],
      },
    ],
  },
  {
    id: "breakfast",
    label: "Breakfast & Eggs",
    shortLabel: "Breakfast",
    period: "day",
    subtitle:
      "Post-surf morning plates & Eggs All The Way served with toasted bread.",
    items: [
      {
        id: "bf-avocado-toast",
        name: "Avocado Toast",
        description: "Ripe island avocado smashed over crisp artisan toast",
        pricePhp: null,
        badges: ["house-favorite"],
      },
      {
        id: "bf-egg-sandwich",
        name: "Egg Sandwich",
        description: "Warm folded eggs layered on toasted bread",
        pricePhp: null,
      },
      {
        id: "bf-protein-bowl",
        name: "Protein Bowl",
        description: "Hearty post-surf bowl built for clean morning fuel",
        pricePhp: null,
      },
      {
        id: "eggs-scrambled",
        name: "Eggs All The Way · Scrambled",
        description: "Soft-curd scrambled eggs served with buttered toast",
        pricePhp: null,
      },
      {
        id: "eggs-sunny",
        name: "Eggs All The Way · Sunny Side Up",
        description: "Crisp-edged sunny eggs served with toast",
        pricePhp: null,
      },
      {
        id: "eggs-poached",
        name: "Eggs All The Way · Poached",
        description: "Delicate runny-yolk poached eggs served with toast",
        pricePhp: null,
      },
    ],
  },
  {
    id: "lunch-dinner",
    label: "Lunch, Pasta & Dinner Steaks",
    shortLabel: "Lunch & Steaks",
    period: "all-day",
    subtitle:
      "Savory mains & pastas through the afternoon, joined by seared premium steaks at dinner.",
    items: [
      {
        id: "ld-lamb-steak",
        name: "Lamb Steak",
        description: "Seared tender lamb cut cooked to order for evening dining",
        pricePhp: null,
        badges: ["dinner-only", "house-favorite"],
      },
      {
        id: "ld-angus-beefsteak",
        name: "Angus Beefsteak",
        description: "Rich, marbled Angus beefsteak seared to order after 5 PM",
        pricePhp: null,
        badges: ["dinner-only", "house-favorite"],
      },
      {
        id: "ld-honey-glaze-tenders",
        name: "Honey Glaze Chicken Tenders",
        description: "Crisp golden chicken tenders tossed in warm honey glaze",
        pricePhp: null,
      },
      {
        id: "ld-chicken-sriracha",
        name: "Chicken Sriracha",
        description: "Savory chicken glazed with tangy, spicy sriracha heat",
        pricePhp: null,
      },
      {
        id: "ld-aglio-olio",
        name: "Pasta Aglio Olio",
        description: "Al dente pasta tossed in roasted garlic, olive oil & chili flakes",
        pricePhp: null,
      },
      {
        id: "ld-pomodoro",
        name: "Pasta Pomodoro",
        description: "Slow-simmered ripe tomato & fresh basil sauce over pasta",
        pricePhp: null,
      },
    ],
  },
  {
    id: "bites",
    label: "Bar Bites & Shareables",
    shortLabel: "Bites",
    period: "all-day",
    subtitle:
      "Crisp table snacks made for afternoon beers, Happy Hour rounds & late-night pours.",
    items: [
      {
        id: "bite-spam-fries",
        name: "Spam Fries",
        description: "Crisp golden Spam batons with house dipping sauce",
        pricePhp: null,
        badges: ["house-favorite"],
      },
      {
        id: "bite-camote-fries",
        name: "Camote Fries",
        description: "Hand-cut Philippine sweet potato fries, lightly salted",
        pricePhp: null,
      },
      {
        id: "bite-mozzarella-sticks",
        name: "Mozzarella Sticks",
        description: "Breaded molten mozzarella served piping hot",
        pricePhp: null,
      },
      {
        id: "bite-onion-rings",
        name: "Onion Rings",
        description: "Beer-battered crisp sweet onion rings",
        pricePhp: null,
      },
      {
        id: "bite-shrimp-cracker",
        name: "Shrimp Cracker",
        description: "Light, airy crispy prawn crackers for the table",
        pricePhp: null,
      },
    ],
  },
  {
    id: "highballs-mocktails",
    label: "Highballs & Mocktails",
    shortLabel: "Highballs",
    period: "night",
    subtitle:
      "Tall, ice-cold long drinks & zero-proof island mocktails.",
    items: [
      {
        id: "hb-gin-tonic",
        name: "Gin Tonic",
        description: "Crisp gin, premium Indian tonic & lime wheel",
        pricePhp: null,
      },
      {
        id: "hb-gin-soda",
        name: "Gin Soda",
        description: "Botanical gin & chilled club soda",
        pricePhp: null,
      },
      {
        id: "hb-rhum-coke",
        name: "Rhum Coke",
        description: "Aged rum, cola & fresh lime squeeze",
        pricePhp: null,
      },
      {
        id: "hb-rhum-sprite",
        name: "Rhum Sprite",
        description: "Light rum & crisp lemon-lime soda",
        pricePhp: null,
      },
      {
        id: "hb-vodka-soda",
        name: "Vodka Soda",
        description: "Clean chilled vodka & sparkling soda",
        pricePhp: null,
      },
      {
        id: "hb-vodka-sprite",
        name: "Vodka Sprite",
        description: "Vodka & chilled lemon-lime fizz",
        pricePhp: null,
      },
      {
        id: "hb-vodka-redbull",
        name: "Vodka Redbull",
        description: "Late-night highball built for 2 AM sessions",
        pricePhp: null,
      },
      {
        id: "mock-virgin-colada",
        name: "Virgin Colada (Zero-Proof)",
        description: "Creamy coconut & fresh pineapple, alcohol-free",
        pricePhp: null,
      },
      {
        id: "mock-virgin-mojito",
        name: "Virgin Mojito (Zero-Proof)",
        description: "Fresh mint, muddled lime, cane sugar & sparkling soda",
        pricePhp: null,
      },
    ],
  },
  {
    id: "beers",
    label: "Ice-Cold Beers",
    shortLabel: "Beers",
    period: "all-day",
    subtitle:
      "Local Philippine favorites and imported bottles served sub-zero.",
    items: [
      {
        id: "beer-san-mig-super-dry",
        name: "San Mig Super Dry",
        description: "Crisp, dry-finish Philippine lager bottle",
        pricePhp: 120,
        badges: ["house-favorite"],
      },
      {
        id: "beer-san-mig-light",
        name: "San Mig Light",
        description: "Classic light-bodied island staple",
        pricePhp: null,
      },
      {
        id: "beer-san-mig-pale",
        name: "San Miguel Pale Pilsen",
        description: "Iconic balanced golden pilsner",
        pricePhp: null,
      },
      {
        id: "beer-heineken",
        name: "Heineken",
        description: "Imported Dutch premium lager",
        pricePhp: null,
      },
      {
        id: "beer-corona",
        name: "Corona Extra",
        description: "Crisp Mexican lager served with fresh lime",
        pricePhp: null,
      },
      {
        id: "beer-hoegaarden",
        name: "Hoegaarden",
        description: "Belgian witbier brewed with orange peel & coriander",
        pricePhp: null,
      },
    ],
  },
  {
    id: "top-shelf-cigars",
    label: "Top-Shelf Spirits & Humidor",
    shortLabel: "Vault & Cigars",
    period: "night",
    subtitle:
      "Rare pours & conditioned hand-rolled cigars — ask your bartender for tonight's humidor box and pour pricing.",
    items: [
      {
        id: "vault-cigars",
        name: "Hand-Rolled Cigars (Humidor Selection)",
        description: "Cedar-rested vitolas curated for balcony & lounge pairing",
        pricePhp: null,
        badges: ["house-favorite"],
      },
      {
        id: "vault-yamazaki",
        name: "The Yamazaki Distiller's Reserve",
        description: "Suntory Japanese Single Malt Whisky",
        pricePhp: null,
      },
      {
        id: "vault-clase-azul",
        name: "Clase Azul Reposado",
        description: "Ultra-premium 8-month oak-aged Blue Weber agave tequila",
        pricePhp: null,
      },
      {
        id: "vault-400-conejos",
        name: "400 Conejos Joven Mezcal",
        description: "Artisanal Oaxacan Espadín mezcal",
        pricePhp: null,
      },
      {
        id: "vault-havana-7",
        name: "Havana Club Añejo 7 Años",
        description: "Aged Cuban sipping rum",
        pricePhp: null,
      },
      {
        id: "vault-rhum-jm",
        name: "Rhum J.M",
        description: "AOC Martinique sugarcane agricole rum",
        pricePhp: null,
      },
      {
        id: "vault-kasa-kana",
        name: "Kasa Kaña Morena",
        description: "Small-batch Filipino craft rum",
        pricePhp: null,
        badges: ["house-favorite"],
      },
    ],
  },
];

export function formatPhpPrice(pricePhp: number | null): string {
  if (pricePhp === null) return "Market / Ask Server";
  return `₱${pricePhp.toLocaleString("en-PH")}`;
}
