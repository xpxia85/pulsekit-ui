import { useCallback, useRef, useState } from "react";
import { Eraser, Loader2, ShieldAlert } from "lucide-react";
import {
  DashboardOverview,
  type DashboardAction,
  type DashboardViewState,
} from "@pulsekit/dashboard";
import { EmptyState } from "@pulsekit/core";
import { Badge, Button, Card } from "@pulsekit/ui";

interface LogEntry {
  id: number;
  time: string;
  type: string;
  payload: string;
}

/** 数据总览预览页：模块与外部的状态往返（范围、刷新、点击）都在这里演示 */
export function DashboardPreviewPage() {
  const [rangeId, setRangeId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const timerRef = useRef<number | null>(null);
  const sequenceRef = useRef(0);

  /** 接收模块动作：范围切换受控、刷新模拟请求、其余写日志 */
  const handleAction = useCallback((action: DashboardAction) => {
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

    if (action.type === "range.change") {
      setRangeId(action.payload.rangeId);
    }

    if (action.type === "refresh") {
      setError(null);
      setLoading(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setLoading(false), 900);
    }
  }, []);

  const state: DashboardViewState = { loading, rangeId, error };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">@pulsekit/dashboard</Badge>
          <span className="text-xs text-muted-foreground">
            标题、范围切换与刷新由模块自带，下面按钮只做外部状态注入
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
            onClick={() => setError("数据拉取失败（演示数据，未发起真实请求）")}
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

      <DashboardOverview state={state} onAction={handleAction} />

      <Card className="overflow-hidden p-0">
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
          <span className="text-[15px] font-semibold tracking-tight">动作流</span>
          <Badge variant="muted">{logs.length}</Badge>
        </div>

        <div className="pk-scroll max-h-64 overflow-y-auto">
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
              description="切换时间范围、点击 KPI 或刷新，动作会实时出现在这里。"
              className="min-h-[160px]"
            />
          )}
        </div>
      </Card>
    </div>
  );
}
