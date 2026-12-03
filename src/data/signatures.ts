import type { MediaSlotId } from "./media";

export interface SignatureCocktail {
  number: string;
  slug: string;
  name: string;
  inspirationSpot: string;
  baseSpirit: string;
  profileNotes: string;
  description: string;
  happyHourEligible: boolean;
  pricePhp: number | null;
  mediaSlot: MediaSlotId;
}

export const SIGNATURE_COCKTAILS: SignatureCocktail[] = [
  {
    number: "01",
    slug: "cloud-9",
    name: "Cloud 9",
    inspirationSpot: "Cloud 9 Boardwalk",
    baseSpirit: "Vodka · Strawberry",
    profileNotes: "Silky · Sunlit Berry · Crisp Finish",
    description:
      "Inspired by Siargao's iconic surfing break — a dreamy, clean blend of chilled vodka and ripe strawberry balanced for warm Pacific evenings.",
    happyHourEligible: true,
    pricePhp: null,
    mediaSlot: "sigCloud9",
  },
  {
    number: "02",
    slug: "alegria",
    name: "Alegria",
    inspirationSpot: "Alegria Beach, North Siargao",
    baseSpirit: "Bacardi · Pineapple",
    profileNotes: "Tropical · Bright · Unhurried",
    description:
      "A bright tropical blend of Bacardi rum and golden pineapple inspired by the quiet white-sand shoreline and laid-back charm of northern Alegria.",
    happyHourEligible: true,
    pricePhp: null,
    mediaSlot: "sigAlegria",
  },
  {
    number: "03",
    slug: "pacifico",
    name: "Pacifico",
    inspirationSpot: "Pacifico Coastline",
    baseSpirit: "Gin · Cointreau",
    profileNotes: "Botanical · Orange Peel · Brisk",
    description:
      "A refreshing, high-clarity mix of botanical gin and Cointreau orange liqueur inspired by the open swells along Siargao's Pacific coast.",
    happyHourEligible: true,
    pricePhp: null,
    mediaSlot: "sigPacifico",
  },
  {
    number: "04",
    slug: "secret-beach",
    name: "Secret Beach",
    inspirationSpot: "Malinao Hidden Cove",
    baseSpirit: "Vodka · Secret Twist",
    profileNotes: "Lush · Aromatic · Mysterious",
    description:
      "A cool tropical escape built on smooth vodka with Bassoo's house secret twist — refreshing on the first sip, layered on the finish.",
    happyHourEligible: true,
    pricePhp: null,
    mediaSlot: "sigSecretBeach",
  },
  {
    number: "05",
    slug: "magpupungco",
    name: "Magpupungco",
    inspirationSpot: "Magpupungco Rock Pools",
    baseSpirit: "Jim Beam · Hibiscus",
    profileNotes: "Ruby Floral · Warm Oak · Balanced Tart",
    description:
      "A smooth marriage of Jim Beam bourbon and tart crimson hibiscus inspired by the emerald-and-stone geometry of Magpupungco's tidal rock pools.",
    happyHourEligible: true,
    pricePhp: null,
    mediaSlot: "sigMagpupungco",
  },
  {
    number: "06",
    slug: "afam-bridge",
    name: "Afam Bridge",
    inspirationSpot: "Catangnan Golden Hour",
    baseSpirit: "Bourbon Whiskey",
    profileNotes: "Amber · Spirit-Forward · Sunset Warmth",
    description:
      "A composed, spirit-forward bourbon whiskey pour inspired by golden hour over Catangnan's Afam Bridge — built to carry dusk into the night.",
    happyHourEligible: true,
    pricePhp: null,
    mediaSlot: "sigAfamBridge",
  },
];
