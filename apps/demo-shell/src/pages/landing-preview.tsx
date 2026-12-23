import { useCallback, useRef, useState } from "react";
import { Eraser, Monitor } from "lucide-react";
import { LandingView, landingMockData, type BillingCycle, type PricingTier } from "@pulsekit/landing";
import { EmptyState } from "@pulsekit/core";
import { Badge, Button, Card } from "@pulsekit/ui";

interface LogEntry {
  id: number;
  time: string;
  type: string;
  payload: string;
}

/** 落地页预览：导航锚点走原生锚链接，CTA 与购买按钮全部回传到动作流 */
export function LandingPreviewPage() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const sequenceRef = useRef(0);

  /** 追加一条事件日志 */
  const pushLog = useCallback((type: string, payload: string) => {
    sequenceRef.current += 1;
    setLogs((previous) =>
      [
        {
          id: sequenceRef.current,
          time: new Date().toLocaleTimeString("zh-CN", { hour12: false }),
          type,
          payload,
        },
        ...previous,
      ].slice(0, 12),
    );
  }, []);

  /** 选择套餐 */
  const handleSelectPlan = (tier: PricingTier, cycle: BillingCycle) => {
    pushLog("plan.select", JSON.stringify({ tierId: tier.id, cycle }));
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">@pulsekit/landing</Badge>
          <span className="text-xs text-muted-foreground">
            只接收 data 与三个语义回调，定价切换与 FAQ 折叠在模块内完成
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setLogs([])} disabled={!logs.length}>
            <Eraser />
            清空日志
          </Button>
        </div>
      </header>

      <Card className="overflow-hidden border-border/60 p-0">
        <div className="flex items-center gap-2 border-b border-border/60 bg-muted/40 px-4 py-2">
          <Monitor className="size-3.5 text-muted-foreground" />
          <span className="font-mono text-[11px] text-muted-foreground">pulsekit.dev/landing</span>
        </div>

        <LandingView
          data={landingMockData}
          defaultCycle="monthly"
          onSelectPlan={handleSelectPlan}
          onPrimaryCta={() => pushLog("cta.primary", "—")}
          onSecondaryCta={() => pushLog("cta.secondary", "—")}
        />
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
          <span className="text-[15px] font-semibold tracking-tight">动作流</span>
          <Badge variant="muted">{logs.length}</Badge>
        </div>

        <div className="pk-scroll max-h-56 overflow-y-auto">
          {logs.length ? (
            <ul className="divide-y divide-border/60">
              {logs.map((log) => (
                <li key={log.id} className="flex items-center justify-between gap-3 px-5 py-2.5">
                  <span className="truncate font-mono text-[11px] font-medium">{log.type}</span>
                  <span className="truncate font-mono text-[11px] text-muted-foreground">
                    {log.payload}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground">
                    {log.time}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              title="还没有动作"
              description="切换月付/年付并点购买，或点主次按钮，事件会出现在这里。"
              className="min-h-[140px]"
            />
          )}
        </div>
      </Card>
    </div>
  );
}
