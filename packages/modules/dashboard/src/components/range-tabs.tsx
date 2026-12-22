import { cn } from "@pulsekit/core";

export interface RangeTabsProps {
  ranges: Array<{ id: string; label: string }>;
  value: string;
  onChange: (rangeId: string) => void;
  className?: string;
}

/** 时间范围切换：与认证模块同款分段控件，激活项用白卡片 + 极轻阴影 */
export function RangeTabs({ ranges, value, onChange, className }: RangeTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="时间范围"
      className={cn("inline-flex items-center gap-1 rounded-xl bg-muted p-1", className)}
    >
      {ranges.map((range) => {
        const active = range.id === value;
        return (
          <button
            key={range.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(range.id)}
            className={cn(
              "h-8 rounded-lg px-2.5 text-[13px] transition-colors",
              "outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
              active
                ? "bg-card font-medium text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {range.label}
          </button>
        );
      })}
    </div>
  );
}
