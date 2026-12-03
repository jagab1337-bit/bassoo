import type { Metadata } from "next";
import Link from "next/link";
import QRCode from "qrcode";
import { ArrowLeft } from "lucide-react";
import { PrintButton } from "@/components/PrintButton";
import { VENUE } from "@/data/venue";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Printable Table QR Code",
  robots: {
    index: false,
    follow: true,
  },
};

export default async function MenuQrTentPage() {
  const menuUrl = `${SITE_URL}/menu`;
  const qrSvg = await QRCode.toString(menuUrl, {
    type: "svg",
    margin: 1,
    width: 260,
    color: {
      dark: "#2A0B0B",
      light: "#F7F3EC",
    },
  });

  return (
    <div className="min-h-screen bg-espresso px-4 py-10 text-cream sm:py-16">
      <div className="no-print mx-auto mb-8 flex max-w-md items-center justify-between gap-4">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-cream/75 uppercase hover:text-amber"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Menu</span>
        </Link>
        <PrintButton />
      </div>

      {/* Printable Table-Tent Card */}
      <article className="mx-auto max-w-md border-2 border-amber/60 bg-cream p-8 text-center text-oxblood shadow-2xl sm:p-10">
        <p className="eyebrow text-[10px] text-terracotta">
          2nd Floor · Tourism Road · General Luna
        </p>

        <h1 className="mt-2 font-serif text-4xl tracking-[0.22em] text-oxblood uppercase">
          BASSOO
        </h1>
        <p className="mt-1 text-[10px] font-semibold tracking-[0.24em] text-oxblood/65 uppercase">
          Siargao Coffee Bar
        </p>

        <div
          aria-label={`QR code linking to ${menuUrl}`}
          className="mx-auto my-7 flex h-64 w-64 items-center justify-center border border-oxblood/18 bg-[#F7F3EC] p-4"
          dangerouslySetInnerHTML={{ __html: qrSvg }}
        />

        <p className="font-serif text-2xl italic text-terracotta">
          Scan for Coffee, Cocktails &amp; Cigars
        </p>

        <p className="mt-2 text-xs leading-relaxed text-oxblood/72">
          Specialty Cafe 9 AM – 5 PM · Buy 1 Take 1 Happy Hours 4 PM – 8 PM ·
          Cocktails, Steaks &amp; Humidor 5 PM – 2 AM
        </p>

        <div className="mt-6 border-t border-oxblood/15 pt-4 text-[10px] tracking-[0.16em] text-oxblood/60 uppercase">
          <p>{menuUrl.replace(/^https?:\/\//, "")}</p>
          <p className="mt-1">{VENUE.contact.instagramHandle}</p>
        </div>
      </article>
    </div>
  );
}
