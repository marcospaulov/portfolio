"use client";

import * as React from "react";

export type ThemeMode = "light" | "dark";
export type ThemePreference = "system" | ThemeMode;

export const THEME_STORAGE_KEY = "portfolio-theme";

export const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var t=s==="dark"||s==="light"?s:(d?"dark":"light");var r=document.documentElement;r.classList.toggle("dark",t==="dark");r.dataset.theme=t;r.style.colorScheme=t;}catch(e){}})();`;

interface ThemeContextValue {
  preference: ThemePreference;
  resolvedTheme: ThemeMode;
  mounted: boolean;
  setTheme: (next: ThemePreference) => void;
  toggleTheme: () => void;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function applyThemeToDocument(theme: ThemeMode) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
}

function getSystemTheme(): ThemeMode {
  if (typeof window === "undefined") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredPreference(): ThemePreference {
  if (typeof window === "undefined") {
    return "system";
  }
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Ignore storage access failures in private browsing modes.
  }
  return "system";
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreference] = React.useState<ThemePreference>("system");
  const [systemTheme, setSystemTheme] = React.useState<ThemeMode>("light");
  const [mounted, setMounted] = React.useState(false);

  const resolvedTheme: ThemeMode =
    preference === "system" ? systemTheme : preference;

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const initialSystem: ThemeMode = mediaQuery.matches ? "dark" : "light";
    const initialPreference = readStoredPreference();

    setSystemTheme(initialSystem);
    setPreference(initialPreference);
    setMounted(true);

    applyThemeToDocument(
      initialPreference === "system" ? initialSystem : initialPreference,
    );

    const handleMediaChange = (event: MediaQueryListEvent) => {
      const nextSystem: ThemeMode = event.matches ? "dark" : "light";
      setSystemTheme(nextSystem);
    };

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY) {
        return;
      }
      setPreference(readStoredPreference());
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  React.useEffect(() => {
    if (!mounted) {
      return;
    }
    applyThemeToDocument(resolvedTheme);
  }, [mounted, resolvedTheme]);

  const setTheme = React.useCallback((next: ThemePreference) => {
    setPreference(next);

    try {
      if (next === "system") {
        window.localStorage.removeItem(THEME_STORAGE_KEY);
      } else {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      }
    } catch {
      // Ignore storage write errors in restricted environments.
    }

    applyThemeToDocument(next === "system" ? getSystemTheme() : next);
  }, []);

  const toggleTheme = React.useCallback(() => {
    const next: ThemeMode = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(next);
  }, [resolvedTheme, setTheme]);

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      preference,
      resolvedTheme,
      mounted,
      setTheme,
      toggleTheme,
    }),
    [preference, resolvedTheme, mounted, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

function useTheme() {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

export { ThemeProvider, useTheme };
