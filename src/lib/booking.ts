import { isMondayISODate } from "./time";

export type ReservationExperience =
  | "cafe"
  | "happy-hour"
  | "dinner-steaks"
  | "cocktails-cigars"
  | "private-group";

export type SeatingPreference =
  | "indoor-ac"
  | "tropical-balcony"
  | "first-available";

export interface ExperienceOption {
  id: ReservationExperience;
  label: string;
  windowLabel: string;
  description: string;
  timeSlots: string[];
}

export const RESERVATION_EXPERIENCES: ExperienceOption[] = [
  {
    id: "cafe",
    label: "Specialty Cafe",
    windowLabel: "9:00 AM – 5:00 PM",
    description: "Air-conditioned coffee, breakfast plates & quiet island mornings.",
    timeSlots: [
      "9:00 AM",
      "10:00 AM",
      "11:00 AM",
      "12:00 PM",
      "1:00 PM",
      "2:00 PM",
      "3:00 PM",
      "4:00 PM",
    ],
  },
  {
    id: "happy-hour",
    label: "Happy Hour (Buy 1 Take 1)",
    windowLabel: "4:00 PM – 8:00 PM",
    description: "Selected classic & Siargao signature cocktails on the 2nd floor.",
    timeSlots: [
      "4:00 PM",
      "4:30 PM",
      "5:00 PM",
      "5:30 PM",
      "6:00 PM",
      "6:30 PM",
      "7:00 PM",
      "7:30 PM",
    ],
  },
  {
    id: "dinner-steaks",
    label: "Dinner & Steaks",
    windowLabel: "5:30 PM – 11:00 PM",
    description: "Lamb Steak, Angus Beefsteak, pasta & full evening kitchen.",
    timeSlots: [
      "5:30 PM",
      "6:00 PM",
      "6:30 PM",
      "7:00 PM",
      "7:30 PM",
      "8:00 PM",
      "8:30 PM",
      "9:00 PM",
      "9:30 PM",
      "10:00 PM",
    ],
  },
  {
    id: "cocktails-cigars",
    label: "Cocktails & Cigars",
    windowLabel: "5:00 PM – 2:00 AM",
    description: "Hand-rolled cigars, top-shelf pours & late-night lounge tables.",
    timeSlots: [
      "5:00 PM",
      "6:00 PM",
      "7:00 PM",
      "8:00 PM",
      "9:00 PM",
      "10:00 PM",
      "11:00 PM",
      "12:00 AM",
      "12:30 AM",
    ],
  },
  {
    id: "private-group",
    label: "Private Group / Event",
    windowLabel: "Custom Schedule",
    description: "Birthdays, island gatherings, cigar tastings & 2nd-floor buyouts.",
    timeSlots: [
      "10:00 AM",
      "1:00 PM",
      "4:00 PM",
      "6:00 PM",
      "7:00 PM",
      "8:00 PM",
      "9:00 PM",
      "10:00 PM",
    ],
  },
];

export const SEATING_OPTIONS: { id: SeatingPreference; label: string }[] = [
  { id: "indoor-ac", label: "Indoor Sanctuary (Air-Conditioned)" },
  { id: "tropical-balcony", label: "2nd-Floor Open-Air Balcony" },
  { id: "first-available", label: "Best Available Table" },
];

export interface ReservationPayload {
  experience: ReservationExperience;
  dateISO: string;
  timeSlot: string;
  partySize: string;
  seating: SeatingPreference;
  guestName: string;
  contactInfo?: string;
  notes?: string;
}

export interface ReservationValidation {
  valid: boolean;
  error?: string;
}

export function validateReservation(
  payload: ReservationPayload
): ReservationValidation {
  if (!payload.guestName.trim()) {
    return { valid: false, error: "Please enter a name for the table." };
  }
  if (!payload.dateISO) {
    return { valid: false, error: "Please choose a reservation date." };
  }
  if (isMondayISODate(payload.dateISO)) {
    return {
      valid: false,
      error: "Bassoo is closed on Mondays. Please select Tuesday through Sunday.",
    };
  }
  if (!payload.timeSlot) {
    return { valid: false, error: "Please pick an arrival time." };
  }
  if (!payload.partySize) {
    return { valid: false, error: "Please choose your party size." };
  }
  return { valid: true };
}

export function formatReadableDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return isoDate;
  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);
  const utc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(utc);
}

export function buildReservationMessage(payload: ReservationPayload): string {
  const exp =
    RESERVATION_EXPERIENCES.find((e) => e.id === payload.experience)?.label ??
    payload.experience;
  const seating =
    SEATING_OPTIONS.find((s) => s.id === payload.seating)?.label ??
    payload.seating;

  const lines = [
    "Hello BASSOO Siargao! I would like to request a reservation:",
    "",
    `• Name: ${payload.guestName.trim()}`,
    `• Experience: ${exp}`,
    `• Date: ${formatReadableDate(payload.dateISO)}`,
    `• Time: ${payload.timeSlot} (PHT)`,
    `• Party Size: ${payload.partySize}`,
    `• Seating: ${seating}`,
  ];

  if (payload.contactInfo?.trim()) {
    lines.push(`• Contact: ${payload.contactInfo.trim()}`);
  }
  if (payload.notes?.trim()) {
    lines.push(`• Notes: ${payload.notes.trim()}`);
  }

  lines.push("", "Sent from BASSOO Coffee Bar website");
  return lines.join("\n");
}

export const WHATSAPP_PHONE_DIGITS = "639501734527";

export function buildWhatsAppReservationUrl(payload: ReservationPayload): string {
  const message = buildReservationMessage(payload);
  return `https://wa.me/${WHATSAPP_PHONE_DIGITS}?text=${encodeURIComponent(message)}`;
}
