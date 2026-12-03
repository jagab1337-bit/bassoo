"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  getAutoThemeMode,
  getServiceStatus,
  type ServiceStatusInfo,
  type ThemeMode,
} from "@/lib/time";
import type { ReservationExperience } from "@/lib/booking";

const STORAGE_KEY = "bassoo-theme-override";

interface ClockThemeSnapshot {
  mode: ThemeMode;
  isManualOverride: boolean;
  status: ServiceStatusInfo | null;
  mounted: boolean;
}

const SERVER_SNAPSHOT: ClockThemeSnapshot = {
  mode: "night",
  isManualOverride: false,
  status: null,
  mounted: false,
};

let cachedClientSnapshot: ClockThemeSnapshot | null = null;
const listeners = new Set<() => void>();

function computeClientSnapshot(): ClockThemeSnapshot {
  const now = new Date();
  const status = getServiceStatus(now);
  let saved: ThemeMode | null = null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "day" || raw === "night") {
      saved = raw;
    }
  } catch {
    // Ignore storage errors
  }

  const mode = saved ?? getAutoThemeMode(now);
  return {
    mode,
    isManualOverride: saved !== null,
    status,
    mounted: true,
  };
}

function getClientSnapshot(): ClockThemeSnapshot {
  if (!cachedClientSnapshot) {
    cachedClientSnapshot = computeClientSnapshot();
  }
  return cachedClientSnapshot;
}

function refreshClientSnapshot() {
  cachedClientSnapshot = computeClientSnapshot();
  listeners.forEach((l) => l());
}

function subscribeClockTheme(listener: () => void): () => void {
  listeners.add(listener);
  // Refresh on first subscription in case minute changed
  cachedClientSnapshot = computeClientSnapshot();
  const timer = window.setInterval(refreshClientSnapshot, 30_000);
  return () => {
    listeners.delete(listener);
    window.clearInterval(timer);
  };
}

function getServerSnapshot(): ClockThemeSnapshot {
  return SERVER_SNAPSHOT;
}

interface ThemeContextValue {
  mode: ThemeMode;
  isManualOverride: boolean;
  status: ServiceStatusInfo | null;
  mounted: boolean;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  resetToAuto: () => void;
}

interface ReserveContextValue {
  isOpen: boolean;
  defaultExperience: ReservationExperience;
  openReserve: (experience?: ReservationExperience) => void;
  closeReserve: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const ReserveContext = createContext<ReserveContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeClockTheme,
    getClientSnapshot,
    getServerSnapshot
  );

  const [reserveOpen, setReserveOpen] = useState(false);
  const [defaultExperience, setDefaultExperience] =
    useState<ReservationExperience>("cocktails-cigars");

  // Synchronize external DOM attribute whenever active mode changes
  useEffect(() => {
    if (!snapshot.mounted) return;
    document.documentElement.setAttribute("data-mode", snapshot.mode);
  }, [snapshot.mode, snapshot.mounted]);

  const setMode = useCallback((next: ThemeMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.setAttribute("data-mode", next);
    refreshClientSnapshot();
  }, []);

  const toggleMode = useCallback(() => {
    const current = getClientSnapshot().mode;
    const next: ThemeMode = current === "day" ? "night" : "day";
    setMode(next);
  }, [setMode]);

  const resetToAuto = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    refreshClientSnapshot();
  }, []);

  const openReserve = useCallback(
    (experience?: ReservationExperience) => {
      if (experience) {
        setDefaultExperience(experience);
      } else {
        setDefaultExperience(
          snapshot.mode === "day" ? "cafe" : "cocktails-cigars"
        );
      }
      setReserveOpen(true);
    },
    [snapshot.mode]
  );

  const closeReserve = useCallback(() => {
    setReserveOpen(false);
  }, []);

  const themeValue = useMemo<ThemeContextValue>(
    () => ({
      mode: snapshot.mode,
      isManualOverride: snapshot.isManualOverride,
      status: snapshot.status,
      mounted: snapshot.mounted,
      setMode,
      toggleMode,
      resetToAuto,
    }),
    [snapshot, setMode, toggleMode, resetToAuto]
  );

  const reserveValue = useMemo<ReserveContextValue>(
    () => ({
      isOpen: reserveOpen,
      defaultExperience,
      openReserve,
      closeReserve,
    }),
    [reserveOpen, defaultExperience, openReserve, closeReserve]
  );

  return (
    <ThemeContext.Provider value={themeValue}>
      <ReserveContext.Provider value={reserveValue}>
        {children}
      </ReserveContext.Provider>
    </ThemeContext.Provider>
  );
}

export function useThemeMode(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeMode must be used within AppProviders");
  }
  return ctx;
}

export function useReserveModal(): ReserveContextValue {
  const ctx = useContext(ReserveContext);
  if (!ctx) {
    throw new Error("useReserveModal must be used within AppProviders");
  }
  return ctx;
}
