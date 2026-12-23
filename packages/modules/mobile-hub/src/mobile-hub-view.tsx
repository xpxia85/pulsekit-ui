import { useEffect, useState } from "react";
import { cn, EmptyState, Skeleton } from "@pulsekit/core";
import { Badge } from "@pulsekit/ui";
import { BellIcon, ChevronRightIcon, InboxIcon } from "./components/icons";
import { mobileHubMockData } from "./mock";
import type { MobileHubAction, MobileHubCardTone, MobileHubViewProps } from "./types";

/** 卡片状态色到徽章变体的映射 */
const TONE_BADGE: Record<MobileHubCardTone, "muted" | "default" | "success" | "danger"> = {
  default: "muted",
  primary: "default",
  success: "success",
  danger: "danger",
};

/** 加载骨架：头部 + 快捷入口 + 3 张卡片 */
function HubSkeleton() {
  return (
    <div className="space-y-4 px-5 py-6">
      <Skeleton className="h-9 w-32" />
      <div className="grid grid-cols-4 gap-3">
        {[0, 1, 2, 3].map((key) => (
          <Skeleton key={key} className="h-[74px] rounded-xl" />
        ))}
      </div>
      {[0, 1, 2].map((key) => (
        <Skeleton key={key} className="h-[72px] rounded-2xl" />
      ))}
    </div>
  );
}

/**
 * 移动端首页模块主组件（唯一对外入口）。
 *
 * 契约：
 * - 只接收 data / state / theme / onAction；不读 localStorage、不发请求、不依赖路由；
 * - 底部 Tab 受控（state.activeTabId），Tab 切换、快捷入口、卡片点击、消息按钮全部回传 action；
 * - 布局限宽 420px，放进手机框或直接用在 H5 页面都可以。
 */
export function MobileHubView({
  data = mobileHubMockData,
  state,
  theme,
  className,
  onAction,
}: MobileHubViewProps) {
  const copy = data.copy;
  const loading = state?.loading ?? false;
  const [activeTabId, setActiveTabId] = useState(
    state?.activeTabId ?? data.defaultTabId ?? data.tabs[0]?.id ?? "",
  );

  // 外部状态变化时同步当前 Tab
  useEffect(() => {
    if (state?.activeTabId !== undefined) setActiveTabId(state.activeTabId);
  }, [state?.activeTabId]);

  /** 统一的动作出口 */
  const emit = (action: MobileHubAction) => {
    onAction?.(action);
  };

  /** 切换底部 Tab */
  const changeTab = (tabId: string) => {
    setActiveTabId(tabId);
    emit({ type: "tab.change", payload: { tabId } });
  };

  return (
    <section
      data-theme={theme}
      className={cn(
        "mx-auto flex w-full max-w-[420px] flex-col bg-background text-foreground",
        className,
      )}
    >
      {loading ? (
        <HubSkeleton />
      ) : (
        <>
          {/* 头部：问候 + 消息 + 头像 */}
          <header className="flex items-start justify-between gap-3 px-5 pt-6">
            <div className="min-w-0 space-y-1">
              <p className="text-[13px] text-muted-foreground">{copy.greeting}</p>
              <h2 className="truncate text-2xl font-semibold tracking-tight">{data.user.name}</h2>
              <p className="truncate text-[11px] text-muted-foreground">{copy.subtitle}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-label={copy.notice}
                onClick={() => emit({ type: "notice.click" })}
                className="relative flex size-9 items-center justify-center rounded-xl border border-border/60 bg-card text-muted-foreground transition-colors hover:text-foreground"
              >
                <BellIcon className="size-4" />
                <span className="absolute right-2 top-2 size-1.5 rounded-full bg-primary" aria-hidden />
              </button>

              <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-[13px] font-semibold text-primary-soft-foreground">
                {data.user.avatar ?? data.user.name.slice(0, 1)}
              </span>
            </div>
          </header>

          {/* 快捷入口 */}
          <div className="mt-6 px-5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {copy.shortcutsTitle}
            </p>

            <div className="mt-3 grid grid-cols-4 gap-3">
              {data.shortcuts.map((shortcut) => (
                <button
                  key={shortcut.id}
                  type="button"
                  onClick={() => emit({ type: "shortcut.click", payload: { shortcutId: shortcut.id } })}
                  className="relative flex flex-col items-center gap-2 rounded-xl border border-border/60 bg-card py-3 transition-colors hover:bg-muted/40"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary-soft text-[13px] font-semibold text-primary-soft-foreground">
                    {shortcut.icon ?? shortcut.label.slice(0, 1)}
                  </span>
                  <span className="text-[11px] text-muted-foreground">{shortcut.label}</span>
                  {shortcut.badge ? (
                    <span className="absolute right-2 top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-medium tabular-nums text-primary-foreground">
                      {shortcut.badge}
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>

          {/* 工作列表 */}
          <div className="mt-6 flex items-center justify-between px-5">
            <p className="text-[13px] font-semibold tracking-tight">{copy.sectionTitle}</p>
            <button
              type="button"
              onClick={() => emit({ type: "section.more" })}
              className="flex items-center gap-0.5 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {copy.sectionAction}
              <ChevronRightIcon className="size-3" />
            </button>
          </div>

          <div className="mt-3 space-y-2.5 px-5 pb-5">
            {data.cards.length ? (
              data.cards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => emit({ type: "card.open", payload: { cardId: card.id } })}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card p-4 text-left transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-[13px] font-medium">{card.title}</p>
                      {card.tag ? (
                        <Badge variant={TONE_BADGE[card.tone ?? "default"]}>{card.tag}</Badge>
                      ) : null}
                    </div>
                    {card.subtitle ? (
                      <p className="truncate text-[11px] text-muted-foreground">{card.subtitle}</p>
                    ) : null}
                  </div>

                  {card.value ? (
                    <div className="shrink-0 space-y-0.5 text-right">
                      <p className="text-[15px] font-semibold tabular-nums">{card.value}</p>
                      {card.valueLabel ? (
                        <p className="text-[10px] text-muted-foreground">{card.valueLabel}</p>
                      ) : null}
                    </div>
                  ) : null}
                </button>
              ))
            ) : (
              <EmptyState
                title={copy.emptyTitle}
                description={copy.emptyDescription}
                icon={<InboxIcon className="size-5" />}
                className="rounded-2xl border border-dashed border-border/70"
              />
            )}
          </div>
        </>
      )}

      {/* 底部导航 */}
      <nav className="sticky bottom-0 mt-auto border-t border-border/60 bg-card/95 backdrop-blur">
        <div className="grid grid-cols-4">
          {data.tabs.map((tab) => {
            const active = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => changeTab(tab.id)}
                className={cn(
                  "relative flex flex-col items-center gap-1 py-2.5 transition-colors",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="flex size-5 items-center justify-center">{tab.icon}</span>
                <span className="text-[10px]">{tab.label}</span>
                {tab.badge ? (
                  <span className="absolute right-1/2 top-1 translate-x-3 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[9px] font-medium tabular-nums text-danger-foreground">
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </nav>
    </section>
  );
}
