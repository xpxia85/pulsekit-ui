import { useCallback, useEffect, useRef, useState } from "react";
import { cn, EmptyState, Skeleton } from "@pulsekit/core";
import { Badge, Button } from "@pulsekit/ui";
import { CloseIcon } from "./components/icons";
import { TimelineList } from "./components/timeline-list";
import { drawerMockData } from "./mock";
import type { DetailTimelineDrawerProps, DrawerAction, DrawerBadge } from "./types";

/** 徽章 tone 到 ui Badge 变体的映射 */
const BADGE_VARIANT: Record<NonNullable<DrawerBadge["tone"]>, "default" | "success" | "danger" | "muted"> = {
  default: "default",
  success: "success",
  danger: "danger",
  muted: "muted",
};

/** 加载骨架：概要 4 行 + 时间线 3 行 */
function DrawerSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        {[0, 1, 2, 3].map((key) => (
          <div key={key} className="space-y-1.5">
            <Skeleton className="h-2.5 w-12" />
            <Skeleton className="h-3.5 w-20" />
          </div>
        ))}
      </div>
      <div className="space-y-3">
        {[0, 1, 2].map((key) => (
          <div key={key} className="space-y-1.5">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-2.5 w-48" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 详情抽屉模块主组件（唯一对外入口）。
 *
 * 契约：
 * - 只接收 data / state / theme / onAction；不读 localStorage、不发请求、不依赖路由；
 * - 开关由 state.open 控制，内部也维护一份，关闭（遮罩 / Esc / 关闭按钮）统一回传 drawer.close；
 * - 与列表类模块（如 shelf）组合时，只通过页面层传递 action 与 data，模块之间零引用。
 */
export function DetailTimelineDrawer({
  data = drawerMockData,
  state,
  theme,
  className,
  onAction,
}: DetailTimelineDrawerProps) {
  const copy = data.copy;
  const loading = state?.loading ?? false;
  const [internalOpen, setInternalOpen] = useState(state?.open ?? false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // 外部状态变化时同步开关，避免受控/非受控互相打架
  useEffect(() => {
    if (state?.open !== undefined) setInternalOpen(state.open);
  }, [state?.open]);

  const open = internalOpen;

  /** 统一的动作出口 */
  const emit = useCallback(
    (action: DrawerAction) => {
      onAction?.(action);
    },
    [onAction],
  );

  /** 先收起面板，再通知外部 */
  const close = useCallback(() => {
    setInternalOpen(false);
    emit({ type: "drawer.close" });
  }, [emit]);

  // 打开时监听 Esc 并把焦点移到关闭按钮
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, close]);

  const badgeVariant = data.badge ? BADGE_VARIANT[data.badge.tone ?? "default"] : "default";

  return (
    <div
      data-theme={theme}
      aria-hidden={!open}
      className={cn("fixed inset-0 z-50", open ? "" : "pointer-events-none", className)}
    >
      {/* 遮罩：点击关闭，颜色只用极淡的前景色，避免重阴影遮罩 */}
      <div
        onClick={close}
        aria-hidden
        className={cn(
          "absolute inset-0 bg-foreground/15 transition-opacity duration-200",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={data.title}
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col",
          "border-l border-border bg-card text-card-foreground",
          "transition-transform duration-200 ease-[var(--pk-ease-out)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-start justify-between gap-3 border-b border-border/60 px-6 py-5">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="truncate text-[17px] font-semibold tracking-tight">{data.title}</h3>
              {data.badge ? <Badge variant={badgeVariant}>{data.badge.text}</Badge> : null}
            </div>
            {data.subtitle ? (
              <p className="truncate text-xs text-muted-foreground">{data.subtitle}</p>
            ) : null}
          </div>

          <Button
            ref={closeButtonRef}
            variant="ghost"
            size="icon"
            aria-label={copy.close}
            onClick={close}
          >
            <CloseIcon className="size-4" />
          </Button>
        </header>

        <div className="pk-scroll flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {loading ? (
            <DrawerSkeleton />
          ) : (
            <>
              <section className="space-y-3">
                <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {copy.metaTitle}
                </p>

                {data.meta.length ? (
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
                    {data.meta.map((field) => (
                      <div key={field.label} className="min-w-0 space-y-0.5">
                        <dt className="text-[11px] text-muted-foreground">{field.label}</dt>
                        <dd className="truncate text-[13px]">{field.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <EmptyState title={copy.metaEmpty} className="min-h-[80px] border border-dashed border-border/70" />
                )}
              </section>

              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {copy.timelineTitle}
                  </p>
                  <span className="text-[11px] tabular-nums text-muted-foreground">
                    {data.timeline.length}
                  </span>
                </div>

                <TimelineList
                  entries={data.timeline}
                  emptyTitle={copy.timelineEmpty}
                  currentTag={copy.currentTag}
                  onSelect={(entryId) =>
                    emit({ type: "drawer.timeline.select", payload: { entryId } })
                  }
                />
              </section>
            </>
          )}
        </div>

        {data.footerActions?.length ? (
          <footer className="flex items-center justify-end gap-2 border-t border-border/60 px-6 py-4">
            {data.footerActions.map((action) => (
              <Button
                key={action.id}
                variant={action.variant ?? "outline"}
                size="md"
                disabled={loading}
                onClick={() => emit({ type: "drawer.action", payload: { actionId: action.id } })}
              >
                {action.label}
              </Button>
            ))}
          </footer>
        ) : null}
      </aside>
    </div>
  );
}
