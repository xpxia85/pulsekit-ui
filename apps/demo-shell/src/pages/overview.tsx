import { Link } from "react-router-dom";
import { ArrowRight, Check, Terminal } from "lucide-react";
import { Badge, Card } from "@pulsekit/ui";
import { MODULES, MODULE_CONTRACT } from "../site";

/** 概览页：模块清单 + 模块契约 + 抽离命令，作为买家第一眼看到的能力地图 */
export function OverviewPage() {
  const readyCount = MODULES.filter((item) => item.status === "ready").length;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8">
      <header className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight">模块清单</h2>
        <p className="text-sm text-muted-foreground">
          每个模块都是独立包，可单独抽走、单独售卖。当前已交付 {readyCount} 个样板模块，其余按优先级补齐。
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {MODULES.map((module) => (
          <Card
            key={module.id}
            className="flex flex-col gap-3 p-5 transition-colors hover:bg-muted/40"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <p className="text-[15px] font-semibold tracking-tight">{module.name}</p>
                <p className="truncate font-mono text-[11px] text-muted-foreground">{module.pkg}</p>
              </div>
              <Badge variant={module.status === "ready" ? "success" : "muted"}>
                {module.status === "ready" ? "可抽离" : "规划中"}
              </Badge>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">{module.summary}</p>

            {module.href ? (
              <Link
                to={module.href}
                className="mt-auto inline-flex items-center gap-1 text-[13px] font-medium text-primary transition-colors hover:opacity-80"
              >
                打开预览
                <ArrowRight className="size-3.5" />
              </Link>
            ) : (
              <span className="mt-auto text-[13px] text-muted-foreground/70">待排期</span>
            )}
          </Card>
        ))}
      </div>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-semibold tracking-tight">模块契约</span>
            <Badge variant="outline">4 条</Badge>
          </div>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {MODULE_CONTRACT.map((rule) => (
              <li key={rule.title} className="flex gap-2.5">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary-soft-foreground">
                  <Check className="size-3" />
                </span>
                <div className="space-y-0.5">
                  <p className="text-[13px] font-medium">{rule.title}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">{rule.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-2">
            <Terminal className="size-4 text-muted-foreground" />
            <span className="text-[15px] font-semibold tracking-tight">抽离单个模块</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            导出带 tokens / ui / core 与可运行 playground 的独立目录，买家 npm install 即可启动。
          </p>
          <pre className="pk-scroll mt-3 overflow-x-auto rounded-xl bg-muted p-3.5 font-mono text-[11px] leading-relaxed text-foreground/80">
            {"pnpm extract auth\ncd dist-modules/auth\nnpm install\nnpm run dev"}
          </pre>
        </Card>
      </section>
    </div>
  );
}
