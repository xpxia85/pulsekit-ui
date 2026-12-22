import { cn } from "@pulsekit/core";
import type { AuthMode } from "../types";

export interface ModeTabsProps {
  mode: AuthMode;
  loginLabel: string;
  registerLabel: string;
  onChange: (mode: AuthMode) => void;
  className?: string;
}

/** 登录 / 注册切换：分段控件，激活项用白色卡片 + 极轻阴影，保持克制 */
export function ModeTabs({ mode, loginLabel, registerLabel, onChange, className }: ModeTabsProps) {
  const tabs: Array<{ value: AuthMode; label: string }> = [
    { value: "login", label: loginLabel },
    { value: "register", label: registerLabel },
  ];

  return (
    <div
      role="tablist"
      aria-label={`${loginLabel} / ${registerLabel}`}
      className={cn("grid grid-cols-2 gap-1 rounded-xl bg-muted p-1", className)}
    >
      {tabs.map((tab) => {
        const active = tab.value === mode;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={cn(
              "h-9 rounded-lg text-sm font-medium transition-colors",
              "outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
              active
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
