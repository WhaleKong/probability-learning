import type { ThemeMode } from "./types";

const THEME_KEY = "prob-learn-theme-v1";

export function getStoredTheme(): ThemeMode {
  try {
    if (typeof window === "undefined") return "system";
    const value = window.localStorage.getItem(THEME_KEY);
    return value === "light" || value === "dark" || value === "system" ? value : "system";
  } catch {
    return "system";
  }
}

export function saveTheme(mode: ThemeMode): void {
  try {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(THEME_KEY, mode);
  } catch {
    // Ignore storage failures.
  }
}

export function shouldUseDark(mode: ThemeMode): boolean {
  if (typeof window === "undefined") return true;
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyTheme(mode: ThemeMode): void {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", shouldUseDark(mode));
}
