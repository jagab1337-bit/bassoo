"use client";

import Image from "next/image";
import { MEDIA, type MediaSlotId } from "@/data/media";
import { useThemeMode } from "./AppProviders";
import { MediaFrame } from "./MediaFrame";

interface BentoPillar {
  letter: string;
  highlightName: string;
  title: string;
  description: string;
  href: string;
  mediaSlot: MediaSlotId;
  actionMode?: "day" | "night";
}

const BENTO_PILLARS: BentoPillar[] = [
  {
    letter: "B",
    highlightName: "Menu",
    title: "All-Day Kitchen & Bar",
    description:
      "Avocado toast & Eggs All The Way at 9 AM; pasta, Spam fries, Lamb Steak & Angus Beefsteak after dark.",
    href: "#menu",
    mediaSlot: "bentoMenu",
  },
  {
    letter: "A",
    highlightName: "Day",
    title: "Specialty Cafe Sanctuary",
    description:
      "Hot & iced Spanish lattés, Biscoff pours, matcha & crisp air-conditioning through the midday heat.",
    href: "#hero",
    mediaSlot: "bentoDay",
    actionMode: "day",
  },
  {
    letter: "S",
    highlightName: "Night",
    title: "Late-Night Cocktail Lounge",
    description:
      "Buy 1 Take 1 Happy Hours from 4 PM, flowing into crimson lights and island signatures until 2 AM.",
    href: "#signatures",
    mediaSlot: "bentoNight",
    actionMode: "night",
  },
  {
    letter: "S",
    highlightName: "Cigars",
    title: "Cedar Humidor & Spirits",
    description:
      "Hand-rolled cigars on the 2nd-floor balcony alongside Yamazaki, Clase Azul & Kasa Kaña Morena.",
    href: "#humidor",
    mediaSlot: "bentoCigars",
  },
  {
    letter: "O",
    highlightName: "Visit Us",
    title: "2nd Floor · Tourism Road",
    description:
      "Near Prime Fit, above the tattoo shop in Barangay 3 Poblacion — look up for the red BASSOO sign.",
    href: "#visit",
    mediaSlot: "bentoVisit",
  },
  {
    letter: "O",
    highlightName: "Reviews",
    title: "5.0 ★ Rated on Google",
    description:
      "Celebrated by travelers and locals alike as General Luna's favorite cafe-by-day, bar-by-night hideaway.",
    href: "#happy-hours",
    mediaSlot: "bentoReviews",
  },
];

export function PillarBento() {
  const { setMode } = useThemeMode();

  return (
    <section
      id="experience"
      className="editorial-grain bg-sand py-20 text-oxblood sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column + Feature Visual (matching Ember & Oak split bento) */}
          <div className="lg:col-span-5">
            <p className="eyebrow text-terracotta">
              B · A · S · S · O · O · The Six Pillars
            </p>
            <h2 className="editorial-heading mt-3 text-4xl text-oxblood sm:text-5xl">
              Six reasons to stay{" "}
              <span className="italic text-terracotta">a little longer.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-oxblood/78">
              Everything at Bassoo is arranged around unhurried transitions — a
              morning flat white that turns into lunch, a 4 PM Buy 1 Take 1
              round on the balcony, and a final bourbon pour well past midnight.
            </p>

            <div className="mt-8">
              <MediaFrame
                asset={MEDIA.happyHoursPoster}
                tone="dark"
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="aspect-[4/3] w-full"
              />
              <p className="mt-2.5 text-[11px] tracking-[0.14em] text-oxblood/65 uppercase">
                Mirrored from @bassoo_siargao · Menu · Day · Night · Cigars ·
                Visit Us · Reviews
              </p>
            </div>
          </div>

          {/* Right 6-Tile B-A-S-S-O-O Architectural Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {BENTO_PILLARS.map((pillar, idx) => {
              const asset = MEDIA[pillar.mediaSlot];
              return (
                <a
                  key={`${pillar.letter}-${pillar.highlightName}-${idx}`}
                  href={pillar.href}
                  onClick={() => {
                    if (pillar.actionMode) {
                      setMode(pillar.actionMode);
                    }
                  }}
                  className="group relative flex min-h-[215px] flex-col justify-between overflow-hidden border border-oxblood/15 bg-oxblood p-6 text-cream transition-transform duration-300 hover:-translate-y-0.5"
                >
                  {/* Real Bassoo photo backdrop when available */}
                  {asset.src ? (
                    <>
                      <Image
                        src={asset.src}
                        alt={asset.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, 30vw"
                        className="object-cover opacity-45 transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-espresso/95 via-oxblood/70 to-espresso/45"
                      />
                    </>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-crimson/85 via-oxblood to-espresso transition-opacity group-hover:opacity-95"
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-amber/55 bg-espresso/60 font-serif text-base font-semibold text-amber">
                      {pillar.letter}
                    </span>
                    <span className="font-sans text-[10px] font-semibold tracking-[0.22em] text-amber-soft uppercase">
                      {pillar.highlightName}
                    </span>
                  </div>

                  <div className="relative z-10 mt-8">
                    <h3 className="font-serif text-2xl text-cream transition-colors group-hover:text-amber-soft">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-cream/78">
                      {pillar.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
