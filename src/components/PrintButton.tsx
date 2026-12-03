"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      id="print-qr-card-btn"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 bg-amber px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-espresso uppercase transition-colors hover:bg-amber-soft"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>Print Table Tent</span>
    </button>
  );
}
