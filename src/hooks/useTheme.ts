import { useEffect, useState } from "react";
import { applyTheme, getStoredTheme, saveTheme, shouldUseDark } from "../lib/theme";
import type { ThemeMode } from "../lib/types";

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(() => getStoredTheme());
  const [isDark, setIsDark] = useState<boolean>(() => shouldUseDark(getStoredTheme()));

  useEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
    setIsDark(shouldUseDark(theme));

    if (theme !== "system") return undefined;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => {
      applyTheme("system");
      setIsDark(shouldUseDark("system"));
    };
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [theme]);

  return {
    theme,
    setTheme: setThemeState,
    isDark,
  };
}
