"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Printer, QrCode } from "lucide-react";
import { MENU_CATEGORIES, type MenuBadge } from "@/data/menu";
import { useThemeMode } from "./AppProviders";

function renderBadge(badge: MenuBadge) {
  switch (badge) {
    case "dinner-only":
      return (
        <span
          key={badge}
          className="border border-crimson/35 bg-crimson/10 px-2 py-0.5 font-sans text-[9px] font-semibold tracking-[0.18em] text-crimson uppercase"
        >
          Dinner Only
        </span>
      );
    case "happy-hour":
      return (
        <span
          key={badge}
          className="border border-amber/55 bg-amber/15 px-2 py-0.5 font-sans text-[9px] font-semibold tracking-[0.18em] text-oxblood uppercase"
        >
          B1T1 · 4–8 PM
        </span>
      );
    case "hot-or-iced":
      return (
        <span
          key={badge}
          className="border border-oxblood/20 px-2 py-0.5 font-sans text-[9px] font-medium tracking-[0.16em] text-oxblood/70 uppercase"
        >
          Hot / Iced
        </span>
      );
    case "house-favorite":
      return (
        <span
          key={badge}
          className="border border-terracotta/30 px-2 py-0.5 font-sans text-[9px] font-medium tracking-[0.16em] text-terracotta uppercase"
        >
          Signature
        </span>
      );
  }
}

export function MenuTabs() {
  const { mode, mounted } = useThemeMode();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const effectiveId =
    selectedId ?? (mounted && mode === "day" ? "hot-coffee" : "signature-cocktails");

  const activeCategory =
    MENU_CATEGORIES.find((c) => c.id === effectiveId) ?? MENU_CATEGORIES[0];

  return (
    <section
      id="menu"
      className="editorial-grain border-t border-oxblood/10 bg-cream py-20 text-oxblood sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Column (Ember & Oak "The list, front to back.") */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <p className="eyebrow text-terracotta">Menu · Café to Late Bar</p>

            <h2 className="editorial-heading mt-3 text-4xl text-oxblood sm:text-5xl">
              The list,
              <br />
              <span className="italic text-terracotta">front to back.</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-oxblood/75">
              Specialty coffee, all-day breakfast, pastas, dinner steaks, six
              Siargao signature cocktails, and cold bottles. All prices in
              Philippine Pesos (<span className="font-medium">₱</span>).
            </p>

            {/* Category Tab Pills */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="mt-7 flex flex-wrap gap-2"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    id={`menu-tab-${category.id}`}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`menu-panel-${category.id}`}
                    onClick={() => setSelectedId(category.id)}
                    className={`border px-3.5 py-2 text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors ${
                      isActive
                        ? "border-crimson bg-crimson text-cream"
                        : "border-oxblood/18 bg-transparent text-oxblood/78 hover:border-oxblood/45 hover:text-oxblood"
                    }`}
                  >
                    {category.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Dedicated Table QR Menu Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-oxblood/12 pt-6">
              <Link
                href="/menu"
                id="open-qr-menu-page-cta"
                className="inline-flex items-center gap-2 bg-oxblood px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-cream uppercase transition-colors hover:bg-crimson"
              >
                <QrCode className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                <span>Full Table QR Menu</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>

              <Link
                href="/menu/qr"
                id="open-printable-qr-tent-cta"
                className="inline-flex items-center gap-1.5 border-b border-oxblood/35 pb-0.5 text-[11px] font-semibold tracking-[0.16em] text-oxblood/80 uppercase transition-colors hover:border-oxblood hover:text-oxblood"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Printable QR Card</span>
              </Link>
            </div>
          </div>

          {/* Right Editorial Menu List */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeCategory.id}
                id={`menu-panel-${activeCategory.id}`}
                role="tabpanel"
                aria-labelledby={`menu-tab-${activeCategory.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-oxblood/20 pb-4">
                  <h3 className="font-serif text-3xl text-oxblood sm:text-4xl">
                    {activeCategory.label}
                  </h3>
                  <span className="font-sans text-[10px] font-semibold tracking-[0.22em] text-oxblood/55 uppercase">
                    {activeCategory.items.length}{" "}
                    {activeCategory.items.length === 1 ? "Item" : "Items"}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-oxblood/70">
                  {activeCategory.subtitle}
                </p>

                <ul className="mt-6 divide-y divide-oxblood/12">
                  {activeCategory.items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-6 py-4.5"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-serif text-xl font-medium text-oxblood sm:text-[22px]">
                            {item.name}
                          </h4>
                          {item.badges?.map((b) => renderBadge(b))}
                        </div>
                        {item.description ? (
                          <p className="mt-1 text-xs leading-relaxed text-oxblood/68 sm:text-[13px]">
                            {item.description}
                          </p>
                        ) : null}
                      </div>

                      <div className="shrink-0 text-right">
                        {item.pricePhp !== null ? (
                          <span className="font-serif text-xl font-medium text-oxblood">
                            ₱{item.pricePhp.toLocaleString("en-PH")}
                          </span>
                        ) : (
                          <span className="font-sans text-[10px] tracking-[0.16em] text-oxblood/50 uppercase">
                            Ask server
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 border-t border-oxblood/12 pt-4 text-xs italic text-oxblood/60">
                  Selected classic and signature cocktails are Buy 1 Take 1
                  Tuesday through Sunday, 4:00 PM – 8:00 PM. Lamb Steak and
                  Angus Beefsteak are seared exclusively during evening dinner
                  service.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
