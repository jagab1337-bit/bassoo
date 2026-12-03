export interface GuestReview {
  id: string;
  quote: string;
  author: string;
  context: string;
  rating: number;
  platform: "Google Maps";
}

export const VERIFIED_REVIEWS: GuestReview[] = [
  {
    id: "google-airam-m",
    quote:
      "Really loved this place! The coffee is so good and the katsu was amazing too. Love the vibe, the space, and how friendly the staff are. Right in the heart of GL, so super convenient. Love that it's a cafe by day and a bar by night. Definitely coming back to try their whisky and cigars next time!",
    author: "Airam M",
    context: "5.0 ★ · Food 5/5 · Service 5/5 · Atmosphere 5/5",
    rating: 5,
    platform: "Google Maps",
  },
  {
    id: "google-jessica-way",
    quote:
      "Great drinks & very accommodating staff! Air conditioned too so it's a great stop for a cocktail, coffee or food.",
    author: "Jessica Way",
    context: "5.0 ★ · Dine-in · Food 5/5 · Service 5/5 · Atmosphere 5/5",
    rating: 5,
    platform: "Google Maps",
  },
  {
    id: "google-manuel-madonna",
    quote:
      "Rated 5 out of 5 across Food, Service, and Atmosphere.",
    author: "Manuel Madonna",
    context: "5.0 ★ Verified Rating · Google Maps",
    rating: 5,
    platform: "Google Maps",
  },
];
