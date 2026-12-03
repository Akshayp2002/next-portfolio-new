"use client";

export const SNOW_STORAGE_KEY = "festive-snow-disabled-season";
export const SNOW_EVENT = "festive-snow-change";

export function isFestiveSeason(date = new Date()): boolean {
  const month = date.getMonth(); // 0 = Jan, 11 = Dec
  return month === 11 || month === 0;
}

// Each Dec-Jan winter season gets its own key (e.g., Dec 2026 + Jan 2027 => "2026")
// so snow always resets to ON by default every new winter season.
function getCurrentSeasonKey(date = new Date()): string {
  const month = date.getMonth();
  const year = date.getFullYear();
  return month === 11 ? String(year) : String(year - 1);
}

export function isSnowDisabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(SNOW_STORAGE_KEY) === getCurrentSeasonKey();
  } catch {
    return false;
  }
}

export function isFestiveActive(): boolean {
  return isFestiveSeason() && !isSnowDisabled();
}

export function toggleSnowDisabled(): boolean {
  const nextDisabled = !isSnowDisabled();
  try {
    if (nextDisabled) {
      localStorage.setItem(SNOW_STORAGE_KEY, getCurrentSeasonKey());
    } else {
      localStorage.removeItem(SNOW_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors
  }
  window.dispatchEvent(new CustomEvent(SNOW_EVENT));
  return nextDisabled;
}

export function subscribeSnowChange(callback: () => void): () => void {
  window.addEventListener(SNOW_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(SNOW_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
