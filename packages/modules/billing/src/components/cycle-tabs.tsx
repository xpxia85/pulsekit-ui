import { cn } from "@pulsekit/core";
import type { BillingCycle } from "../types";

export interface CycleTabsProps {
  value: BillingCycle;
  monthlyLabel: string;
  yearlyLabel: string;
  onChange: (cycle: BillingCycle) => void;
  className?: string;
}

/** 计费周期切换：月付 / 年付，与全站分段控件保持一致 */
export function CycleTabs({ value, monthlyLabel, yearlyLabel, onChange, className }: CycleTabsProps) {
  const tabs: Array<{ id: BillingCycle; label: string }> = [
    { id: "monthly", label: monthlyLabel },
    { id: "yearly", label: yearlyLabel },
  ];

  return (
    <div
      role="tablist"
      aria-label={`${monthlyLabel} / ${yearlyLabel}`}
      className={cn("inline-flex items-center gap-1 rounded-xl bg-muted p-1", className)}
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={cn(
              "h-8 rounded-lg px-3 text-[13px] transition-colors",
              "outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
              active
                ? "bg-card font-medium text-foreground shadow-sm"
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
