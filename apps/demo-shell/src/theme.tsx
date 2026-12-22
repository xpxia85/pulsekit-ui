import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

/** Demo 可切换的主题（与 @pulsekit/tokens 的 data-theme 对齐） */
export const THEMES = [
  { id: "pulse", label: "Pulse", swatch: "#4f46e5" },
  { id: "ocean", label: "Ocean", swatch: "#0d9488" },
  { id: "ember", label: "Ember", swatch: "#ea580c" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];
export type ColorMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeId;
  mode: ColorMode;
  setTheme: (theme: ThemeId) => void;
  toggleMode: () => void;
}

const STORAGE_KEY = "pulsekit-demo";

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** 读取本地偏好，异常或非法值一律回落到默认主题 */
function readStoredPreference(): { theme: ThemeId; mode: ColorMode } {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as {
      theme?: string;
      mode?: string;
    };
    const theme = THEMES.find((item) => item.id === raw.theme)?.id ?? THEMES[0].id;
    const mode: ColorMode = raw.mode === "dark" ? "dark" : "light";
    return { theme, mode };
  } catch {
    return { theme: THEMES[0].id, mode: "light" };
  }
}

/**
 * 主题容器：只属于 Demo 壳，模块本身不感知主题切换。
 * 通过 <html data-theme> 与 .dark 类驱动 @pulsekit/tokens 的语义变量。
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(readStoredPreference, []);
  const [theme, setTheme] = useState<ThemeId>(initial.theme);
  const [mode, setMode] = useState<ColorMode>(initial.mode);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle("dark", mode === "dark");
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, mode }));
  }, [theme, mode]);

  const toggleMode = useCallback(() => {
    setMode((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, mode, setTheme, toggleMode }),
    [theme, mode, toggleMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** 读取当前主题上下文，必须在 ThemeProvider 内部使用 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme 必须在 ThemeProvider 内部使用");
  }
  return context;
}
