import type { Metadata } from "next";
import { QrMenuClient } from "@/components/QrMenuClient";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Full Menu (Coffee, Brunch, Cocktails, Steaks & Cigars)",
  description:
    "Browse the full BASSOO Siargao Coffee Bar menu in Philippine Pesos (₱): specialty hot & iced coffee, breakfast, pasta, dinner steaks, six Siargao signature cocktails, beers, and hand-rolled cigars.",
  alternates: {
    canonical: `${SITE_URL}/menu`,
  },
};

export default function MenuPage() {
  return <QrMenuClient />;
}
