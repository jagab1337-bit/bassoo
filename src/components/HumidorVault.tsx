"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HUMIDOR_VAULT_ITEMS, type VaultItem } from "@/data/humidor";
import { MEDIA } from "@/data/media";
import { useReserveModal } from "./AppProviders";
import { MediaFrame } from "./MediaFrame";

type FilterCategory = "all" | VaultItem["category"];

const FILTERS: { id: FilterCategory; label: string }[] = [
  { id: "all", label: "All Vault & Humidor" },
  { id: "humidor", label: "Hand-Rolled Cigars" },
  { id: "whisky", label: "Japanese Whisky" },
  { id: "agave", label: "Tequila & Mezcal" },
  { id: "rum", label: "Cuban, Agricole & PH Rum" },
];

export function HumidorVault() {
  const { openReserve } = useReserveModal();
  const [filter, setFilter] = useState<FilterCategory>("all");

  const filteredItems = useMemo(() => {
    if (filter === "all") return HUMIDOR_VAULT_ITEMS;
    return HUMIDOR_VAULT_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: filteredItems.length > 2,
      align: "start",
    },
    [
      Autoplay({
        delay: 4800,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
    emblaApi.scrollTo(0);
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      emblaApi.plugins()?.autoplay?.stop();
    }
  }, [emblaApi, filter]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      id="humidor"
      aria-label="The Humidor and Top-Shelf Spirits Vault"
      className="editorial-grain border-t border-cream/10 bg-espresso py-20 text-cream sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-cream/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-amber">
              The Humidor &amp; Top-Shelf Vault · 5 PM – 2 AM
            </p>
            <h2 className="editorial-heading mt-3 text-4xl text-cream sm:text-5xl">
              Hand-rolled smoke{" "}
              <span className="italic text-amber">&amp; rare pours.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/72 sm:text-[15px]">
              Conditioned cedar-box cigars paired with Suntory&apos;s Yamazaki
              Distiller&apos;s Reserve, Nikka Coffey Grain Whisky, Clase Azul
              Reposado, Oaxacan 400 Conejos Mezcal, Havana Club 7,
              Martinique&apos;s Rhum J.M V.S.O.P, and Philippine small-batch
              Kasa Kaña Morena.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              id="humidor-reserve-cta"
              onClick={() => openReserve("cocktails-cigars")}
              className="border border-amber/70 px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-amber uppercase transition-colors hover:bg-amber hover:text-espresso"
            >
              Reserve Cigar Balcony
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                id="vault-prev-btn"
                onClick={scrollPrev}
                aria-label="Previous vault bottle or cigar"
                className="inline-flex h-10 w-10 items-center justify-center border border-cream/20 text-cream transition-colors hover:border-amber hover:text-amber"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                id="vault-next-btn"
                onClick={scrollNext}
                aria-label="Next vault bottle or cigar"
                className="inline-flex h-10 w-10 items-center justify-center border border-cream/20 text-cream transition-colors hover:border-amber hover:text-amber"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div
          role="tablist"
          aria-label="Filter humidor and spirits"
          className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-2"
        >
          {FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`shrink-0 border px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                  active
                    ? "border-amber bg-amber text-espresso"
                    : "border-cream/16 bg-transparent text-cream/72 hover:border-cream/40 hover:text-cream"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Vault Carousel */}
        <div ref={emblaRef} className="mt-8 overflow-hidden">
          <div className="-ml-5 flex touch-pan-y">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="min-w-0 shrink-0 grow-0 basis-[88%] pl-5 sm:basis-1/2 lg:basis-1/3"
              >
                <div className="group flex h-full flex-col border border-cream/12 bg-oxblood/50 transition-colors hover:border-amber/45">
                  <MediaFrame
                    asset={MEDIA[item.mediaSlot]}
                    compact
                    sizes="(max-width: 640px) 88vw, (max-width: 1024px) 50vw, 33vw"
                    className="aspect-[4/3] w-full"
                  />

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="eyebrow text-[10px] text-amber">
                        {item.categoryLabel}
                      </span>
                      <h3 className="mt-2 font-serif text-2xl text-cream sm:text-[1.7rem]">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-cream/55">
                        {item.origin}
                      </p>

                      <div className="mt-4 border-t border-cream/10 pt-3.5">
                        <p className="text-[10px] font-semibold tracking-[0.18em] text-cream/55 uppercase">
                          Tasting Profile
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-cream/85">
                          {item.tastingNotes}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-cream/10 pt-3.5">
                      <p className="text-[10px] font-semibold tracking-[0.18em] text-amber uppercase">
                        Recommended Pairing
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-cream/70">
                        {item.pairingSuggestion}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
