"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Moon, QrCode, Sun, X } from "lucide-react";
import { MEDIA } from "@/data/media";
import { useReserveModal, useThemeMode } from "./AppProviders";

const NAV_LINKS = [
  { href: "#story", label: "Story" },
  { href: "#signatures", label: "Signatures" },
  { href: "#humidor", label: "Humidor" },
  { href: "#menu", label: "Menu" },
  { href: "#happy-hours", label: "Happy Hours" },
  { href: "#visit", label: "Visit" },
];

export function Header() {
  const { mode, isManualOverride, status, mounted, toggleMode, resetToAuto } =
    useThemeMode();
  const { openReserve } = useReserveModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDay = mode === "day";

  return (
    <header
      id="site-header"
      style={{
        backgroundColor: "var(--chrome-bg)",
        borderColor: "var(--chrome-border)",
        color: "var(--chrome-text)",
      }}
      className="no-print mode-transition sticky top-0 z-40 border-b backdrop-blur-md"
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link
          href="/"
          id="header-logo-link"
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
        >
          {MEDIA.brandMarkDay.src && MEDIA.brandMarkNight.src ? (
            <span className="relative flex h-9 w-12 shrink-0 items-center justify-center sm:h-10 sm:w-14">
              <Image
                src={MEDIA.brandMarkDay.src}
                alt="BASSOO Siargao emblem"
                fill
                sizes="56px"
                priority
                className="logo-day object-contain transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <Image
                src={MEDIA.brandMarkNight.src}
                alt="BASSOO Siargao emblem"
                fill
                sizes="56px"
                priority
                className="logo-night object-contain transition-transform duration-300 group-hover:scale-[1.04]"
              />
            </span>
          ) : null}
          <span className="flex flex-col">
            <span className="font-serif text-xl leading-none font-medium tracking-[0.24em] whitespace-nowrap uppercase sm:text-[22px]">
              BASSOO
            </span>
            <span
              style={{ color: "var(--chrome-muted)" }}
              className="mt-1 hidden text-[9px] leading-none tracking-[0.24em] whitespace-nowrap uppercase sm:block"
            >
              Siargao · Coffee &amp; Bar
            </span>
          </span>
        </Link>

        {/* Desktop Editorial Section Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 xl:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{ color: "var(--chrome-muted)" }}
              className="text-[11px] font-medium tracking-[0.2em] uppercase transition-opacity hover:opacity-100"
            >
              {link.label}
            </a>
          ))}
          <Link
            href="/menu"
            id="header-qr-menu-link"
            style={{ color: "var(--chrome-muted)" }}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-opacity hover:opacity-100"
            title="Fast mobile & QR menu"
          >
            <QrCode className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
            <span>QR Menu</span>
          </Link>
        </nav>

        {/* Right Controls: Status Pill + Day/Night Toggle + Reserve */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Manila-time Status Pill */}
          <div
            id="manila-status-pill"
            title={
              mounted && status
                ? `${status.detailText} (${status.manilaTime} Manila Time)`
                : "Checking Manila Time (GMT+8)"
            }
            style={{ borderColor: "var(--chrome-border)" }}
            className="hidden items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] tracking-[0.06em] md:inline-flex"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                !mounted
                  ? "bg-amber/50"
                  : status?.isOpen
                    ? "bg-emerald-400"
                    : "bg-amber"
              }`}
            />
            <span className=" hidden font-medium lg:inline">
              {mounted && status
                ? status.pillText
                : "Checking Hours · PHT"}
            </span>
            <span className="font-medium lg:hidden">
              {mounted && status ? status.shortPillText : "Hours · PHT"}
            </span>
          </div>

          {/* Day / Night Mode Toggle */}
          <div className="flex items-center">
            <button
              type="button"
              id="day-night-toggle"
              onClick={toggleMode}
              aria-label={`Switch to ${isDay ? "Night (Cocktails & Cigars)" : "Day (Specialty Cafe)"} mode`}
              title={
                isManualOverride
                  ? `Manual ${isDay ? "Day" : "Night"} mode active (double-click Auto to sync with Manila time)`
                  : `Synced to Manila time (GMT+8) — click to preview ${isDay ? "Night" : "Day"} mode`
              }
              style={{ borderColor: "var(--chrome-border)" }}
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors hover:border-amber"
            >
              {isDay ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  <span className="hidden sm:inline">Day</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                  <span className="hidden sm:inline">Night</span>
                </>
              )}
            </button>
            {mounted && isManualOverride ? (
              <button
                type="button"
                id="reset-auto-mode-btn"
                onClick={resetToAuto}
                title="Return to live Philippine Time (GMT+8) automatic mode"
                style={{ color: "var(--chrome-muted)" }}
                className="ml-1 hidden text-[9px] tracking-[0.16em] underline decoration-dotted underline-offset-4 uppercase xl:inline"
              >
                Auto
              </button>
            ) : null}
          </div>

          {/* Reserve CTA */}
          <button
            type="button"
            id="header-reserve-btn"
            onClick={() => openReserve()}
            style={{
              borderColor: "var(--chrome-text)",
            }}
            className="border px-3.5 py-2 text-[11px] font-semibold tracking-[0.2em] uppercase transition-all hover:bg-amber hover:border-amber hover:text-espresso sm:px-4"
          >
            Reserve
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            id="mobile-menu-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          style={{
            backgroundColor: "var(--hero-bg)",
            borderColor: "var(--chrome-border)",
            color: "var(--hero-text)",
          }}
          className="border-t px-4 pt-4 pb-6 xl:hidden"
        >
          {/* Mobile Manila Status */}
          {mounted && status ? (
            <div
              style={{ borderColor: "var(--chrome-border)" }}
              className="mb-4 flex items-center justify-between rounded-sm border px-3.5 py-2.5 text-xs"
            >
              <span className="flex items-center gap-2 font-medium">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    status.isOpen ? "bg-emerald-400" : "bg-amber"
                  }`}
                />
                {status.pillText}
              </span>
              <span className="opacity-65">{status.manilaTime} PHT</span>
            </div>
          ) : null}

          <nav
            aria-label="Mobile navigation"
            className="grid grid-cols-2 gap-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{ borderColor: "var(--chrome-border)" }}
                className="border px-3.5 py-3 text-xs font-medium tracking-[0.18em] uppercase"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/menu"
              onClick={() => setMobileOpen(false)}
              style={{ borderColor: "var(--chrome-border)" }}
              className="col-span-2 flex items-center justify-center gap-2 border px-3.5 py-3 text-xs font-semibold tracking-[0.2em] uppercase"
            >
              <QrCode className="h-4 w-4" aria-hidden="true" />
              Open Full Table QR Menu (/menu)
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
