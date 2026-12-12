import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { useV2Study } from "./study";
import "./v2-theme.css";

export type V2Theme = "light" | "dark" | "system";
type ResolvedTheme = Exclude<V2Theme, "system">;

type ThemeContextValue = {
  theme: V2Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: V2Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const SYSTEM_DARK = "(prefers-color-scheme: dark)";
const statusBarColors: Record<ResolvedTheme, string> = {
  light: "#f5f6f8",
  dark: "#101419",
};

export function V2ThemeProvider({ children }: { children: ReactNode }) {
  const { themePreference, setThemePreference } = useV2Study();
  const [systemDark, setSystemDark] = useState(() => window.matchMedia(SYSTEM_DARK).matches);
  const theme = themePreference ?? "system";
  const resolvedTheme = theme === "system" ? (systemDark ? "dark" : "light") : theme;

  useEffect(() => {
    const query = window.matchMedia(SYSTEM_DARK);
    const update = () => setSystemDark(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = resolvedTheme;
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
      "content",
      statusBarColors[resolvedTheme],
    );
  }, [resolvedTheme]);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme: setThemePreference }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useV2Theme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("Preferência de tema indisponível.");
  return context;
}
