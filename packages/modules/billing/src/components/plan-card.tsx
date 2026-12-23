import { cn } from "@pulsekit/core";
import { Badge, Button } from "@pulsekit/ui";
import type { BillingCopy, BillingCycle, BillingPlan } from "../types";
import { CheckIcon } from "./icons";

export interface PlanCardProps {
  plan: BillingPlan;
  cycle: BillingCycle;
  copy: BillingCopy;
  disabled?: boolean;
  onSelect: () => void;
}

/** 套餐卡片：推荐项用主色描边 + 徽章提示，当前套餐 CTA 直接置灰 */
export function PlanCard({ plan, cycle, copy, disabled, onSelect }: PlanCardProps) {
  const price = cycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
  const showYearlyHint = cycle === "yearly" && Boolean(plan.yearlyHint);

  const ctaVariant = plan.current ? "outline" : plan.recommended ? "primary" : "secondary";
  const ctaLabel = plan.current ? copy.currentTag : (plan.ctaLabel ?? copy.selectPlan);

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border bg-card p-5 transition-colors",
        plan.recommended ? "border-primary/50" : "border-border/60 hover:bg-muted/30",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 space-y-0.5">
          <p className="text-[15px] font-semibold tracking-tight">{plan.name}</p>
          {plan.description ? (
            <p className="text-xs text-muted-foreground">{plan.description}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {plan.recommended ? <Badge>{copy.recommendedTag}</Badge> : null}
          {plan.current ? <Badge variant="outline">{copy.currentTag}</Badge> : null}
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-1.5">
        <span className="text-3xl font-bold tabular-nums tracking-tight">{price}</span>
        {plan.priceNote ? (
          <span className="text-xs text-muted-foreground">{plan.priceNote}</span>
        ) : null}
      </div>

      <div className="mt-1 min-h-[16px] text-[11px] text-[var(--success)]">
        {showYearlyHint ? plan.yearlyHint : null}
      </div>

      <Button
        className="mt-3"
        block
        variant={ctaVariant}
        disabled={plan.current || disabled}
        onClick={onSelect}
      >
        {ctaLabel}
      </Button>

      <ul className="mt-5 space-y-2">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-[13px] leading-relaxed text-foreground/85">
            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-soft-foreground">
              <CheckIcon className="size-2.5" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
