import type { AuthBrand, AuthStat } from "../types";
import { CheckIcon } from "./icons";

export interface BrandPanelProps {
  brand: AuthBrand;
  stats?: AuthStat[];
}

/**
 * 左侧品牌区：大面积留白 + 顶部一层极淡的主色光晕，
 * 内容为品牌角标、标语、3 条卖点与底部数据条。
 */
export function BrandPanel({ brand, stats }: BrandPanelProps) {
  const mark = brand.mark ?? brand.name.slice(0, 1).toUpperCase();

  return (
    <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-border/60 bg-card p-10 lg:flex xl:p-12">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 0% 0%, var(--primary-soft) 0%, transparent 58%)",
        }}
      />

      <div className="relative">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground">
            {mark}
          </span>
          <span className="text-[15px] font-semibold tracking-tight">{brand.name}</span>
        </div>

        <h1 className="mt-12 max-w-[15ch] text-[28px] font-semibold leading-[1.25] tracking-tight text-balance xl:text-[32px]">
          {brand.headline}
        </h1>

        {brand.description ? (
          <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">
            {brand.description}
          </p>
        ) : null}

        {brand.highlights?.length ? (
          <ul className="mt-8 space-y-3">
            {brand.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/80">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-soft-foreground">
                  <CheckIcon className="size-3" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {stats?.length ? (
        <dl className="relative mt-10 flex items-end gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <dd className="text-xl font-bold tabular-nums tracking-tight">{stat.value}</dd>
              <dt className="text-xs text-muted-foreground">{stat.label}</dt>
            </div>
          ))}
        </dl>
      ) : null}
    </aside>
  );
}
