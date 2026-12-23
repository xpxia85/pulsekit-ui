import { useCallback, useRef, useState } from "react";
import { Eraser, Loader2 } from "lucide-react";
import { MobileHubView, type MobileHubAction, type MobileHubViewState } from "@pulsekit/mobile-hub";
import { EmptyState } from "@pulsekit/core";
import { Badge, Button, Card } from "@pulsekit/ui";

interface LogEntry {
  id: number;
  time: string;
  type: string;
  payload: string;
}

/** 移动端预览：手机框里渲染模块，Tab 与卡片点击都回传到动作流 */
export function MobileHubPreviewPage() {
  const [activeTabId, setActiveTabId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const sequenceRef = useRef(0);

  const handleAction = useCallback((action: MobileHubAction) => {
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

    if (action.type === "tab.change") setActiveTabId(action.payload.tabId);
    if (action.type === "notice.click") setActiveTabId("notice");
  }, []);

  const state: MobileHubViewState = { activeTabId, loading };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">@pulsekit/mobile-hub</Badge>
          <span className="text-xs text-muted-foreground">
            限宽 420px 的移动端布局，底部导航吸底，可直接放进 H5 或小程序 WebView
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setLoading((current) => !current)}>
            <Loader2 />
            {loading ? "结束加载" : "模拟加载"}
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setLogs([])} disabled={!logs.length}>
            <Eraser />
            清空日志
          </Button>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        {/* 手机框 */}
        <div className="flex justify-center">
          <div className="w-full max-w-[390px] rounded-[36px] border border-border/60 bg-card p-2">
            <div className="pk-scroll h-[700px] overflow-y-auto rounded-[30px] bg-background">
              <MobileHubView state={state} onAction={handleAction} className="min-h-full" />
            </div>
          </div>
        </div>

        <Card className="flex max-h-[700px] min-h-[420px] flex-col overflow-hidden p-0">
          <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
            <span className="text-[15px] font-semibold tracking-tight">动作流</span>
            <Badge variant="muted">{logs.length}</Badge>
          </div>

          <div className="pk-scroll min-h-0 flex-1 overflow-y-auto">
            {logs.length ? (
              <ul className="divide-y divide-border/60">
                {logs.map((log) => (
                  <li key={log.id} className="space-y-1 px-5 py-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-[11px] font-medium">{log.type}</span>
                      <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted-foreground">
                        {log.time}
                      </span>
                    </div>
                    <p className="break-all font-mono text-[11px] leading-relaxed text-muted-foreground">
                      {log.payload}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="还没有动作"
                description="切换底部 Tab、点快捷入口或卡片，动作会实时出现在这里。"
                className="min-h-[320px]"
              />
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
