import { useEffect, useState } from "react";
import { Skeleton } from "@pulsekit/core";
import { Badge, Button, Card } from "@pulsekit/ui";
import { CardIcon } from "./components/icons";
import { CycleTabs } from "./components/cycle-tabs";
import { InvoiceList } from "./components/invoice-list";
import { PlanCard } from "./components/plan-card";
import { billingMockData } from "./mock";
import type { BillingAction, BillingCycle, BillingPlansProps } from "./types";

/** 加载骨架：订阅条 + 3 张套餐卡 + 账单列表 */
function BillingSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-[88px] rounded-2xl" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((key) => (
          <Skeleton key={key} className="h-[320px] rounded-2xl" />
        ))}
      </div>
      <Skeleton className="h-[220px] rounded-2xl" />
    </div>
  );
}

/**
 * 订阅与账单模块主组件（唯一对外入口）。
 *
 * 契约：
 * - 只接收 data / state / theme / onAction；不读 localStorage、不发请求、不依赖路由；
 * - 计费周期受控（state.cycle），切换、选套餐、下载账单、管理支付方式全部回传 action；
 * - 价格、状态文案都由数据侧格式化好，模块不猜币种与语言。
 */
export function BillingPlans({
  data = billingMockData,
  state,
  theme,
  className,
  onAction,
}: BillingPlansProps) {
  const copy = data.copy;
  const loading = state?.loading ?? false;
  // 周期由本地状态驱动，外部 state 变化时再同步，避免受控/非受控互相打架
  const [cycle, setCycle] = useState<BillingCycle>(state?.cycle ?? data.defaultCycle ?? "monthly");

  useEffect(() => {
    if (state?.cycle !== undefined) setCycle(state.cycle);
  }, [state?.cycle]);

  /** 统一的动作出口 */
  const emit = (action: BillingAction) => {
    onAction?.(action);
  };

  /** 切换计费周期 */
  const changeCycle = (nextCycle: BillingCycle) => {
    setCycle(nextCycle);
    emit({ type: "cycle.change", payload: { cycle: nextCycle } });
  };

  const subscription = data.subscription;

  return (
    <section
      data-theme={theme}
      className={className}
    >
      <div className="space-y-6 bg-background text-foreground">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-semibold tracking-tight">{copy.title}</h2>
            <p className="text-sm text-muted-foreground">{copy.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CycleTabs
              value={cycle}
              monthlyLabel={copy.cycleMonthly}
              yearlyLabel={copy.cycleYearly}
              onChange={changeCycle}
            />
            <Button variant="outline" size="sm" onClick={() => emit({ type: "payment.manage" })}>
              <CardIcon className="size-4" />
              {copy.managePayment}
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
          <BillingSkeleton />
        ) : (
          <>
            {/* 当前订阅概要 */}
            <Card className="flex flex-wrap items-center justify-between gap-5 border-border/60 p-5">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-soft-foreground">
                  <CardIcon className="size-5" />
                </span>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <p className="text-[15px] font-semibold tracking-tight">{subscription.planName}</p>
                    <Badge variant="success">{subscription.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {copy.nextChargePrefix} {subscription.nextChargeDate}
                  </p>
                </div>
              </div>

              <dl className="flex flex-wrap items-center gap-8">
                <div className="space-y-0.5">
                  <dt className="text-[11px] text-muted-foreground">{copy.seatsLabel}</dt>
                  <dd className="text-[13px] font-medium tabular-nums">{subscription.seats}</dd>
                </div>
                <div className="space-y-0.5">
                  <dt className="text-[11px] text-muted-foreground">{copy.amountLabel}</dt>
                  <dd className="text-[13px] font-medium tabular-nums">{subscription.amount}</dd>
                </div>
              </dl>
            </Card>

            {/* 套餐对比 */}
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {data.plans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  cycle={cycle}
                  copy={copy}
                  disabled={loading}
                  onSelect={() => emit({ type: "plan.select", payload: { planId: plan.id } })}
                />
              ))}
            </div>

            {/* 账单 */}
            <Card className="overflow-hidden p-0">
              <div className="flex items-center justify-between gap-3 border-b border-border/60 px-5 py-4">
                <div className="space-y-1">
                  <p className="text-[15px] font-semibold tracking-tight">{copy.invoiceTitle}</p>
                  <p className="text-xs text-muted-foreground">{copy.invoiceSubtitle}</p>
                </div>
                <span className="text-xs tabular-nums text-muted-foreground">
                  {data.invoices.length}
                </span>
              </div>

              <InvoiceList
                invoices={data.invoices}
                copy={copy}
                onDownload={(invoiceId) =>
                  emit({ type: "invoice.download", payload: { invoiceId } })
                }
              />
            </Card>
          </>
        )}
      </div>
    </section>
  );
}
