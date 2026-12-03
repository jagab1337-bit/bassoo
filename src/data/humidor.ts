import type { MediaSlotId } from "./media";

export interface VaultItem {
  id: string;
  category: "humidor" | "whisky" | "agave" | "rum";
  categoryLabel: string;
  name: string;
  origin: string;
  tastingNotes: string;
  pairingSuggestion: string;
  mediaSlot: MediaSlotId;
}

export const HUMIDOR_VAULT_ITEMS: VaultItem[] = [
  {
    id: "hand-rolled-cigars",
    category: "humidor",
    categoryLabel: "Glass-Front Cedar Humidor",
    name: "Hand-Rolled Cigars",
    origin: "Featuring Macanudo, Montecristo & Curated Cedar Boxes",
    tastingNotes: "Toasted cedar, roasted espresso bean, cocoa nib & gentle spice.",
    pairingSuggestion:
      "Enjoy on our open-air 2nd-floor tropical balcony alongside Havana Club 7, Kasa Kaña Morena, or a neat pour of single malt.",
    mediaSlot: "humidorCigars",
  },
  {
    id: "yamazaki-dr",
    category: "whisky",
    categoryLabel: "Japanese Single Malt",
    name: "The Yamazaki Distiller's Reserve",
    origin: "Suntory · Kyoto Outskirts, Japan",
    tastingNotes: "Red berry, Mizunara Japanese oak incense, white peach & vanilla.",
    pairingSuggestion:
      "Serve neat or over crystal ice alongside a mild Connecticut-wrapper Macanudo cigar.",
    mediaSlot: "spiritYamazaki",
  },
  {
    id: "nikka-coffey-grain",
    category: "whisky",
    categoryLabel: "Japanese Grain Whisky",
    name: "Nikka Coffey Grain Whisky",
    origin: "Miyagikyo Distillery · Sendai, Japan",
    tastingNotes: "Silky sweet corn, tropical mango, toasted coconut, bourbon vanilla & caramel.",
    pairingSuggestion:
      "Pour neat over a large rock or alongside a creamy afternoon espresso and mild balcony cigar.",
    mediaSlot: "spiritNikkaCoffey",
  },
  {
    id: "clase-azul-reposado",
    category: "agave",
    categoryLabel: "Ultra-Premium Tequila",
    name: "Clase Azul Reposado",
    origin: "Jalisco Highlands, Mexico",
    tastingNotes: "Hazelnut, cooked agave, Madagascar vanilla, clove & silky oak.",
    pairingSuggestion:
      "Sip neat in a tulip glass after dinner steaks or alongside a double espresso.",
    mediaSlot: "spiritClaseAzul",
  },
  {
    id: "400-conejos",
    category: "agave",
    categoryLabel: "Artisanal Mezcal",
    name: "400 Conejos Joven Mezcal",
    origin: "Tlacolula, Oaxaca, Mexico",
    tastingNotes: "Campfire woodsmoke, sweet roasted Espadín agave & bright citrus peel.",
    pairingSuggestion:
      "Pair neat with chilled orange slices or ask the bartender for a smoky Mezcal Negroni riff.",
    mediaSlot: "spiritConejos",
  },
  {
    id: "havana-club-7",
    category: "rum",
    categoryLabel: "Aged Cuban Rum",
    name: "Havana Club Añejo 7 Años",
    origin: "Santa Cruz del Norte, Cuba",
    tastingNotes: "Warm tobacco leaf, caramelized tropical fruit, dark cocoa & spice.",
    pairingSuggestion:
      "The classic Cuban companion to a Montecristo or evening vitola on the balcony.",
    mediaSlot: "spiritHavana",
  },
  {
    id: "rhum-jm",
    category: "rum",
    categoryLabel: "AOC Rhum Agricole",
    name: "Rhum J.M V.S.O.P",
    origin: "Macouba, Martinique",
    tastingNotes: "Pressed sugarcane juice, charred bourbon barrel, nutmeg & dried fig.",
    pairingSuggestion:
      "Savor neat or in an elevated Ti' Punch as the evening breeze cools Tourism Road.",
    mediaSlot: "spiritRhumJM",
  },
  {
    id: "kasa-kana-morena",
    category: "rum",
    categoryLabel: "Filipino Craft Rum",
    name: "Kasa Kaña Morena",
    origin: "Bukidnon · Philippine Archipelago",
    tastingNotes: "Fresh-pressed sugarcane, toasted coconut husk, rainforest oak & warm spice.",
    pairingSuggestion:
      "A proud Philippine small-batch pour — exceptional neat beside a hand-rolled cigar or Spanish Latté.",
    mediaSlot: "spiritKasaKana",
  },
];
