"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MEDIA } from "@/data/media";
import { SIGNATURE_COCKTAILS } from "@/data/signatures";
import { useReserveModal } from "./AppProviders";
import { MediaFrame } from "./MediaFrame";

export function SignaturesCarousel() {
  const { openReserve } = useReserveModal();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      dragFree: false,
    },
    [
      Autoplay({
        delay: 4200,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  useEffect(() => {
    if (!emblaApi) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      emblaApi.plugins()?.autoplay?.stop();
    }
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  return (
    <section
      id="signatures"
      aria-roledescription="carousel"
      aria-label="The Six Siargao Signature Cocktails"
      className="editorial-grain bg-crimson py-20 text-cream sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-cream/14 pb-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-amber">
              House Signatures · Siargao in Six Glasses
            </p>
            <h2 className="editorial-heading mt-3 text-4xl text-cream sm:text-5xl">
              Six drinks inspired{" "}
              <span className="italic text-amber-soft">by the island.</span>
            </h2>
          </div>

          <div className="flex items-center justify-between gap-6 md:justify-end">
            <p className="max-w-xs text-xs leading-relaxed text-cream/72">
              Named after the breaks, coves, and bridges around Siargao.
              Selected signatures join{" "}
              <strong className="font-medium text-amber-soft">
                Buy 1 Take 1 Happy Hours
              </strong>{" "}
              (Tue–Sun, 4–8 PM).
            </p>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                id="signatures-prev-btn"
                onClick={scrollPrev}
                aria-label="Previous signature cocktail"
                className="inline-flex h-10 w-10 items-center justify-center border border-cream/22 text-cream transition-colors hover:border-amber hover:bg-amber hover:text-espresso"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                id="signatures-next-btn"
                onClick={scrollNext}
                aria-label="Next signature cocktail"
                className="inline-flex h-10 w-10 items-center justify-center border border-cream/22 text-cream transition-colors hover:border-amber hover:bg-amber hover:text-espresso"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Embla Viewport */}
        <div ref={emblaRef} className="mt-10 overflow-hidden">
          <div className="-ml-5 flex touch-pan-y">
            {SIGNATURE_COCKTAILS.map((drink) => (
              <article
                key={drink.slug}
                aria-roledescription="slide"
                className="min-w-0 shrink-0 grow-0 basis-[86%] pl-5 sm:basis-1/2 lg:basis-1/3"
              >
                <div className="group flex h-full flex-col border border-cream/14 bg-oxblood/75 transition-colors duration-300 hover:border-amber/50">
                  <div className="relative">
                    <MediaFrame
                      asset={MEDIA[drink.mediaSlot]}
                      compact
                      sizes="(max-width: 640px) 86vw, (max-width: 1024px) 50vw, 33vw"
                      className="aspect-[4/4.6] w-full"
                    />
                    {drink.happyHourEligible ? (
                      <span className="absolute top-3 right-3 z-20 bg-espresso/90 px-2.5 py-1 text-[9px] font-semibold tracking-[0.2em] text-amber uppercase backdrop-blur-xs">
                        Happy Hour · B1T1
                      </span>
                    ) : null}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-sans text-[10px] font-semibold tracking-[0.24em] text-amber uppercase">
                          No. {drink.number} · {drink.inspirationSpot}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-3xl text-cream">
                        {drink.name}
                      </h3>

                      <p className="mt-1 text-[11px] font-medium tracking-[0.16em] text-cream/65 uppercase">
                        {drink.baseSpirit}
                      </p>

                      <p className="mt-3.5 text-sm leading-relaxed text-cream/80">
                        {drink.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-cream/12 pt-4 text-xs">
                      <span className="italic text-cream/65">
                        {drink.profileNotes}
                      </span>
                      <button
                        type="button"
                        onClick={() => openReserve("happy-hour")}
                        className="text-[10px] font-semibold tracking-[0.2em] text-amber uppercase transition-colors hover:text-cream"
                      >
                        Book Table →
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Progress Dots */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Signature cocktail slides"
            className="flex items-center gap-2"
          >
            {SIGNATURE_COCKTAILS.map((drink, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={drink.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Jump to ${drink.name}`}
                  onClick={() => scrollTo(idx)}
                  className={`h-1.5 transition-all duration-300 ${
                    active
                      ? "w-8 bg-amber"
                      : "w-2.5 bg-cream/25 hover:bg-cream/50"
                  }`}
                />
              );
            })}
          </div>

          <span className="font-sans text-[10px] tracking-[0.22em] text-cream/60 uppercase">
            0{selectedIndex + 1} / 0{SIGNATURE_COCKTAILS.length}
          </span>
        </div>
      </div>
    </section>
  );
}
