"use client";

import { useSyncExternalStore } from "react";
import { ArrowRight, X } from "lucide-react";
import { SHOW_PREVIEW_BANNER } from "@/lib/site";

const DISMISS_KEY = "bassoo-hh-bar-dismissed";
const dismissListeners = new Set<() => void>();

function subscribeDismiss(cb: () => void): () => void {
  dismissListeners.add(cb);
  return () => {
    dismissListeners.delete(cb);
  };
}

function getDismissClientSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function getDismissServerSnapshot(): boolean {
  return false;
}

export function PreviewBanner() {
  if (!SHOW_PREVIEW_BANNER) return null;

  return (
    <div className="no-print border-b border-cream/10 bg-espresso px-4 py-2 text-center text-[11px] tracking-[0.14em] text-cream/75 uppercase">
      Preview Edition · Official <span className="text-amber">bassoo.</span>{" "}
      custom domain launching soon
    </div>
  );
}

export function HappyHourBar() {
  const dismissed = useSyncExternalStore(
    subscribeDismiss,
    getDismissClientSnapshot,
    getDismissServerSnapshot
  );

  if (dismissed) return null;

  const handleDismiss = () => {
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    dismissListeners.forEach((cb) => cb());
  };

  return (
    <div
      id="happy-hours-topbar"
      role="region"
      aria-label="Happy Hours promotion"
      className="no-print relative z-50 border-b border-cream/12 bg-crimson text-cream"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-xs sm:text-[13px]">
          <span className="font-sans text-[10px] font-semibold tracking-[0.22em] text-amber uppercase">
            Happy Hours
          </span>
          <span className="hidden text-cream/40 sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="text-cream/95">
            Tue–Sun · 4 PM – 8 PM ·{" "}
            <strong className="font-medium text-amber-soft">
              Buy 1 Take 1
            </strong>{" "}
            Selected Classic &amp; Signature Cocktails
          </span>
          <a
            href="#happy-hours"
            id="topbar-happy-hours-cta"
            className="inline-flex items-center gap-1 border-b border-amber/60 pb-0.5 text-[11px] font-medium tracking-[0.14em] text-amber uppercase transition-colors hover:border-cream hover:text-cream"
          >
            View Details
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          id="dismiss-happy-hours-bar"
          onClick={handleDismiss}
          aria-label="Dismiss Happy Hours announcement"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-sm text-cream/70 transition-colors hover:bg-cream/10 hover:text-cream"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
