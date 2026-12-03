"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MEDIA } from "@/data/media";
import { VENUE } from "@/data/venue";
import { useReserveModal, useThemeMode } from "./AppProviders";
import { MediaFrame } from "./MediaFrame";

export function Hero() {
  const { mode } = useThemeMode();
  const { openReserve } = useReserveModal();
  const isDay = mode === "day";

  const heroAsset = isDay ? MEDIA.heroDay : MEDIA.heroNight;

  return (
    <section
      id="hero"
      style={{
        backgroundColor: "var(--hero-bg)",
        color: "var(--hero-text)",
      }}
      className="editorial-grain mode-transition relative overflow-hidden border-b border-current/10"
    >
      {/* Subtle warm radial light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background: isDay
            ? "radial-gradient(circle at 75% 28%, rgba(212, 140, 46, 0.14), transparent 55%)"
            : "radial-gradient(circle at 75% 32%, rgba(74, 18, 18, 0.55), transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Copy Column */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <p
                  style={{ color: "var(--hero-accent)" }}
                  className="eyebrow mb-5"
                >
                  {isDay
                    ? "Specialty Cafe · All-Day Brunch · Air-Conditioned"
                    : "Cocktails · Hand-Rolled Cigars · Late Nights"}
                </p>

                <h1 className="editorial-heading text-5xl sm:text-6xl lg:text-[4.55rem]">
                  {isDay ? (
                    <>
                      Slow Mornings,
                      <br />
                      <span
                        style={{ color: "var(--hero-accent)" }}
                        className="italic"
                      >
                        Island Sanctuary.
                      </span>
                    </>
                  ) : (
                    <>
                      Where the Island
                      <br />
                      <span
                        style={{ color: "var(--hero-accent)" }}
                        className="italic"
                      >
                        Night Begins.
                      </span>
                    </>
                  )}
                </h1>

                <p
                  style={{ color: "var(--hero-muted)" }}
                  className="mt-6 max-w-xl text-base leading-relaxed sm:text-[17px]"
                >
                  {isDay
                    ? "Step up from Tourism Road into chilled indoor air-conditioning or catch the morning breeze on our 2nd-floor balcony. Pulling specialty espresso, Spanish lattés, and post-surf plates from 9:00 AM — before the cocktails and cigars take over at dusk."
                    : "Upstairs on Tourism Road — near Prime Fit, beneath the glowing red BASSOO sign. An air-conditioned lounge and open-air tropical balcony pouring six Siargao signature cocktails, seared dinner steaks, top-shelf whisky, and hand-rolled cigars until 2:00 AM."}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary & Secondary Editorial Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                id="hero-explore-menu-cta"
                style={{
                  backgroundColor: "var(--hero-btn-bg)",
                  color: "var(--hero-btn-text)",
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                id="hero-reserve-table-cta"
                onClick={() =>
                  openReserve(isDay ? "cafe" : "cocktails-cigars")
                }
                style={{ borderColor: "var(--hero-border)" }}
                className="inline-flex items-center justify-center border px-6 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase transition-colors hover:border-amber hover:text-amber"
              >
                Reserve a Table
              </button>
            </div>

            {/* Subtle Mode Switch Hint */}
            <div
              style={{ borderColor: "var(--hero-border)" }}
              className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t pt-6 text-xs"
            >
              <div>
                <p
                  style={{ color: "var(--hero-accent)" }}
                  className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase"
                >
                  09:00 – 17:00
                </p>
                <p className="mt-1 font-serif text-base">Specialty Cafe</p>
              </div>
              <div>
                <p
                  style={{ color: "var(--hero-accent)" }}
                  className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase"
                >
                  16:00 – 20:00
                </p>
                <p className="mt-1 font-serif text-base">Buy 1 Take 1</p>
              </div>
              <div>
                <p
                  style={{ color: "var(--hero-accent)" }}
                  className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase"
                >
                  17:00 – 02:00
                </p>
                <p className="mt-1 font-serif text-base">Bar &amp; Cigars</p>
              </div>
            </div>
          </div>

          {/* Right Vertical Visual Frame + Caption */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={heroAsset.slot}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <MediaFrame
                  asset={heroAsset}
                  priority
                  tone={isDay ? "cream" : "dark"}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="aspect-[4/5] w-full shadow-2xl"
                />
              </motion.div>
            </AnimatePresence>

            <div
              style={{
                color: "var(--hero-muted)",
                borderColor: "var(--hero-border)",
              }}
              className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[10px] font-medium tracking-[0.2em] uppercase"
            >
              <span>{VENUE.hours.summary}</span>
              <span>2F · Near Prime Fit</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
