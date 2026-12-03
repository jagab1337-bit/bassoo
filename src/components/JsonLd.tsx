import { VENUE } from "@/data/venue";
import { SITE_URL } from "@/lib/site";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["BarOrPub", "CafeOrCoffeeShop"],
    "@id": `${SITE_URL}/#venue`,
    name: VENUE.officialName,
    alternateName: VENUE.brandTitle,
    url: SITE_URL,
    telephone: VENUE.contact.phoneRaw,
    priceRange: "₱₱",
    servesCuisine: [
      "Specialty Coffee",
      "Craft Cocktails",
      "Breakfast & Brunch",
      "Pasta & Steaks",
    ],
    hasMenu: `${SITE_URL}/menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${VENUE.address.street} (${VENUE.address.wayfindingHeadline})`,
      addressLocality: VENUE.address.locality,
      addressRegion: VENUE.address.region,
      postalCode: VENUE.address.postalCode,
      addressCountry: VENUE.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: VENUE.coordinates.lat,
      longitude: VENUE.coordinates.lng,
    },
    hasMap: VENUE.googleMaps.placeUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "02:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: VENUE.rating.score,
      bestRating: "5",
      ratingCount: String(VENUE.rating.reviewCount),
    },
    sameAs: [
      VENUE.contact.instagramUrl,
      VENUE.contact.threadsUrl,
      VENUE.contact.facebookUrl,
      VENUE.googleMaps.placeUrl,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
