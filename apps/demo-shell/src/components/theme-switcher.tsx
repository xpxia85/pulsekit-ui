import { Moon, Sun } from "lucide-react";
import { cn } from "@pulsekit/core";
import { Button } from "@pulsekit/ui";
import { THEMES, useTheme } from "../theme";

/** 主题切换：3 个色板 + 明暗模式，仅存在于 Demo 壳 */
export function ThemeSwitcher() {
  const { theme, mode, setTheme, toggleMode } = useTheme();

  return (
    <div className="space-y-3 rounded-xl border border-border/60 p-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          主题
        </span>
        <span className="text-[11px] tabular-nums text-muted-foreground">
          {mode === "dark" ? "暗色" : "浅色"}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {THEMES.map((option) => {
          const active = option.id === theme;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setTheme(option.id)}
              aria-label={option.label}
              aria-pressed={active}
              title={option.label}
              className={cn(
                "flex h-9 items-center justify-center rounded-lg border transition-colors",
                active
                  ? "border-border bg-card shadow-sm"
                  : "border-transparent hover:bg-muted/60",
              )}
            >
              <span
                className="size-3 rounded-full"
                style={{ backgroundColor: option.swatch }}
                aria-hidden
              />
            </button>
          );
        })}
      </div>

      <Button variant="outline" size="sm" block onClick={toggleMode}>
        {mode === "dark" ? <Sun /> : <Moon />}
        {mode === "dark" ? "切换到浅色" : "切换到暗色"}
      </Button>
    </div>
  );
}
