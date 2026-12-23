import { cn } from "@pulsekit/core";
import type { ShelfCategory } from "../types";

export interface CategoryListProps {
  categories: ShelfCategory[];
  /** "全部"分类的文案 */
  allLabel: string;
  /** 全部条目数，用于"全部"行 */
  total: number;
  activeId: string;
  onSelect: (categoryId: string) => void;
}

/** 左侧书架分类：色点用数据侧颜色，选中态走 primary-soft，保持与全站一致 */
export function CategoryList({
  categories,
  allLabel,
  total,
  activeId,
  onSelect,
}: CategoryListProps) {
  const rows = [
    { id: "all", label: allLabel, count: total, color: "var(--primary)" },
    ...categories,
  ];

  return (
    <ul className="space-y-1">
      {rows.map((row) => {
        const active = row.id === activeId;
        return (
          <li key={row.id}>
            <button
              type="button"
              onClick={() => onSelect(row.id)}
              aria-current={active ? "true" : undefined}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left transition-colors",
                "outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
                active
                  ? "bg-primary-soft text-primary-soft-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <span
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: row.color ?? "var(--primary)" }}
                aria-hidden
              />
              <span className="min-w-0 flex-1 truncate text-[13px]">{row.label}</span>
              <span className="shrink-0 text-[11px] tabular-nums opacity-70">{row.count}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
