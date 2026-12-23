import { useCallback, useRef, useState } from "react";
import { Eraser, Monitor } from "lucide-react";
import { SaasLanding, type LandingAction } from "@pulsekit/landing";
import { EmptyState } from "@pulsekit/core";
import { Badge, Button, Card } from "@pulsekit/ui";

interface LogEntry {
  id: number;
  time: string;
  type: string;
  payload: string;
}

/** 落地页预览：所有链接都不跳转，只把点击回传到动作流，方便核对埋点 */
export function LandingPreviewPage() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const sequenceRef = useRef(0);

  const handleAction = useCallback((action: LandingAction) => {
    sequenceRef.current += 1;
    setLogs((previous) =>
      [
        {
          id: sequenceRef.current,
          time: new Date().toLocaleTimeString("zh-CN", { hour12: false }),
          type: action.type,
          payload: JSON.stringify(action.payload),
        },
        ...previous,
      ].slice(0, 12),
    );
  }, []);

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">@pulsekit/landing</Badge>
          <span className="text-xs text-muted-foreground">
            纯展示模块，无异步状态；导航、CTA、页脚点击全部以 action 回传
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
        <SaasLanding onAction={handleAction} />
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
              description="点导航、试用按钮或页脚链接，点击事件会出现在这里。"
              className="min-h-[140px]"
            />
          )}
        </div>
      </Card>
    </div>
  );
}
