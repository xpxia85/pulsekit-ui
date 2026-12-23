import { useCallback, useRef, useState } from "react";
import { Eraser, Loader2, ShieldAlert } from "lucide-react";
import { BillingPlans, type BillingAction, type BillingViewState } from "@pulsekit/billing";
import { EmptyState } from "@pulsekit/core";
import { Badge, Button, Card } from "@pulsekit/ui";

interface LogEntry {
  id: number;
  time: string;
  type: string;
  payload: string;
}

/** 订阅与账单预览页：周期与动作全部回传，页面层只做状态托管 */
export function BillingPreviewPage() {
  const [cycle, setCycle] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const sequenceRef = useRef(0);

  /** 接收模块动作并记录 */
  const handleAction = useCallback((action: BillingAction) => {
    sequenceRef.current += 1;
    setLogs((previous) =>
      [
        {
          id: sequenceRef.current,
          time: new Date().toLocaleTimeString("zh-CN", { hour12: false }),
          type: action.type,
          payload: "payload" in action && action.payload ? JSON.stringify(action.payload) : "—",
        },
        ...previous,
      ].slice(0, 12),
    );

    if (action.type === "cycle.change") setCycle(action.payload.cycle);
  }, []);

  const state: BillingViewState = { cycle: cycle as BillingViewState["cycle"], loading, error };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">@pulsekit/billing</Badge>
          <span className="text-xs text-muted-foreground">
            价格与状态文案均由数据侧格式化，模块只负责排版与动作回传
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setLoading((current) => !current)}>
            <Loader2 />
            {loading ? "结束加载" : "模拟加载"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setError("账单同步失败（演示数据，未发起真实请求）")}
          >
            <ShieldAlert />
            注入错误
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setLogs([])} disabled={!logs.length}>
            <Eraser />
            清空日志
          </Button>
        </div>
      </header>

      <BillingPlans state={state} onAction={handleAction} />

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
              description="切换月付/年付、选择套餐或下载账单，动作会实时出现在这里。"
              className="min-h-[140px]"
            />
          )}
        </div>
      </Card>
    </div>
  );
}
