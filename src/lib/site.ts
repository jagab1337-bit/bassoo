export const DEFAULT_SITE_URL = "https://bassoo.vercel.app";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

export const SITE_URL = getSiteUrl();

export const SHOW_PREVIEW_BANNER =
  process.env.NEXT_PUBLIC_SHOW_PREVIEW_BANNER === "true";

export const IS_TEMPORARY_PREVIEW_URL = SITE_URL.includes(".vercel.app");
