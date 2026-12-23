import { Badge, Button, Card } from "@pulsekit/ui";
import { landingMockData } from "./mock";
import type { LandingAction, SaasLandingProps } from "./types";

/** 勾选小图标：只用在能力清单里 */
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden className="size-3">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}

/**
 * SaaS 落地页模块主组件（唯一对外入口）。
 *
 * 契约：
 * - 只接收 data / theme / onAction；纯展示，无内部数据请求与路由；
 * - 导航、CTA、页脚链接都回传 action，由业务侧决定跳转或埋点；
 * - 所有文案与客户 Logo 都在 data 里，替换品牌不需要改组件。
 */
export function SaasLanding({ data = landingMockData, theme, className, onAction }: SaasLandingProps) {
  const emit = (action: LandingAction) => {
    onAction?.(action);
  };

  const { copy, brand, nav, navCta, hero, trustLogos, features, metrics, testimonial, cta, footerGroups } =
    data;
  const mark = brand.mark ?? brand.name.slice(0, 1).toUpperCase();

  return (
    <div data-theme={theme} className={className}>
      <div className="bg-background text-foreground">
        {/* 顶部导航 */}
        <header className="sticky top-0 z-10 border-b border-border/60 bg-background/85 backdrop-blur">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
                {mark}
              </span>
              <span className="text-[15px] font-semibold tracking-tight">{brand.name}</span>
            </div>

            <nav className="hidden items-center gap-1 md:flex">
              {nav.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => emit({ type: "nav.click", payload: { href: item.href } })}
                  className="rounded-xl px-3 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <Button size="sm" onClick={() => emit({ type: "cta.click", payload: { ctaId: navCta.id } })}>
              {navCta.label}
            </Button>
          </div>
        </header>

        {/* Hero */}
        <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:py-20">
          <div className="space-y-5">
            {hero.eyebrow ? <Badge>{hero.eyebrow}</Badge> : null}

            <h1 className="max-w-[18ch] text-[34px] font-semibold leading-[1.2] tracking-tight text-balance lg:text-[40px]">
              {hero.title}
            </h1>

            <p className="max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
              {hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={() => emit({ type: "cta.click", payload: { ctaId: hero.primaryCta.id } })}>
                {hero.primaryCta.label}
              </Button>
              {hero.secondaryCta ? (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() =>
                    emit({ type: "cta.click", payload: { ctaId: hero.secondaryCta!.id } })
                  }
                >
                  {hero.secondaryCta.label}
                </Button>
              ) : null}
            </div>

            {hero.note ? <p className="text-[11px] text-muted-foreground">{hero.note}</p> : null}
          </div>

          <Card className="h-fit border-border/60 p-6">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {brand.name} 提供
            </p>
            <ul className="mt-4 space-y-3">
              {hero.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] text-foreground/85">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-soft-foreground">
                    <CheckIcon />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-end gap-6 border-t border-border/60 pt-4">
              {metrics.slice(0, 2).map((metric) => (
                <div key={metric.label} className="space-y-0.5">
                  <p className="text-xl font-bold tabular-nums tracking-tight">{metric.value}</p>
                  <p className="text-[11px] text-muted-foreground">{metric.label}</p>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* 客户 Logo 墙 */}
        <section className="border-y border-border/60 bg-card/50">
          <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-6">
            <span className="text-[11px] text-muted-foreground">{copy.trustPrefix}</span>
            {trustLogos.map((logo) => (
              <span key={logo} className="text-[13px] font-medium text-muted-foreground/80">
                {logo}
              </span>
            ))}
          </div>
        </section>

        {/* 特性 */}
        <section id="features" className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="max-w-[42ch] space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">{copy.featuresTitle}</h2>
            <p className="text-sm text-muted-foreground">{copy.featuresSubtitle}</p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.id} className="border-border/60 p-5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary-soft text-[13px] font-semibold text-primary-soft-foreground">
                  {feature.icon ?? feature.title.slice(0, 1)}
                </span>
                <p className="mt-4 text-[15px] font-semibold tracking-tight">{feature.title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* 数据条 */}
        <section id="metrics" className="mx-auto w-full max-w-6xl px-6 pb-16">
          <Card className="border-border/60 px-6 py-8">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {copy.metricsTitle}
            </p>
            <dl className="mt-5 grid gap-6 sm:grid-cols-3">
              {metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <dd className="text-3xl font-bold tabular-nums tracking-tight">{metric.value}</dd>
                  <dt className="text-xs text-muted-foreground">{metric.label}</dt>
                </div>
              ))}
            </dl>
          </Card>
        </section>

        {/* 客户证言 */}
        <section id="testimonial" className="mx-auto w-full max-w-6xl px-6 pb-16">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
            <h2 className="max-w-[16ch] text-2xl font-semibold leading-snug tracking-tight">
              {copy.testimonialTitle}
            </h2>

            <Card className="border-border/60 p-6">
              <p className="text-[15px] leading-relaxed text-foreground/90">
                “{testimonial.quote}”
              </p>
              <div className="mt-5 flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-full bg-muted text-[11px] font-semibold text-muted-foreground">
                  {testimonial.author.slice(0, 1)}
                </span>
                <div className="space-y-0.5">
                  <p className="text-[13px] font-medium">{testimonial.author}</p>
                  <p className="text-[11px] text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* 底部 CTA */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-16">
          <Card className="border-border/60 bg-primary-soft/40 p-8 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">{cta.title}</h2>
            <p className="mx-auto mt-2 max-w-[46ch] text-sm text-muted-foreground">
              {cta.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" onClick={() => emit({ type: "cta.click", payload: { ctaId: cta.primary.id } })}>
                {cta.primary.label}
              </Button>
              {cta.secondary ? (
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => emit({ type: "cta.click", payload: { ctaId: cta.secondary!.id } })}
                >
                  {cta.secondary.label}
                </Button>
              ) : null}
            </div>
          </Card>
        </section>

        {/* 页脚 */}
        <footer className="border-t border-border/60">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]">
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
                      <button
                        type="button"
                        onClick={() => emit({ type: "footer.click", payload: { label: link.label } })}
                        className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}
