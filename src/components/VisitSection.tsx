"use client";

import {
  ArrowUpRight,
  Camera,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { MEDIA } from "@/data/media";
import { VENUE } from "@/data/venue";
import { useReserveModal } from "./AppProviders";
import { MediaFrame } from "./MediaFrame";

export function VisitSection() {
  const { openReserve } = useReserveModal();

  return (
    <section
      id="visit"
      className="editorial-grain border-t border-cream/10 bg-oxblood py-20 text-cream sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-cream/14 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-amber">
              Find Us · Barangay 3 Poblacion, General Luna
            </p>
            <h2 className="editorial-heading mt-3 text-4xl text-cream sm:text-5xl">
              Look up on{" "}
              <span className="italic text-amber-soft">Tourism Road.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-cream/74">
            {VENUE.address.full} —{" "}
            <strong className="font-medium text-amber-soft">
              {VENUE.address.wayfindingHeadline}
            </strong>
            .
          </p>
        </div>

        {/* Two-Column Wayfinding + Live Interactive Google Map */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: "Look Up! How to Find Us" Visual Card + Hours */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="border border-cream/14 bg-espresso/85">
              <MediaFrame
                asset={MEDIA.wayfindingLightbox}
                compact
                imgClassName="object-[50%_18%]"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="aspect-[16/10] w-full"
              />

              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-2 text-amber">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="eyebrow text-[10px]">
                    Look Up! How to Find Us
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-2xl text-cream sm:text-3xl">
                  2nd Floor, near Prime Fit
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-cream/78">
                  Walk along{" "}
                  <strong className="font-medium text-cream">
                    Tourism Road
                  </strong>{" "}
                  in Barangay 3 Poblacion right near Prime Fit. Look up above
                  Daytwelve Tattoo Studio on the ground floor for our{" "}
                  <strong className="font-medium text-amber-soft">
                    glowing red BASSOO lightbox sign
                  </strong>{" "}
                  and head up the stairs to the 2nd-floor balcony and AC lounge.
                </p>

                {/* Hours Summary */}
                <div className="mt-5 border-t border-cream/12 pt-4 text-xs">
                  <div className="flex items-center gap-2 font-semibold tracking-[0.16em] text-amber uppercase">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Operating Hours (Asia/Manila)</span>
                  </div>
                  <dl className="mt-2.5 space-y-1.5 text-cream/80">
                    <div className="flex justify-between gap-4">
                      <dt>Tuesday – Sunday</dt>
                      <dd className="font-medium text-cream">
                        9:00 AM – 2:00 AM
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 text-cream/65">
                      <dt>Specialty Cafe</dt>
                      <dd>9:00 AM – 5:00 PM</dd>
                    </div>
                    <div className="flex justify-between gap-4 text-amber-soft">
                      <dt>Happy Hours (Buy 1 Take 1)</dt>
                      <dd>4:00 PM – 8:00 PM</dd>
                    </div>
                    <div className="flex justify-between gap-4 text-cream/65">
                      <dt>Cocktails, Steaks &amp; Cigars</dt>
                      <dd>5:00 PM – 2:00 AM</dd>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-cream/10 pt-1.5 text-cream/55">
                      <dt>Monday</dt>
                      <dd>Closed</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Google Maps Embed + 5-Button Functional Contact Hub */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="relative min-h-[360px] flex-1 overflow-hidden border border-cream/16 bg-espresso">
              <iframe
                title="Google Maps location for BASSOO COFFEE BAR in General Luna, Siargao"
                src={VENUE.googleMaps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[360px] w-full border-0"
                allowFullScreen
              />
            </div>

            {/* Functional Contact & Action Hub */}
            <div className="border border-cream/14 bg-espresso/90 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="eyebrow text-[10px] text-amber">
                  Direct Contact &amp; Wayfinding Hub
                </p>
                <span className="text-xs text-cream/65">
                  {VENUE.contact.phoneDisplay}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                <a
                  href={VENUE.googleMaps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-directions-btn"
                  className="inline-flex items-center justify-between gap-2 bg-amber px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-espresso uppercase transition-colors hover:bg-amber-soft"
                >
                  <span className="inline-flex items-center gap-2">
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    Get Directions
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={VENUE.contact.phoneTel}
                  id="contact-call-btn"
                  className="inline-flex items-center justify-between gap-2 border border-cream/20 px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-cream uppercase transition-colors hover:border-amber hover:text-amber"
                >
                  <span className="inline-flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call Venue
                  </span>
                  <span className="text-[10px] opacity-65">+63 950</span>
                </a>

                <a
                  href={VENUE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-whatsapp-btn"
                  className="inline-flex items-center justify-between gap-2 border border-cream/20 px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-cream uppercase transition-colors hover:border-amber hover:text-amber"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={VENUE.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-instagram-btn"
                  className="inline-flex items-center justify-between gap-2 border border-cream/20 px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-cream uppercase transition-colors hover:border-amber hover:text-amber"
                >
                  <span className="inline-flex items-center gap-2">
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    Instagram
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={VENUE.contact.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="contact-messenger-btn"
                  className="inline-flex items-center justify-between gap-2 border border-cream/20 px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-cream uppercase transition-colors hover:border-amber hover:text-amber"
                >
                  <span className="inline-flex items-center gap-2">
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    FB Messenger
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  id="contact-reserve-btn"
                  onClick={() => openReserve()}
                  className="inline-flex items-center justify-center gap-2 border border-amber/65 bg-crimson/70 px-4 py-3 text-[11px] font-semibold tracking-[0.16em] text-cream uppercase transition-colors hover:bg-crimson"
                >
                  Reserve a Table →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
