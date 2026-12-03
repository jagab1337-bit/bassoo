export type ServicePeriod =
  | "cafe"
  | "happy-hour"
  | "cocktails"
  | "closed-monday"
  | "closed";

export type ThemeMode = "day" | "night";

export interface ManilaParts {
  /** 0 = Sunday, 1 = Monday, ..., 6 = Saturday */
  dow: number;
  weekdayShort: string;
  hour: number;
  minute: number;
  /** Minutes since 00:00 in Asia/Manila (0..1439) */
  mins: number;
  isoDate: string;
  formattedTime: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export function getManilaParts(date: Date = new Date()): ManilaParts {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = dtf.formatToParts(date);
  const lookup = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((p) => p.type === type)?.value ?? "";

  const weekdayShort = lookup("weekday");
  const year = lookup("year");
  const month = lookup("month");
  const day = lookup("day");
  const rawHour = Number.parseInt(lookup("hour"), 10);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number.parseInt(lookup("minute"), 10);
  const dow = WEEKDAY_MAP[weekdayShort] ?? 0;
  const mins = hour * 60 + minute;

  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  const meridiem = hour < 12 ? "AM" : "PM";
  const formattedTime = `${hour12}:${String(minute).padStart(2, "0")} ${meridiem}`;

  return {
    dow,
    weekdayShort,
    hour,
    minute,
    mins,
    isoDate: `${year}-${month}-${day}`,
    formattedTime,
  };
}

/**
 * BASSOO Operating Hours (Asia/Manila, GMT+8):
 * - Tuesday – Sunday: 9:00 AM – 2:00 AM
 * - Monday: Closed (note: 00:00–01:59 Monday is the late-night tail of Sunday service)
 * - Specialty Cafe: 9:00 AM – 5:00 PM
 * - Happy Hours: Tue–Sun, 4:00 PM – 8:00 PM (Buy 1 Take 1 selected cocktails)
 * - Cocktails & Cigars: 5:00 PM – 2:00 AM
 */
export function getServicePeriod(date: Date = new Date()): ServicePeriod {
  const { dow, mins } = getManilaParts(date);

  // 00:00–01:59 belongs to the previous evening's late service (except Tuesday 00:00–01:59, since Monday is closed)
  if (mins < 120) {
    return dow === 2 ? "closed" : "cocktails";
  }

  // Monday from 02:00 onwards is Closed Mondays
  if (dow === 1) {
    return "closed-monday";
  }

  // Tuesday–Sunday 02:00–08:59: before morning cafe opens
  if (mins < 540) {
    return "closed";
  }

  // 09:00–15:59: Specialty Cafe
  if (mins < 960) {
    return "cafe";
  }

  // 16:00–19:59: Happy Hour (Cafe also runs until 17:00; Cocktails begin at 17:00)
  if (mins < 1200) {
    return "happy-hour";
  }

  // 20:00–23:59: Cocktails & Cigars
  return "cocktails";
}

export interface ServiceStatusInfo {
  period: ServicePeriod;
  isOpen: boolean;
  pillText: string;
  shortPillText: string;
  detailText: string;
  manilaTime: string;
}

export function getServiceStatus(date: Date = new Date()): ServiceStatusInfo {
  const parts = getManilaParts(date);
  const period = getServicePeriod(date);

  switch (period) {
    case "cafe":
      return {
        period,
        isOpen: true,
        pillText: "Open Now · Currently Serving Cafe",
        shortPillText: "Open · Cafe",
        detailText: "Specialty Cafe until 5:00 PM · Happy Hour starts 4:00 PM",
        manilaTime: parts.formattedTime,
      };
    case "happy-hour":
      return {
        period,
        isOpen: true,
        pillText: "Open Now · Currently Serving Happy Hour",
        shortPillText: "Open · Happy Hour",
        detailText:
          parts.mins < 1020
            ? "Buy 1 Take 1 Cocktails (4–8 PM) · Cafe still serving until 5 PM"
            : "Buy 1 Take 1 Selected Cocktails until 8:00 PM · Cigars & Bar open",
        manilaTime: parts.formattedTime,
      };
    case "cocktails":
      return {
        period,
        isOpen: true,
        pillText: "Open Now · Currently Serving Cocktails & Cigars",
        shortPillText: "Open · Cocktails & Cigars",
        detailText: "Evening Lounge, Steaks & Humidor open until 2:00 AM",
        manilaTime: parts.formattedTime,
      };
    case "closed-monday":
      return {
        period,
        isOpen: false,
        pillText: "Closed Mondays · Opens Tue 9 AM",
        shortPillText: "Closed Mondays",
        detailText: "Rest day every Monday · Back Tuesday at 9:00 AM",
        manilaTime: parts.formattedTime,
      };
    case "closed":
      return {
        period,
        isOpen: false,
        pillText: "Closed · Opens Today 9 AM",
        shortPillText: "Opens 9 AM",
        detailText: "Specialty Cafe opens at 9:00 AM PHT",
        manilaTime: parts.formattedTime,
      };
  }
}

/**
 * Auto Day/Night mode rule in Asia/Manila:
 * Day = 09:00–16:59 PHT (Specialty Cafe window)
 * Night = 17:00–08:59 PHT (Cocktails & Cigars ambiance)
 */
export function getAutoThemeMode(date: Date = new Date()): ThemeMode {
  const { mins } = getManilaParts(date);
  return mins >= 540 && mins < 1020 ? "day" : "night";
}

/**
 * Checks whether a YYYY-MM-DD calendar date is a Monday.
 */
export function isMondayISODate(isoDate: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return false;
  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);
  const utc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return utc.getUTCDay() === 1;
}

/**
 * Returns the earliest open YYYY-MM-DD reservation date in Manila time (skips Monday).
 */
export function getDefaultReservationDateISO(now: Date = new Date()): string {
  const todayParts = getManilaParts(now);
  const [y, m, d] = todayParts.isoDate
    .split("-")
    .map((v) => Number.parseInt(v, 10));
  const candidate = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  if (candidate.getUTCDay() === 1) {
    candidate.setUTCDate(candidate.getUTCDate() + 1);
  }
  const yyyy = candidate.getUTCFullYear();
  const mm = String(candidate.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(candidate.getUTCDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
