import Link from "next/link";
import Image from "next/image";
import { MEDIA } from "@/data/media";
import { VENUE } from "@/data/venue";
import { IS_TEMPORARY_PREVIEW_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="no-print border-t border-cream/12 bg-espresso text-cream"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              {MEDIA.brandMarkNight.src ? (
                <span className="relative h-11 w-16 shrink-0">
                  <Image
                    src={MEDIA.brandMarkNight.src}
                    alt="BASSOO Siargao martini glass and coffee cup emblem"
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </span>
              ) : null}
              <div>
                <p className="font-serif text-2xl leading-none tracking-[0.24em] text-cream uppercase">
                  BASSOO
                </p>
                <p className="mt-1.5 text-[10px] tracking-[0.24em] whitespace-nowrap text-amber uppercase">
                  Siargao · Coffee &amp; Bar
                </p>
              </div>
            </div>
            <p className="mt-3 text-[11px] tracking-[0.14em] text-cream/60 uppercase">
              Cafe by Day, Cocktails &amp; Cigars by Night
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-cream/68">
              {VENUE.address.full}.<br />
              {VENUE.address.wayfindingHeadline} —{" "}
              {VENUE.address.wayfindingDetail}
            </p>
          </div>

          {/* Hours Column */}
          <div className="md:col-span-4">
            <p className="eyebrow text-[10px] text-amber">Hours (GMT+8)</p>
            <ul className="mt-3 space-y-1.5 text-xs text-cream/75">
              <li>Tuesday – Sunday · 9:00 AM – 2:00 AM</li>
              <li>Specialty Cafe · 9:00 AM – 5:00 PM</li>
              <li className="text-amber-soft">
                Happy Hours (Buy 1 Take 1) · 4:00 PM – 8:00 PM
              </li>
              <li>Cocktails, Steaks &amp; Cigars · 5:00 PM – 2:00 AM</li>
              <li className="text-cream/50">Monday · Closed</li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <p className="eyebrow text-[10px] text-amber">Explore &amp; Connect</p>
            <ul className="mt-3 space-y-2 text-xs text-cream/78">
              <li>
                <Link href="/menu" className="hover:text-amber">
                  Table QR Menu (/menu)
                </Link>
              </li>
              <li>
                <Link href="/menu/qr" className="hover:text-amber">
                  Printable Table QR Card
                </Link>
              </li>
              <li>
                <a
                  href={VENUE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber"
                >
                  WhatsApp · {VENUE.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={VENUE.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber"
                >
                  Instagram · {VENUE.contact.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={VENUE.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber"
                >
                  Facebook · {VENUE.contact.facebookName}
                </a>
              </li>
              <li>
                <a
                  href={VENUE.googleMaps.placeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber"
                >
                  Google Maps · 5.0 ★
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Temporary Preview Notice */}
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-cream/10 pt-6 text-[11px] text-cream/50 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {VENUE.officialName} · General Luna,
            Siargao Island, Philippines.
          </p>

          {/* PREVIEW-NOTICE: Automatically hidden once NEXT_PUBLIC_SITE_URL points to the official custom domain, or delete this block cleanly. */}
          {IS_TEMPORARY_PREVIEW_URL ? (
            <p
              id="temporary-preview-domain-notice"
              className="text-[11px] text-cream/55"
            >
              Temporary preview link (<span className="text-cream/75">bassoo.vercel.app</span>) while the official{" "}
              <span className="font-serif italic text-amber-soft">bassoo.</span>{" "}
              domain is being finalized.
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
