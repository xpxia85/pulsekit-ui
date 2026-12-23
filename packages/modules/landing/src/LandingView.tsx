import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@pulsekit/core";
import { Badge, Button, Card } from "@pulsekit/ui";
import type { BillingCycle, LandingProps, PricingTier } from "./types";

/** 计费周期切换：年付时显示省钱徽章 */
function CycleSwitch({
  cycle,
  monthlyLabel,
  yearlyLabel,
  saveLabel,
  onChange,
}: {
  cycle: BillingCycle;
  monthlyLabel: string;
  yearlyLabel: string;
  saveLabel: string;
  onChange: (next: BillingCycle) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label={`${monthlyLabel} / ${yearlyLabel}`}
      className="inline-flex items-center gap-1 rounded-xl bg-muted p-1"
    >
      {(["monthly", "yearly"] as BillingCycle[]).map((item) => {
        const active = item === cycle;
        return (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item)}
            className={cn(
              "flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] transition-colors",
              "outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
              active ? "bg-card font-medium text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item === "monthly" ? monthlyLabel : yearlyLabel}
            {item === "yearly" && !active ? (
              <span className="rounded-full bg-[color-mix(in_oklab,var(--success)_16%,transparent)] px-1.5 text-[10px] text-[var(--success)]">
                {saveLabel}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/** Hero 下方的产品预览框：纯 CSS 骨架，不引用任何外部图片 */
function HeroPreview({ title, metricLabels }: { title: string; metricLabels: string[] }) {
  // 柱状图高度写死为演示骨架，仅作视觉示意
  const bars = [42, 58, 36, 72, 54, 80, 64];

  return (
    <div aria-hidden className="mx-auto mt-10 w-full max-w-3xl rounded-2xl border border-border/60 bg-card/60 p-2.5">
      <div className="rounded-xl border border-border/60 bg-background p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-muted-foreground/40" />
            <span className="size-2 rounded-full bg-muted-foreground/25" />
            <span className="size-2 rounded-full bg-muted-foreground/15" />
          </div>
          <span className="text-[10px] text-muted-foreground">{title}</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {metricLabels.map((label) => (
            <div key={label} className="space-y-1.5 rounded-xl border border-border/60 bg-card p-3">
              <div className="h-1.5 w-8 rounded-full bg-muted-foreground/25" />
              <div className="h-3 w-12 rounded bg-foreground/15" />
              <p className="pt-1 text-[9px] text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_132px]">
          <div className="rounded-xl border border-border/60 bg-card p-3">
            <div className="flex h-16 items-end gap-1.5">
              {bars.map((height, index) => (
                <span
                  key={index}
                  className="flex-1 rounded-sm bg-primary/50"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-border/60 bg-card p-3">
            {[10, 14, 8, 12].map((width, index) => (
              <div
                key={index}
                className="h-1.5 rounded-full bg-muted-foreground/20"
                style={{ width: `${width * 4}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** 定价卡片 */
function TierCard({
  tier,
  cycle,
  labels,
  onSelect,
}: {
  tier: PricingTier;
  cycle: BillingCycle;
  labels: { recommendedTag: string; currentTag: string; selectPlan: string };
  onSelect: () => void;
}) {
  const price = cycle === "monthly" ? tier.monthlyPrice : tier.yearlyPrice;
  const showYearlyHint = cycle === "yearly" && Boolean(tier.yearlyHint);

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border bg-card p-6",
        tier.recommended ? "border-primary/50" : "border-border/60",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 space-y-1">
          <p className="text-[15px] font-semibold tracking-tight">{tier.name}</p>
          {tier.description ? (
            <p className="text-xs text-muted-foreground">{tier.description}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {tier.recommended ? <Badge>{labels.recommendedTag}</Badge> : null}
          {tier.current ? <Badge variant="outline">{labels.currentTag}</Badge> : null}
        </div>
      </div>

      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="text-3xl font-bold tabular-nums tracking-tight">{price}</span>
        {tier.priceNote ? (
          <span className="text-xs text-muted-foreground">{tier.priceNote}</span>
        ) : null}
      </div>

      <div className="mt-1 min-h-[16px] text-[11px] text-[var(--success)]">
        {showYearlyHint ? tier.yearlyHint : null}
      </div>

      <Button
        className="mt-4"
        block
        variant={tier.current ? "outline" : tier.recommended ? "primary" : "secondary"}
        disabled={tier.current}
        onClick={onSelect}
      >
        {tier.current ? labels.currentTag : (tier.ctaLabel ?? labels.selectPlan)}
      </Button>

      <ul className="mt-6 space-y-2.5">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-[13px] leading-relaxed text-foreground/85">
            <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * 高转化 SaaS 落地页（模块唯一主组件）。
 *
 * 契约：
 * - 只接收 data / defaultCycle / onSelectPlan / onPrimaryCta / onSecondaryCta；
 * - 不读 localStorage、不发请求、不引用其他模块内部实现；
 * - 视觉全部走设计令牌，兼容 3 套主题与暗色模式。
 */
export function LandingView({
  data,
  defaultCycle = "monthly",
  theme,
  className,
  onSelectPlan,
  onPrimaryCta,
  onSecondaryCta,
}: LandingProps) {
  const { copy, brand, nav, navCta, hero, features, tiers, faq, cta, footerGroups } = data;
  const [cycle, setCycle] = useState<BillingCycle>(defaultCycle);
  const [openFaqId, setOpenFaqId] = useState<string | null>(faq[0]?.id ?? null);
  const mark = brand.mark ?? brand.name.slice(0, 1).toUpperCase();

  return (
    <div data-theme={theme} className={cn("scroll-smooth bg-background text-foreground", className)}>
      {/* 顶部极简导航 */}
      <header className="sticky top-0 z-10 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 lg:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
              {mark}
            </span>
            <span className="text-[15px] font-semibold tracking-tight">{brand.name}</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Button size="sm" onClick={onPrimaryCta}>
            {navCta.label}
          </Button>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto w-full max-w-6xl px-5 pt-16 pb-16 text-center lg:px-8 lg:pt-24 lg:pb-24">
          <div className="mx-auto max-w-3xl space-y-5">
            {hero.eyebrow ? <Badge>{hero.eyebrow}</Badge> : null}

            <h1 className="text-balance text-4xl font-semibold leading-[1.15] tracking-tight lg:text-5xl">
              {hero.title}
            </h1>

            <p className="mx-auto max-w-[52ch] text-sm leading-relaxed text-muted-foreground lg:text-[15px]">
              {hero.description}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Button size="lg" onClick={onPrimaryCta}>
                {hero.primaryCta.label}
              </Button>
              {hero.secondaryCta ? (
                <Button variant="outline" size="lg" onClick={onSecondaryCta}>
                  {hero.secondaryCta.label}
                </Button>
              ) : null}
            </div>

            {hero.note ? <p className="text-[11px] text-muted-foreground">{hero.note}</p> : null}
          </div>

          <HeroPreview title={hero.preview.title} metricLabels={hero.preview.metricLabels} />
        </section>

        {/* 特性 */}
        <section id="features" className="border-t border-border/60">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
            <div className="max-w-[44ch] space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight">{copy.featuresTitle}</h2>
              <p className="text-sm text-muted-foreground">{copy.featuresSubtitle}</p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Card key={feature.id} className="border-border/60 p-6">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary-soft-foreground">
                      <Icon className="size-5" />
                    </span>
                    <p className="mt-4 text-[15px] font-semibold tracking-tight">{feature.title}</p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* 定价 */}
        <section id="pricing" className="border-t border-border/60 bg-card/40">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-[44ch] space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight">{copy.pricingTitle}</h2>
                <p className="text-sm text-muted-foreground">{copy.pricingSubtitle}</p>
              </div>

              <CycleSwitch
                cycle={cycle}
                monthlyLabel={copy.monthlyLabel}
                yearlyLabel={copy.yearlyLabel}
                saveLabel={copy.yearlySaveLabel}
                onChange={setCycle}
              />
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {tiers.map((tier) => (
                <TierCard
                  key={tier.id}
                  tier={tier}
                  cycle={cycle}
                  labels={{
                    recommendedTag: copy.recommendedTag,
                    currentTag: copy.currentTag,
                    selectPlan: copy.selectPlan,
                  }}
                  onSelect={() => onSelectPlan?.(tier, cycle)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-border/60">
          <div className="mx-auto w-full max-w-3xl px-5 py-16 lg:px-8 lg:py-24">
            <div className="space-y-2 text-center">
              <h2 className="text-2xl font-semibold tracking-tight">{copy.faqTitle}</h2>
              <p className="text-sm text-muted-foreground">{copy.faqSubtitle}</p>
            </div>

            <div className="mt-10 divide-y divide-border/60 rounded-2xl border border-border/60 bg-card">
              {faq.map((item) => {
                const open = item.id === openFaqId;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`pk-faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(open ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-muted/40"
                    >
                      <span className="text-[14px] font-medium">{item.question}</span>
                      <ChevronDown
                        className={cn(
                          "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                          open ? "rotate-180" : "",
                        )}
                      />
                    </button>

                    <div
                      id={`pk-faq-panel-${item.id}`}
                      className={cn(
                        "grid transition-all duration-200 ease-out",
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-4 text-[13px] leading-relaxed text-muted-foreground">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 底部 CTA */}
        <section className="border-t border-border/60">
          <div className="mx-auto w-full max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
            <div className="rounded-2xl border border-border/60 bg-primary-soft/40 px-6 py-12 text-center">
              <h2 className="text-2xl font-semibold tracking-tight">{cta.title}</h2>
              <p className="mx-auto mt-2 max-w-[48ch] text-sm text-muted-foreground">
                {cta.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Button size="lg" onClick={onPrimaryCta}>
                  {cta.primary.label}
                </Button>
                {cta.secondary ? (
                  <Button variant="outline" size="lg" onClick={onSecondaryCta}>
                    {cta.secondary.label}
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <footer className="border-t border-border/60">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))] lg:px-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
                {mark}
              </span>
              <span className="text-sm font-semibold tracking-tight">{brand.name}</span>
            </div>
            <p className="text-[11px] text-muted-foreground">{copy.footerNote}</p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title} className="space-y-2.5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {group.title}
              </p>
              <ul className="space-y-1.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
