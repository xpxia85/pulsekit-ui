import { Badge } from "@pulsekit/ui";
import type { ShelfCategory, ShelfItem } from "../types";

export interface ShelfCardProps {
  item: ShelfItem;
  category?: ShelfCategory;
  onOpen: () => void;
}

/**
 * 书架卡片：封面用分类色做 14% 混色底，避免整卡大面积上色；
 * 头部固定 48px 封面块 + 徽章，底部一行元信息用极细分隔线隔开。
 */
export function ShelfCard({ item, category, onOpen }: ShelfCardProps) {
  const accent = category?.color ?? "var(--primary)";
  const initials = item.initials ?? item.title.slice(0, 1);

  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex flex-col rounded-2xl border border-border/60 bg-card p-4 text-left transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none"
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className="flex size-11 shrink-0 items-center justify-center rounded-xl text-[15px] font-semibold"
          style={{
            backgroundColor: `color-mix(in oklab, ${accent} 14%, var(--card))`,
            color: `color-mix(in oklab, ${accent} 72%, var(--foreground))`,
          }}
          aria-hidden
        >
          {initials}
        </span>
        {item.badge ? <Badge variant="muted">{item.badge}</Badge> : null}
      </div>

      <p className="mt-4 truncate text-[14px] font-semibold tracking-tight">{item.title}</p>

      {item.description ? (
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {item.description}
        </p>
      ) : null}

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/60 pt-3">
        <span className="min-w-0 flex-1 truncate text-[11px] text-muted-foreground">
          {item.meta}
        </span>
        {category ? (
          <span className="flex shrink-0 items-center gap-1.5 text-[11px] text-muted-foreground">
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: accent }}
              aria-hidden
            />
            {category.label}
          </span>
        ) : null}
      </div>
    </button>
  );
}
