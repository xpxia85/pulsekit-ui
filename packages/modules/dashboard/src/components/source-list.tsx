import { EmptyState } from "@pulsekit/core";
import type { DashboardSource } from "../types";

export interface SourceListProps {
  items: DashboardSource[];
}

/** 来源分布：用极简进度条代替饼图，信息密度更高也不需要额外图表体积 */
export function SourceList({ items }: SourceListProps) {
  if (!items.length) {
    return <EmptyState title="暂无来源数据" className="min-h-[200px]" />;
  }

  return (
    <ul className="space-y-4">
      {items.map((item) => {
        const width = Math.min(100, Math.max(0, item.share));
        return (
          <li key={item.id} className="space-y-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[13px] text-foreground/90">{item.label}</span>
              <span className="text-[13px] tabular-nums text-muted-foreground">
                {item.value ?? `${item.share}%`}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${width}%` }}
                aria-hidden
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
