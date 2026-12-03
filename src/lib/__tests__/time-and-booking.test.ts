import { describe, expect, it } from "vitest";
import {
  getAutoThemeMode,
  getDefaultReservationDateISO,
  getServicePeriod,
  getServiceStatus,
  isMondayISODate,
} from "../time";
import {
  buildReservationMessage,
  buildWhatsAppReservationUrl,
  validateReservation,
} from "../booking";

/**
 * Helper to create a UTC Date representing a specific Asia/Manila (GMT+8) timestamp.
 */
function manilaDate(isoLocal: string): Date {
  return new Date(`${isoLocal}+08:00`);
}

describe("Asia/Manila service period & Day/Night logic", () => {
  it("treats Monday 00:45 PHT as Sunday-night late service (cocktails)", () => {
    // 2026-12-07 is a Monday
    const d = manilaDate("2026-12-07T00:45:00");
    expect(getServicePeriod(d)).toBe("cocktails");
    expect(getServiceStatus(d).isOpen).toBe(true);
    expect(getServiceStatus(d).pillText).toBe(
      "Open Now · Currently Serving Cocktails & Cigars"
    );
  });

  it("treats Monday 02:00 through 23:59 PHT as Closed Mondays", () => {
    expect(getServicePeriod(manilaDate("2026-12-07T02:00:00"))).toBe(
      "closed-monday"
    );
    expect(getServicePeriod(manilaDate("2026-12-07T14:30:00"))).toBe(
      "closed-monday"
    );
    expect(getServicePeriod(manilaDate("2026-12-07T23:59:00"))).toBe(
      "closed-monday"
    );
    expect(getServiceStatus(manilaDate("2026-12-07T11:00:00")).pillText).toBe(
      "Closed Mondays · Opens Tue 9 AM"
    );
  });

  it("treats Tuesday 00:30 PHT as closed because Monday night had no late shift", () => {
    // 2026-12-08 is a Tuesday
    const d = manilaDate("2026-12-08T00:30:00");
    expect(getServicePeriod(d)).toBe("closed");
    expect(getServiceStatus(d).isOpen).toBe(false);
  });

  it("treats Wednesday 01:15 PHT as Tuesday-night cocktails & cigars", () => {
    // 2026-12-09 is a Wednesday
    const d = manilaDate("2026-12-09T01:15:00");
    expect(getServicePeriod(d)).toBe("cocktails");
    expect(getServiceStatus(d).isOpen).toBe(true);
  });

  it("serves Specialty Cafe from 09:00 to 15:59 PHT Tue-Sun", () => {
    expect(getServicePeriod(manilaDate("2026-12-08T09:00:00"))).toBe("cafe");
    expect(getServicePeriod(manilaDate("2026-12-08T15:59:00"))).toBe("cafe");
    expect(getServiceStatus(manilaDate("2026-12-08T10:30:00")).pillText).toBe(
      "Open Now · Currently Serving Cafe"
    );
  });

  it("serves Happy Hour from 16:00 to 19:59 PHT Tue-Sun", () => {
    expect(getServicePeriod(manilaDate("2026-12-08T16:00:00"))).toBe(
      "happy-hour"
    );
    expect(getServicePeriod(manilaDate("2026-12-08T19:59:00"))).toBe(
      "happy-hour"
    );
    expect(getServiceStatus(manilaDate("2026-12-08T17:30:00")).pillText).toBe(
      "Open Now · Currently Serving Happy Hour"
    );
  });

  it("serves Cocktails & Cigars from 20:00 PHT onwards", () => {
    expect(getServicePeriod(manilaDate("2026-12-08T20:00:00"))).toBe(
      "cocktails"
    );
    expect(getServicePeriod(manilaDate("2026-12-12T23:15:00"))).toBe(
      "cocktails"
    );
  });

  it("switches auto theme mode to Day 09:00-16:59 and Night 17:00-08:59 PHT", () => {
    expect(getAutoThemeMode(manilaDate("2026-12-08T08:59:00"))).toBe("night");
    expect(getAutoThemeMode(manilaDate("2026-12-08T09:00:00"))).toBe("day");
    expect(getAutoThemeMode(manilaDate("2026-12-08T16:59:00"))).toBe("day");
    expect(getAutoThemeMode(manilaDate("2026-12-08T17:00:00"))).toBe("night");
  });

  it("identifies Mondays and advances default reservation date past Monday", () => {
    expect(isMondayISODate("2026-12-07")).toBe(true);
    expect(isMondayISODate("2026-12-08")).toBe(false);
    expect(
      getDefaultReservationDateISO(manilaDate("2026-12-07T12:00:00"))
    ).toBe("2026-12-08");
  });
});

describe("Reservation validation & WhatsApp builder", () => {
  it("rejects Monday dates and empty guest names", () => {
    expect(
      validateReservation({
        experience: "cocktails-cigars",
        dateISO: "2026-12-07", // Monday
        timeSlot: "8:00 PM",
        partySize: "4 Guests",
        seating: "indoor-ac",
        guestName: "Marco",
      })
    ).toEqual({
      valid: false,
      error: "Bassoo is closed on Mondays. Please select Tuesday through Sunday.",
    });

    expect(
      validateReservation({
        experience: "cafe",
        dateISO: "2026-12-08",
        timeSlot: "10:00 AM",
        partySize: "2 Guests",
        seating: "tropical-balcony",
        guestName: "   ",
      }).valid
    ).toBe(false);
  });

  it("builds a clean WhatsApp reservation deep link", () => {
    const payload = {
      experience: "happy-hour" as const,
      dateISO: "2026-12-08",
      timeSlot: "5:30 PM",
      partySize: "4 Guests",
      seating: "tropical-balcony" as const,
      guestName: "Sofia Reyes",
      notes: "Celebrating a birthday, interested in Cloud 9 & cigars",
    };
    const msg = buildReservationMessage(payload);
    expect(msg).toContain("Sofia Reyes");
    expect(msg).toContain("Happy Hour (Buy 1 Take 1)");
    expect(msg).toContain("Tue, Dec 8, 2026");
    expect(msg).toContain("2nd-Floor Open-Air Balcony");

    const url = buildWhatsAppReservationUrl(payload);
    expect(url.startsWith("https://wa.me/639501734527?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Sofia Reyes");
  });
});
