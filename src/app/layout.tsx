import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { AppProviders } from "@/components/AppProviders";
import { JsonLd } from "@/components/JsonLd";
import { ReserveModal } from "@/components/ReserveModal";
import { VENUE } from "@/data/venue";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2A0B0B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "BASSOO Siargao Coffee Bar · Specialty Cafe by Day, Cocktails & Cigars by Night",
    template: "%s · BASSOO Siargao",
  },
  description:
    "2nd Floor on Tourism Road near Prime Fit, General Luna, Siargao. Air-conditioned specialty cafe from 9 AM, Buy 1 Take 1 Happy Hours (4–8 PM), dinner steaks, six Siargao signature cocktails, top-shelf whisky & hand-rolled cigars until 2 AM.",
  keywords: [
    "Bassoo Siargao",
    "Bassoo Coffee Bar",
    "General Luna cafe",
    "Siargao cocktail bar",
    "Siargao cigar bar",
    "Happy Hour Siargao",
    "Air conditioned cafe Siargao",
    "Tourism Road General Luna",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: SITE_URL,
    siteName: VENUE.officialName,
    title:
      "BASSOO Siargao Coffee Bar · Specialty Cafe, Cocktails & Cigars in General Luna",
    description:
      "Specialty coffee from 9 AM, Buy 1 Take 1 Happy Hours (4–8 PM), dinner steaks, top-shelf spirits & hand-rolled cigars until 2 AM — 2nd Floor, Tourism Road, General Luna.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BASSOO Siargao Coffee Bar",
    description:
      "Cafe by day, cocktail & cigar lounge by night — 2nd Floor, Tourism Road, General Luna, Siargao.",
  },
};

const NO_FLASH_THEME_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('bassoo-theme-override');
    if (saved === 'day' || saved === 'night') {
      document.documentElement.setAttribute('data-mode', saved);
      return;
    }
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Manila',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(new Date());
    var h = 20, m = 0;
    for (var i = 0; i < parts.length; i++) {
      if (parts[i].type === 'hour') h = parseInt(parts[i].value, 10) % 24;
      if (parts[i].type === 'minute') m = parseInt(parts[i].value, 10);
    }
    var mins = h * 60 + m;
    var mode = (mins >= 540 && mins < 1020) ? 'day' : 'night';
    document.documentElement.setAttribute('data-mode', mode);
  } catch (e) {
    document.documentElement.setAttribute('data-mode', 'night');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH_THEME_SCRIPT }} />
        <JsonLd />
      </head>
      <body className="min-h-screen antialiased">
        <AppProviders>
          {children}
          <ReserveModal />
        </AppProviders>
      </body>
    </html>
  );
}
