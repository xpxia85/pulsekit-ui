import { useEffect, useState } from "react";

/** 图表需要的一组语义色，全部从当前作用域的 CSS 变量读取 */
export interface ChartColors {
  primary: string;
  border: string;
  mutedForeground: string;
  foreground: string;
  card: string;
}

const FALLBACK: ChartColors = {
  primary: "#4f46e5",
  border: "#e6ebf2",
  mutedForeground: "#64748b",
  foreground: "#0f172a",
  card: "#ffffff",
};

/** 读取元素计算样式里的语义变量，取不到时回落到内置兜底色 */
function readColors(element: HTMLElement): ChartColors {
  const styles = getComputedStyle(element);
  const pick = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback;
  return {
    primary: pick("--primary", FALLBACK.primary),
    border: pick("--border", FALLBACK.border),
    mutedForeground: pick("--muted-foreground", FALLBACK.mutedForeground),
    foreground: pick("--foreground", FALLBACK.foreground),
    card: pick("--card", FALLBACK.card),
  };
}

/**
 * 跟踪容器上的主题色：切换 data-theme / .dark 时自动重新读取，
 * 这样 ECharts 画布颜色也能跟着设计令牌走，不需要在模块里硬编码色值。
 */
export function useChartColors(element: HTMLElement | null): ChartColors {
  const [colors, setColors] = useState<ChartColors>(FALLBACK);

  useEffect(() => {
    if (!element) return;

    const sync = () => setColors(readColors(element));
    sync();

    const observer = new MutationObserver(sync);
    const options = { attributes: true, attributeFilter: ["class", "data-theme", "style"] };
    observer.observe(document.documentElement, options);
    observer.observe(element, options);

    return () => observer.disconnect();
  }, [element]);

  return colors;
}
