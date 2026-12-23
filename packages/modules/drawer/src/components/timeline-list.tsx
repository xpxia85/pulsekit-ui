import { cn, EmptyState } from "@pulsekit/core";
import { Badge } from "@pulsekit/ui";
import type { DrawerTimelineEntry } from "../types";

export interface TimelineListProps {
  entries: DrawerTimelineEntry[];
  emptyTitle: string;
  currentTag: string;
  onSelect: (entryId: string) => void;
}

/** 节点色映射：只取语义变量，保证换主题后仍然协调 */
const TONE_DOT = {
  default: "bg-muted-foreground/50",
  primary: "bg-primary",
  success: "bg-[var(--success)]",
  danger: "bg-[var(--danger)]",
} as const;

/** 时间线：左侧一条极细竖线 + 语义色节点，最后一条可标记为当前 */
export function TimelineList({ entries, emptyTitle, currentTag, onSelect }: TimelineListProps) {
  if (!entries.length) {
    return <EmptyState title={emptyTitle} className="min-h-[160px]" />;
  }

  return (
    <div className="relative">
      <span className="absolute left-[4.5px] top-2 bottom-2 w-px bg-border" aria-hidden />

      <ol className="space-y-5">
        {entries.map((entry) => (
          <li key={entry.id} className="relative">
            <button
              type="button"
              onClick={() => onSelect(entry.id)}
              className="group flex w-full gap-4 pl-5 text-left outline-none"
            >
              <span
                className={cn(
                  "absolute left-0 top-1.5 size-2.5 rounded-full ring-2 ring-card",
                  TONE_DOT[entry.tone ?? "default"],
                )}
                aria-hidden
              />

              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="truncate text-[13px] font-medium transition-colors group-hover:text-primary">
                    {entry.title}
                  </span>
                  {entry.current ? <Badge variant="default">{currentTag}</Badge> : null}
                </div>
                {entry.description ? (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                ) : null}
                <p className="text-[11px] tabular-nums text-muted-foreground/80">{entry.time}</p>
              </div>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
