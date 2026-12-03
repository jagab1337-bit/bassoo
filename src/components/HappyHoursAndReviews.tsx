"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowUpRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { VERIFIED_REVIEWS } from "@/data/reviews";
import { VENUE } from "@/data/venue";
import { useReserveModal, useThemeMode } from "./AppProviders";

const WEEKLY_SCHEDULE = [
  {
    code: "01",
    days: "Tue – Sun",
    tag: "Specialty Cafe",
    title: "Morning Espresso, Lattés & All-Day Brunch",
    hours: "09:00 – 17:00",
    detail:
      "Hot & iced Spanish lattés, Biscoff coffee, avocado toast, protein bowls & Eggs All The Way inside chilled air-conditioning.",
    periodMatch: "cafe",
  },
  {
    code: "02",
    days: "Tue – Sun",
    tag: "Buy 1 Take 1",
    title: "Golden-Hour Happy Hours on the 2nd Floor",
    hours: "16:00 – 20:00",
    detail:
      "Buy 1 Take 1 on selected classic cocktails and Siargao signature pours — four full hours from afternoon surf check to dusk.",
    periodMatch: "happy-hour",
  },
  {
    code: "03",
    days: "Tue – Sun",
    tag: "Evening Lounge",
    title: "Dinner Steaks, Cocktails & Cedar Humidor",
    hours: "17:00 – 02:00",
    detail:
      "Lamb Steak & Angus Beefsteak seared for dinner, top-shelf Japanese whisky, craft rum & hand-rolled cigars until 2:00 AM.",
    periodMatch: "cocktails",
  },
  {
    code: "04",
    days: "Monday",
    tag: "Weekly Rest",
    title: "Closed Mondays · Reopens Tuesday 9:00 AM",
    hours: "Closed",
    detail:
      "Our baristas, chefs, and bartenders reset every Monday. Private Monday buyout inquiries welcome by advance arrangement.",
    periodMatch: "closed-monday",
  },
] as const;

