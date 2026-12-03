"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, MessageCircle, Send, X } from "lucide-react";
import {
  buildReservationMessage,
  buildWhatsAppReservationUrl,
  RESERVATION_EXPERIENCES,
  SEATING_OPTIONS,
  validateReservation,
  type ReservationExperience,
  type SeatingPreference,
} from "@/lib/booking";
import { getDefaultReservationDateISO, isMondayISODate } from "@/lib/time";
import { VENUE } from "@/data/venue";
import { useReserveModal } from "./AppProviders";

const PARTY_SIZES = [
  "1 Guest",
  "2 Guests",
  "3 Guests",
  "4 Guests",
  "5 Guests",
  "6 Guests",
  "7–10 Guests",
  "11+ Guests (Private / Group)",
];

export function ReserveModal() {
  const { isOpen, defaultExperience, closeReserve } = useReserveModal();
  if (!isOpen) return null;

  return (
    <ReserveModalDialog
      key={defaultExperience}
      initialExperience={defaultExperience}
      closeReserve={closeReserve}
    />
  );
}

function ReserveModalDialog({
  initialExperience,
  closeReserve,
}: {
  initialExperience: ReservationExperience;
  closeReserve: () => void;
}) {
  const minDateISO = useMemo(() => getDefaultReservationDateISO(new Date()), []);

  const [experience, setExperience] =
    useState<ReservationExperience>(initialExperience);
  const [dateISO, setDateISO] = useState<string>(minDateISO);
  const [preferredTimeSlot, setPreferredTimeSlot] = useState<string>("6:00 PM");
  const [partySize, setPartySize] = useState<string>("2 Guests");
  const [seating, setSeating] = useState<SeatingPreference>("indoor-ac");
  const [guestName, setGuestName] = useState<string>("");
  const [contactInfo, setContactInfo] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [copiedChannel, setCopiedChannel] = useState<"fb" | "ig" | null>(null);

  const selectedExpObj = useMemo(
    () =>
      RESERVATION_EXPERIENCES.find((e) => e.id === experience) ??
      RESERVATION_EXPERIENCES[0],
    [experience]
  );

  const effectiveTimeSlot = selectedExpObj.timeSlots.includes(preferredTimeSlot)
    ? preferredTimeSlot
    : selectedExpObj.timeSlots[0];

  // Lock body scroll & listen for Escape
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeReserve();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeReserve]);

  const mondaySelected = dateISO ? isMondayISODate(dateISO) : false;

  const advanceMondayToTuesday = () => {
    if (!dateISO) return;
    const [y, m, d] = dateISO.split("-").map((v) => Number.parseInt(v, 10));
    const utc = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
    utc.setUTCDate(utc.getUTCDate() + 1);
    const next = `${utc.getUTCFullYear()}-${String(utc.getUTCMonth() + 1).padStart(2, "0")}-${String(utc.getUTCDate()).padStart(2, "0")}`;
    setDateISO(next);
    setError(null);
  };

  const payload = {
    experience,
    dateISO,
    timeSlot: effectiveTimeSlot,
    partySize,
    seating,
    guestName,
    contactInfo,
    notes,
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateReservation(payload);
    if (!check.valid) {
      setError(check.error ?? "Please check your booking details.");
      return;
    }
    setError(null);
    const url = buildWhatsAppReservationUrl(payload);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSocialDM = async (channel: "fb" | "ig") => {
    const check = validateReservation(payload);
    if (!check.valid) {
      setError(check.error ?? "Please check your booking details.");
      return;
    }
    setError(null);
    const message = buildReservationMessage(payload);
    try {
      await navigator.clipboard.writeText(message);
      setCopiedChannel(channel);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
    const targetUrl =
      channel === "fb"
        ? VENUE.contact.messengerUrl
        : VENUE.contact.instagramUrl;
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      id="reservation-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeReserve();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-6"
    >
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto border border-cream/18 bg-espresso text-cream shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-cream/12 bg-espresso/95 px-6 py-5 backdrop-blur-md">
          <div>
            <p className="eyebrow text-[10px] text-amber">
              BASSOO · 2F Tourism Road, General Luna
            </p>
            <h2
              id="reservation-modal-title"
              className="mt-1 font-serif text-3xl text-cream"
            >
              Reserve a Table{" "}
              <span className="italic text-amber-soft">or Private Event</span>
            </h2>
          </div>

          <button
            type="button"
            id="close-reservation-modal"
            onClick={closeReserve}
            aria-label="Close reservation modal"
            className="inline-flex h-9 w-9 items-center justify-center border border-cream/16 text-cream/75 transition-colors hover:border-amber hover:text-cream"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleWhatsAppSubmit} className="space-y-6 p-6 sm:p-7">
          {/* 1. Experience Picker */}
          <div>
            <label className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-amber uppercase">
              1. Choose Your Experience
            </label>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {RESERVATION_EXPERIENCES.map((exp) => {
                const active = exp.id === experience;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    id={`reserve-exp-${exp.id}`}
                    onClick={() => setExperience(exp.id)}
                    className={`flex flex-col items-start border p-3.5 text-left transition-colors ${
                      active
                        ? "border-amber bg-crimson/70 text-cream"
                        : "border-cream/14 bg-oxblood/40 text-cream/75 hover:border-cream/35"
                    }`}
                  >
                    <span className="font-serif text-lg font-medium text-cream">
                      {exp.label}
                    </span>
                    <span className="mt-0.5 text-[10px] tracking-[0.16em] text-amber-soft uppercase">
                      {exp.windowLabel}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-cream/65">
              {selectedExpObj.description}
            </p>
          </div>

          {/* 2. Date, Time & Party Size */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="reserve-date-input"
                className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-amber uppercase"
              >
                2. Date (Tue–Sun)
              </label>
              <input
                id="reserve-date-input"
                type="date"
                min={minDateISO}
                value={dateISO}
                onChange={(e) => {
                  setDateISO(e.target.value);
                  setError(null);
                }}
                required
                className="mt-2 w-full border border-cream/20 bg-oxblood/60 px-3 py-2.5 text-sm text-cream focus:border-amber focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reserve-time-select"
                className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-amber uppercase"
              >
                3. Arrival Time (PHT)
              </label>
              <select
                id="reserve-time-select"
                value={effectiveTimeSlot}
                onChange={(e) => setPreferredTimeSlot(e.target.value)}
                className="mt-2 w-full border border-cream/20 bg-oxblood/60 px-3 py-2.5 text-sm text-cream focus:border-amber focus:outline-none"
              >
                {selectedExpObj.timeSlots.map((slot) => (
                  <option key={slot} value={slot} className="bg-espresso">
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="reserve-party-select"
                className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-amber uppercase"
              >
                4. Party Size
              </label>
              <select
                id="reserve-party-select"
                value={partySize}
                onChange={(e) => setPartySize(e.target.value)}
                className="mt-2 w-full border border-cream/20 bg-oxblood/60 px-3 py-2.5 text-sm text-cream focus:border-amber focus:outline-none"
              >
                {PARTY_SIZES.map((size) => (
                  <option key={size} value={size} className="bg-espresso">
                    {size}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Monday Closed Guard */}
          {mondaySelected ? (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 border border-amber/60 bg-crimson/65 px-4 py-3 text-xs text-cream"
            >
              <span>
                <strong>Closed Mondays:</strong> Bassoo rests every Monday and
                reopens Tuesday at 9:00 AM.
              </span>
              <button
                type="button"
                id="switch-to-tuesday-btn"
                onClick={advanceMondayToTuesday}
                className="bg-amber px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-espresso uppercase"
              >
                Move to Tuesday →
              </button>
            </div>
          ) : null}

          {/* 5. Seating Preference */}
          <div>
            <label className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-amber uppercase">
              5. Seating Area
            </label>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {SEATING_OPTIONS.map((opt) => {
                const active = seating === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSeating(opt.id)}
                    className={`border px-3 py-2.5 text-xs transition-colors ${
                      active
                        ? "border-amber bg-amber font-semibold text-espresso"
                        : "border-cream/16 text-cream/75 hover:border-cream/40"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. Guest Name & Notes */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reserve-guest-name"
                className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-amber uppercase"
              >
                6. Your Name *
              </label>
              <input
                id="reserve-guest-name"
                type="text"
                required
                placeholder="e.g. Camille Santos"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  setError(null);
                }}
                className="mt-2 w-full border border-cream/20 bg-oxblood/60 px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/35 focus:border-amber focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reserve-contact-info"
                className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-amber uppercase"
              >
                WhatsApp / Phone (Optional)
              </label>
              <input
                id="reserve-contact-info"
                type="text"
                placeholder="+63 9XX XXX XXXX"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                className="mt-2 w-full border border-cream/20 bg-oxblood/60 px-3.5 py-2.5 text-sm text-cream placeholder:text-cream/35 focus:border-amber focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reserve-notes"
              className="block font-sans text-[10px] font-semibold tracking-[0.2em] text-amber uppercase"
            >
              Special Requests (Steaks, Cigars, Birthday, Dietary)
            </label>
            <textarea
              id="reserve-notes"
              rows={2}
              placeholder="Optional: Lamb or Angus steak request, humidor cigars, celebration setup..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-2 w-full border border-cream/20 bg-oxblood/60 px-3.5 py-2 text-sm text-cream placeholder:text-cream/35 focus:border-amber focus:outline-none"
            />
          </div>

          {error ? (
            <p
              role="alert"
              className="border border-amber/60 bg-crimson/80 px-4 py-2.5 text-xs text-cream"
            >
              {error}
            </p>
          ) : null}

          {/* Submission Channels */}
          <div className="space-y-3 border-t border-cream/12 pt-5">
            <button
              type="submit"
              id="submit-whatsapp-reservation"
              disabled={mondaySelected}
              className="flex w-full items-center justify-center gap-2.5 bg-amber px-6 py-3.5 text-xs font-semibold tracking-[0.2em] text-espresso uppercase transition-colors hover:bg-amber-soft disabled:cursor-not-allowed disabled:opacity-45"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Reservation via WhatsApp (+63 950 173 4527)</span>
            </button>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                id="submit-messenger-reservation"
                disabled={mondaySelected}
                onClick={() => handleSocialDM("fb")}
                className="flex items-center justify-center gap-2 border border-cream/20 px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-cream/85 uppercase transition-colors hover:border-amber hover:text-amber disabled:opacity-45"
              >
                {copiedChannel === "fb" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied Details · Opening FB</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy &amp; Message on Facebook</span>
                  </>
                )}
              </button>

              <button
                type="button"
                id="submit-ig-reservation"
                disabled={mondaySelected}
                onClick={() => handleSocialDM("ig")}
                className="flex items-center justify-center gap-2 border border-cream/20 px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-cream/85 uppercase transition-colors hover:border-amber hover:text-amber disabled:opacity-45"
              >
                {copiedChannel === "ig" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied Details · Opening IG</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy &amp; DM @bassoo_siargao</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
