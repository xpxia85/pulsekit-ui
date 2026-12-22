import { EmptyState } from "@pulsekit/core";
import { Badge } from "@pulsekit/ui";
import type { DashboardActivity } from "../types";
import { InboxIcon } from "./icons";

export interface ActivityListProps {
  items: DashboardActivity[];
  emptyTitle: string;
  emptyDescription: string;
  onSelect: (activityId: string) => void;
}

/** 动态流：每条记录整行可点，点击后通过 onAction 上报 activityId */
export function ActivityList({
  items,
  emptyTitle,
  emptyDescription,
  onSelect,
}: ActivityListProps) {
  if (!items.length) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        icon={<InboxIcon className="size-5" />}
        className="min-h-[220px]"
      />
    );
  }

  return (
    <ul className="divide-y divide-border/60">
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect(item.id)}
            className="flex w-full items-start justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none"
          >
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-[13px] font-medium">{item.title}</span>
                {item.tag ? <Badge variant="outline">{item.tag}</Badge> : null}
              </div>
              {item.description ? (
                <p className="truncate text-xs text-muted-foreground">{item.description}</p>
              ) : null}
            </div>
            <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
              {item.time}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