export function HappyHoursAndReviews() {
  const { openReserve } = useReserveModal();
  const { status, mounted } = useThemeMode();
  const [selectedReview, setSelectedReview] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
    },
    [
      Autoplay({
        delay: 5000,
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
    const onSelect = () => setSelectedReview(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section
      id="happy-hours"
      className="editorial-grain border-t border-oxblood/12 bg-sand py-20 text-oxblood sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Weekly Rhythm & Happy Hours (Ember & Oak "This week at..." editorial rows) */}
        <div className="flex flex-col justify-between gap-6 border-b border-oxblood/18 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-terracotta">
              Weekly Rhythm &amp; Happy Hours
            </p>
            <h2 className="editorial-heading mt-3 text-4xl text-oxblood sm:text-5xl">
              This week at{" "}
              <span className="italic text-terracotta">Bassoo.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              id="book-happy-hour-btn"
              onClick={() => openReserve("happy-hour")}
              className="bg-crimson px-5 py-3 text-[11px] font-semibold tracking-[0.2em] text-cream uppercase transition-colors hover:bg-oxblood"
            >
              Reserve Happy Hour
            </button>
            <button
              type="button"
              id="book-private-event-btn"
              onClick={() => openReserve("private-group")}
              className="border border-oxblood/35 px-5 py-3 text-[11px] font-semibold tracking-[0.2em] text-oxblood uppercase transition-colors hover:border-oxblood hover:bg-oxblood hover:text-cream"
            >
              Book an Event
            </button>
          </div>
        </div>

        <div className="divide-y divide-oxblood/14 border-b border-oxblood/18">
          {WEEKLY_SCHEDULE.map((row) => {
            const isLive = mounted && status?.period === row.periodMatch;
            return (
              <div
                key={row.code}
                className={`grid items-center gap-4 py-7 transition-colors md:grid-cols-12 md:gap-8 ${
                  isLive ? "bg-cream/65 px-4 -mx-4 sm:px-6 sm:-mx-6" : ""
                }`}
              >
                <div className="flex items-baseline gap-4 md:col-span-3">
                  <span className="font-serif text-3xl text-terracotta sm:text-4xl">
                    {row.code}
                  </span>
                  <div>
                    <p className="font-sans text-[10px] font-semibold tracking-[0.22em] text-oxblood/65 uppercase">
                      {row.days}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-terracotta">
                      {row.tag}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-serif text-2xl text-oxblood sm:text-[1.65rem]">
                      {row.title}
                    </h3>
                    {isLive ? (
                      <span className="bg-crimson px-2.5 py-0.5 font-sans text-[9px] font-semibold tracking-[0.2em] text-amber-soft uppercase">
                        Happening Now
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-oxblood/72 sm:text-sm">
                    {row.detail}
                  </p>
                </div>

                <div className="flex items-center justify-between md:col-span-3 md:justify-end">
                  <span className="font-sans text-xs font-semibold tracking-[0.18em] text-oxblood uppercase">
                    {row.hours}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Part 2: Verified 5.0-Star Guest Reviews Carousel */}
        <div
          id="reviews"
          aria-roledescription="carousel"
          aria-label="Verified 5.0-Star Google Guest Reviews"
          className="mt-20"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2">
                <div
                  className="flex items-center gap-0.5 text-amber"
                  aria-label="5.0 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-terracotta text-terracotta"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="eyebrow text-terracotta">
                  5.0 / 5.0 on Google Maps
                </span>
              </div>

              <h3 className="editorial-heading mt-2 text-3xl text-oxblood sm:text-4xl">
                Words from{" "}
                <span className="italic text-terracotta">upstairs.</span>
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={VENUE.googleMaps.writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="leave-google-review-cta"
                className="inline-flex items-center gap-2 border border-oxblood/30 bg-cream px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-oxblood uppercase transition-colors hover:border-oxblood hover:bg-oxblood hover:text-cream"
              >
                <span>Leave Us a Review on Google</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  id="reviews-prev-btn"
                  onClick={scrollPrev}
                  aria-label="Previous guest review"
                  className="inline-flex h-9 w-9 items-center justify-center border border-oxblood/25 text-oxblood transition-colors hover:bg-oxblood hover:text-cream"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  id="reviews-next-btn"
                  onClick={scrollNext}
                  aria-label="Next guest review"
                  className="inline-flex h-9 w-9 items-center justify-center border border-oxblood/25 text-oxblood transition-colors hover:bg-oxblood hover:text-cream"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div ref={emblaRef} className="mt-8 overflow-hidden">
            <div className="-ml-5 flex touch-pan-y">
              {VERIFIED_REVIEWS.map((review, idx) => (
                <blockquote
                  key={review.id}
                  aria-roledescription="slide"
                  aria-label={`Review ${idx + 1} of ${VERIFIED_REVIEWS.length}`}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-5 md:basis-1/2"
                >
                  <div className="flex h-full flex-col justify-between border border-oxblood/14 bg-cream p-7 sm:p-9">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: review.rating }).map((_, s) => (
                            <Star
                              key={s}
                              className="h-3.5 w-3.5 fill-amber text-amber"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="font-sans text-[10px] tracking-[0.2em] text-oxblood/50 uppercase">
                          {review.platform}
                        </span>
                      </div>

                      <p className="mt-5 font-serif text-2xl leading-snug italic text-oxblood sm:text-[1.7rem]">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <footer className="mt-6 flex items-center justify-between border-t border-oxblood/10 pt-4 text-xs">
                      <span className="font-semibold tracking-[0.16em] text-oxblood uppercase">
                        {review.author}
                      </span>
                      <span className="text-oxblood/60">{review.context}</span>
                    </footer>
                  </div>
                </blockquote>
              ))}
            </div>
          </div>

          {VERIFIED_REVIEWS.length > 1 ? (
            <div className="mt-5 flex items-center gap-2">
              {VERIFIED_REVIEWS.map((r, idx) => (
                <button
                  key={r.id}
                  type="button"
                  aria-label={`Go to review ${idx + 1}`}
                  onClick={() => emblaApi?.scrollTo(idx)}
                  className={`h-1.5 transition-all ${
                    selectedReview === idx
                      ? "w-7 bg-terracotta"
                      : "w-2.5 bg-oxblood/20"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
