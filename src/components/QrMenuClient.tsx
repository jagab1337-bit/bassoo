"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  Printer,
  Search,
  X,
} from "lucide-react";
import { MENU_CATEGORIES, type MenuBadge } from "@/data/menu";
import { VENUE } from "@/data/venue";
import { useReserveModal, useThemeMode } from "./AppProviders";

function badgeLabel(badge: MenuBadge): string {
  switch (badge) {
    case "dinner-only":
      return "Dinner Only";
    case "happy-hour":
      return "B1T1 · 4–8 PM";
    case "hot-or-iced":
      return "Hot / Iced";
    case "house-favorite":
      return "Signature";
  }
}

export function QrMenuClient() {
  const { status, mounted } = useThemeMode();
  const { openReserve } = useReserveModal();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const visibleCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_CATEGORIES.filter((c) =>
      selectedCategory === "all" ? true : c.id === selectedCategory
    )
      .map((category) => ({
        ...category,
        items: q
          ? category.items.filter(
              (item) =>
                item.name.toLowerCase().includes(q) ||
                (item.description ?? "").toLowerCase().includes(q)
            )
          : category.items,
      }))
      .filter((category) => category.items.length > 0);
  }, [selectedCategory, query]);

  return (
    <div className="min-h-screen bg-cream text-oxblood">
      {/* Compact Sticky Mobile QR Header */}
      <header className="no-print sticky top-0 z-40 border-b border-oxblood/14 bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/"
            id="qr-menu-back-home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-oxblood/80 uppercase hover:text-oxblood"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>BASSOO</span>
          </Link>

          <div className="flex items-center gap-2">
            {mounted && status ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-oxblood/18 bg-sand/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-oxblood uppercase">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${
                    status.isOpen ? "bg-emerald-600" : "bg-terracotta"
                  }`}
                />
                {status.shortPillText}
              </span>
            ) : null}

            <button
              type="button"
              id="qr-menu-reserve-btn"
              onClick={() => openReserve()}
              className="bg-crimson px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-cream uppercase hover:bg-oxblood"
            >
              Reserve
            </button>
          </div>
        </div>

        {/* Sticky Horizontal Category Chip Rail */}
        <div
          role="tablist"
          aria-label="Filter QR menu categories"
          className="no-scrollbar mx-auto flex max-w-4xl gap-1.5 overflow-x-auto border-t border-oxblood/10 px-4 py-2.5 sm:px-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`shrink-0 border px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase ${
              selectedCategory === "all"
                ? "border-crimson bg-crimson text-cream"
                : "border-oxblood/18 bg-transparent text-oxblood/75"
            }`}
          >
            All Menu
          </button>
          {MENU_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 border px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase ${
                  active
                    ? "border-crimson bg-crimson text-cream"
                    : "border-oxblood/18 bg-transparent text-oxblood/75"
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Mobile-First Table Menu */}
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Title & Hours Banner */}
        <div className="border-b border-oxblood/18 pb-6">
          <p className="eyebrow text-terracotta">
            2nd Floor · Tourism Road, General Luna
          </p>
          <h1 className="editorial-heading mt-2 text-4xl text-oxblood sm:text-5xl">
            BASSOO <span className="italic text-terracotta">Table Menu.</span>
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-oxblood/72 sm:text-sm">
            Tue–Sun 9:00 AM – 2:00 AM · Closed Mondays · Cafe 9 AM–5 PM ·
            Cocktails, Steaks &amp; Cigars 5 PM–2 AM.
          </p>

          {/* Happy Hour Callout */}
          <div className="mt-4 border border-crimson/25 bg-crimson px-4 py-3 text-cream">
            <p className="font-sans text-[10px] font-semibold tracking-[0.22em] text-amber uppercase">
              Happy Hours · Tue–Sun · 4:00 PM – 8:00 PM
            </p>
            <p className="mt-0.5 text-xs text-cream/90 sm:text-sm">
              <strong>Buy 1 Take 1</strong> on selected Classic &amp; Siargao
              Signature Cocktails.
            </p>
          </div>

          {/* Search Input */}
          <div className="no-print relative mt-4">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-oxblood/45"
              aria-hidden="true"
            />
            <input
              id="qr-menu-search"
              type="text"
              inputMode="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search coffee, Cloud 9, steak, cigars, beer..."
              className="w-full border border-oxblood/22 bg-sand/55 py-2.5 pr-9 pl-10 text-sm text-oxblood placeholder:text-oxblood/45 focus:border-crimson focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-oxblood/60 hover:text-oxblood"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Category Sections */}
        <div className="mt-8 space-y-12">
          {visibleCategories.length === 0 ? (
            <p className="py-12 text-center text-sm text-oxblood/65">
              No menu items matched &ldquo;{query}&rdquo;.
            </p>
          ) : (
            visibleCategories.map((category) => (
              <section key={category.id} id={category.id}>
                <div className="flex items-baseline justify-between border-b border-oxblood/20 pb-2.5">
                  <h2 className="font-serif text-3xl text-oxblood">
                    {category.label}
                  </h2>
                  <span className="font-sans text-[10px] font-semibold tracking-[0.2em] text-oxblood/55 uppercase">
                    {category.items.length} Items
                  </span>
                </div>
                <p className="mt-2 text-xs text-oxblood/70">
                  {category.subtitle}
                </p>

                <ul className="mt-4 divide-y divide-oxblood/12">
                  {category.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-4 py-3.5"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="font-serif text-lg font-medium text-oxblood sm:text-xl">
                            {item.name}
                          </h3>
                          {item.badges?.map((b) => (
                            <span
                              key={b}
                              className={`border px-1.5 py-0.5 font-sans text-[9px] font-semibold tracking-[0.15em] uppercase ${
                                b === "dinner-only"
                                  ? "border-crimson/40 bg-crimson/10 text-crimson"
                                  : b === "happy-hour"
                                    ? "border-amber/60 bg-amber/20 text-oxblood"
                                    : "border-oxblood/20 text-oxblood/65"
                              }`}
                            >
                              {badgeLabel(b)}
                            </span>
                          ))}
                        </div>
                        {item.description ? (
                          <p className="mt-0.5 text-xs leading-relaxed text-oxblood/68">
                            {item.description}
                          </p>
                        ) : null}
                      </div>

                      <div className="shrink-0 text-right">
                        {item.pricePhp !== null ? (
                          <span className="font-serif text-lg font-medium text-oxblood">
                            ₱{item.pricePhp.toLocaleString("en-PH")}
                          </span>
                        ) : (
                          <span className="font-sans text-[10px] tracking-[0.14em] text-oxblood/50 uppercase">
                            Ask server
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))
          )}
        </div>

        {/* Bottom Takeout / Delivery / Table Contact Bar */}
        <footer className="no-print mt-14 border-t border-oxblood/18 pt-8">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <a
              href={VENUE.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-oxblood px-4 py-3 text-xs font-semibold tracking-[0.16em] text-cream uppercase hover:bg-crimson"
            >
              <MessageCircle className="h-4 w-4 text-amber" aria-hidden="true" />
              <span>WhatsApp Order / Table</span>
            </a>

            <a
              href={VENUE.contact.phoneTel}
              className="flex items-center justify-center gap-2 border border-oxblood/25 px-4 py-3 text-xs font-semibold tracking-[0.16em] text-oxblood uppercase hover:bg-oxblood hover:text-cream"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {VENUE.contact.phoneDisplay}</span>
            </a>

            <Link
              href="/menu/qr"
              className="flex items-center justify-center gap-2 border border-oxblood/25 px-4 py-3 text-xs font-semibold tracking-[0.16em] text-oxblood uppercase hover:bg-oxblood hover:text-cream"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print Table QR Card</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
