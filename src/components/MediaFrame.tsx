import Image from "next/image";
import type { MediaAsset } from "@/data/media";

interface MediaFrameProps {
  asset: MediaAsset;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "dark" | "cream";
  compact?: boolean;
}

/**
 * Renders authentic self-hosted Bassoo photography/video when available,
 * or a refined non-AI typographic editorial frame when an asset is gated behind a login wall.
 */
export function MediaFrame({
  asset,
  className = "",
  imgClassName = "object-center",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  tone = "dark",
  compact = false,
}: MediaFrameProps) {
  if (asset.videoSrc) {
    return (
      <div className={`relative overflow-hidden bg-espresso ${className}`}>
        <video
          src={asset.videoSrc}
          poster={asset.src ?? undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={asset.alt}
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10"
        />
      </div>
    );
  }

  if (asset.src) {
    return (
      <div className={`relative overflow-hidden bg-espresso ${className}`}>
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
        />
      </div>
    );
  }

  // Non-AI branded typographic editorial placeholder
  const isCream = tone === "cream";

  return (
    <div
      role="img"
      aria-label={asset.alt}
      className={`relative flex flex-col justify-between overflow-hidden select-none ${
        isCream
          ? "bg-gradient-to-br from-[#EFE7DA] via-[#E5DAC8] to-[#D9CCB7] text-oxblood"
          : "bg-gradient-to-br from-[#3A1010] via-[#240A0A] to-[#150C0A] text-cream"
      } ${compact ? "p-5" : "p-6 sm:p-8"} ${className}`}
    >
      {/* Subtle architectural corner frame */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-3 border ${
          isCream ? "border-oxblood/15" : "border-cream/14"
        }`}
      />
      {/* Warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-25 blur-3xl"
        style={{
          background: isCream ? "#8C271E" : "#D48C2E",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className={`eyebrow ${
            isCream ? "text-terracotta" : "text-amber"
          } text-[10px]`}
        >
          {asset.eyebrow}
        </span>
        <span
          className={`font-sans text-[9px] tracking-[0.24em] uppercase ${
            isCream ? "text-oxblood/45" : "text-cream/40"
          }`}
        >
          BASSOO
        </span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <p
          className={`font-serif italic leading-[1.08] ${
            compact ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
          } ${isCream ? "text-oxblood" : "text-cream"}`}
        >
          {asset.placeholderTitle}
        </p>
        <p
          className={`mt-2 max-w-xs text-xs leading-relaxed ${
            isCream ? "text-oxblood/72" : "text-cream/70"
          }`}
        >
          {asset.placeholderSubtitle}
        </p>
      </div>

      <div
        className={`relative z-10 flex items-center justify-between border-t pt-3 text-[10px] tracking-[0.18em] uppercase ${
          isCream
            ? "border-oxblood/12 text-oxblood/55"
            : "border-cream/12 text-cream/50"
        }`}
      >
        <span>General Luna · Siargao</span>
        <span>2F Tourism Rd</span>
      </div>
    </div>
  );
}
