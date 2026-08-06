import { AgencySettings, DEFAULT_AGENCY_SETTINGS } from "./types";

const STORAGE_KEY = "agency-core-settings";

export function loadAgencySettings(): AgencySettings {
  if (typeof window === "undefined") return DEFAULT_AGENCY_SETTINGS;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_AGENCY_SETTINGS;
    return { ...DEFAULT_AGENCY_SETTINGS, ...JSON.parse(stored) };
  } catch {
    return DEFAULT_AGENCY_SETTINGS;
  }
}

export function saveAgencySettings(settings: AgencySettings): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

export function formatCurrency(amount: number, symbol: string): string {
  return `${symbol}${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
