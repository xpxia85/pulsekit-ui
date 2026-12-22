import { cn } from "@pulsekit/core";
import type { DashboardKpi } from "../types";
import { ArrowDownIcon, ArrowUpIcon, DashIcon } from "./icons";

export interface KpiCardProps {
  kpi: DashboardKpi;
  onSelect: () => void;
}

/** 变化值配色：正向绿、负向红、持平灰，背景只取同色 12% 透明度 */
const TONE_CLASS = {
  positive: "bg-[color-mix(in_oklab,var(--success)_12%,transparent)] text-[var(--success)]",
  negative: "bg-[color-mix(in_oklab,var(--danger)_12%,transparent)] text-[var(--danger)]",
  neutral: "bg-muted text-muted-foreground",
} as const;

/** 单个 KPI 卡片：整卡可点击，点击后通过 onAction 上报 kpiId */
export function KpiCard({ kpi, onSelect }: KpiCardProps) {
  const tone = kpi.delta?.tone ?? "neutral";
  const DeltaIcon = tone === "positive" ? ArrowUpIcon : tone === "negative" ? ArrowDownIcon : DashIcon;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex flex-col items-start rounded-2xl border border-border/60 bg-card p-5 text-left",
        "transition-colors hover:bg-muted/40",
        "outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
      )}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <span className="truncate text-[13px] text-muted-foreground">{kpi.label}</span>
        {kpi.delta ? (
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-medium tabular-nums",
              TONE_CLASS[tone],
            )}
          >
            <DeltaIcon className="size-3" />
            {kpi.delta.text}
          </span>
        ) : null}
      </div>

      <p className="mt-3 text-3xl font-bold tabular-nums tracking-tight">{kpi.value}</p>

      {kpi.hint ? <p className="mt-1 text-xs text-muted-foreground">{kpi.hint}</p> : null}
    </button>
  );
}
