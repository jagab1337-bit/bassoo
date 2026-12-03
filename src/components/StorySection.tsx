import { MEDIA } from "@/data/media";
import { MediaFrame } from "./MediaFrame";

const STORY_STATS = [
  {
    value: "5.0 ★",
    label: "Google Rating",
    sub: "Unanimous 5-star guest reviews",
  },
  {
    value: "17 hrs",
    label: "Daily Ritual",
    sub: "9:00 AM espresso to 2:00 AM last pour",
  },
  {
    value: "6",
    label: "Island Signatures",
    sub: "Named for Siargao's breaks & coves",
  },
];

export function StorySection() {
  return (
    <section
      id="story"
      className="editorial-grain bg-cream py-20 text-oxblood sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <p className="eyebrow text-terracotta">
              Our Story · General Luna, Siargao
            </p>

            <h2 className="editorial-heading mt-4 text-4xl text-oxblood sm:text-5xl lg:text-[3.4rem]">
              Two moods, one upstairs room,
              <br />
              <span className="italic text-terracotta">
                from first espresso to last pour.
              </span>
            </h2>

            <div className="mt-8 grid gap-6 text-[15px] leading-relaxed text-oxblood/80 sm:grid-cols-2 sm:gap-8">
              <p>
                Most places in General Luna ask you to choose between morning
                clarity and late-night character. Perched on the second floor of
                Tourism Road near Prime Fit, Bassoo was built to hold both — a
                calm, fully air-conditioned indoor sanctuary when the island sun
                peaks, paired with an open-air tropical balcony overlooking the
                palms below.
              </p>
              <p>
                From 9:00 AM, the espresso bar pulls velvety Spanish lattés,
                Biscoff iced coffees, and all-day breakfast plates. At 4:00 PM,
                Happy Hours usher in Buy 1 Take 1 cocktails; by nightfall, the
                lights drop to deep crimson for seared Angus and lamb steaks,
                six Siargao signature cocktails, Japanese single malt, and
                hand-rolled cigars until 2:00 AM.
              </p>
            </div>

            {/* Service Pillars */}
            <div className="mt-8 flex flex-wrap gap-2.5 text-[11px] font-semibold tracking-[0.16em] text-oxblood/75 uppercase">
              <span className="border border-oxblood/18 bg-sand/70 px-3 py-1.5">
                Air-Conditioned Lounge
              </span>
              <span className="border border-oxblood/18 bg-sand/70 px-3 py-1.5">
                2nd-Floor Open Balcony
              </span>
              <span className="border border-oxblood/18 bg-sand/70 px-3 py-1.5">
                Dine-In · Takeout · Delivery
              </span>
            </div>

            {/* Three Editorial Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-oxblood/15 pt-8">
              {STORY_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl text-terracotta sm:text-4xl lg:text-[2.6rem]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[10px] font-semibold tracking-[0.2em] text-oxblood uppercase">
                    {stat.label}
                  </p>
                  <p className="mt-1 hidden text-xs text-oxblood/65 sm:block">
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Vertical Visual */}
          <div className="lg:col-span-5">
            <MediaFrame
              asset={MEDIA.storyVertical}
              tone="cream"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="aspect-[4/5] w-full"
            />
            <p className="mt-3 text-xs italic text-oxblood/65">
              Upstairs on Tourism Road, Barangay 3 Poblacion — step inside for
              crisp AC or take a balcony table above the street.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
