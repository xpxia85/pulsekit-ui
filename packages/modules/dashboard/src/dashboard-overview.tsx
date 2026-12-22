import { cn, Skeleton } from "@pulsekit/core";
import { Button, Card } from "@pulsekit/ui";
import type { DashboardAction, DashboardSeries, DashboardOverviewProps } from "./types";
import { dashboardMockData } from "./mock";
import { ActivityList } from "./components/activity-list";
import { RefreshIcon } from "./components/icons";
import { KpiCard } from "./components/kpi-card";
import { RangeTabs } from "./components/range-tabs";
import { SourceList } from "./components/source-list";
import { TrendChart } from "./components/trend-chart";

/** 加载骨架：与真实布局同尺寸，避免数据回来时跳版 */
function OverviewSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((key) => (
          <Skeleton key={key} className="h-[116px] rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <Skeleton className="h-[340px] rounded-2xl" />
        <Skeleton className="h-[340px] rounded-2xl" />
      </div>
      <Skeleton className="h-[220px] rounded-2xl" />
    </div>
  );
}

/** 趋势图例：与图表颜色保持一致的小色条 */
function TrendLegend({ series }: { series: DashboardSeries[] }) {
  return (
    <div className="flex items-center gap-4">
      {series.map((item, index) => (
        <span key={item.id} className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span
            className={cn(
              "h-0.5 w-4 rounded-full",
              index === 0 ? "bg-primary" : "border-t border-dashed border-muted-foreground/60",
            )}
            aria-hidden
          />
          {item.name}
        </span>
      ))}
    </div>
  );
}

/**
 * 数据总览模块主组件（唯一对外入口）。
 *
 * 契约：
 * - 只接收 data / state / theme / onAction；不读 localStorage、不发请求、不依赖路由；
 * - 时间范围、KPI 点击、动态点击、刷新全部通过 onAction 回传；
 * - 图表颜色从设计令牌实时读取，切换主题自动重绘。
 */
export function DashboardOverview({
  data = dashboardMockData,
  state,
  theme,
  className,
  onAction,
}: DashboardOverviewProps) {
  const loading = state?.loading ?? false;
  const rangeId = state?.rangeId ?? data.defaultRangeId ?? data.ranges[0]?.id ?? "";
  const copy = data.copy;

  /** 统一的动作出口 */
  const emit = (action: DashboardAction) => {
    onAction?.(action);
  };

  return (
    <section
      data-theme={theme}
      className={cn("space-y-6 bg-background text-foreground", className)}
    >
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-semibold tracking-tight">{copy.title}</h2>
          <p className="text-sm text-muted-foreground">{copy.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="hidden text-xs tabular-nums text-muted-foreground sm:inline">
            {copy.updatedAtPrefix} {data.updatedAt}
          </span>
          <RangeTabs
            ranges={data.ranges}
            value={rangeId}
            onChange={(nextRangeId) => emit({ type: "range.change", payload: { rangeId: nextRangeId } })}
          />
          <Button
            variant="outline"
            size="sm"
            disabled={loading}
            onClick={() => emit({ type: "refresh" })}
          >
            <RefreshIcon className={cn("size-4", loading && "animate-spin")} />
            {copy.refresh}
          </Button>
        </div>
      </header>

      {state?.error ? (
        <div
          role="alert"
          className="rounded-xl bg-[color-mix(in_oklab,var(--danger)_12%,transparent)] px-3.5 py-2.5 text-[13px] text-[var(--danger)]"
        >
          {state.error}
        </div>
      ) : null}

      {loading ? (
        <OverviewSkeleton />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {data.kpis.map((kpi) => (
              <KpiCard
                key={kpi.id}
                kpi={kpi}
                onSelect={() => emit({ type: "kpi.select", payload: { kpiId: kpi.id } })}
              />
            ))}
          </div>

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
            <Card className="p-5">
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-[15px] font-semibold tracking-tight">{copy.trendTitle}</p>
                  <p className="text-xs text-muted-foreground">{copy.trendSubtitle}</p>
                </div>
                <TrendLegend series={data.trend.series} />
              </div>
              <TrendChart trend={data.trend} ariaLabel={`${copy.trendTitle}，${copy.trendSubtitle}`} />
            </Card>

            <Card className="p-5">
              <div className="space-y-1">
                <p className="text-[15px] font-semibold tracking-tight">{copy.sourceTitle}</p>
                <p className="text-xs text-muted-foreground">{copy.sourceSubtitle}</p>
              </div>
              <div className="mt-5">
                <SourceList items={data.sources} />
              </div>
            </Card>
          </div>

          <Card className="overflow-hidden p-0">
            <div className="flex items-center justify-between gap-3 border-b border-border/60 px-5 py-4">
              <div className="space-y-1">
                <p className="text-[15px] font-semibold tracking-tight">{copy.activityTitle}</p>
                <p className="text-xs text-muted-foreground">{copy.activitySubtitle}</p>
              </div>
              <span className="text-xs tabular-nums text-muted-foreground">{data.activity.length}</span>
            </div>
            <ActivityList
              items={data.activity}
              emptyTitle={copy.activityEmpty}
              emptyDescription={copy.activityEmptyDescription}
              onSelect={(activityId) =>
                emit({ type: "activity.select", payload: { activityId } })
              }
            />
          </Card>
        </>
      )}
    </section>
  );
}
