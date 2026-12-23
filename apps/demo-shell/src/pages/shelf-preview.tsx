import { useCallback, useRef, useState } from "react";
import { Eraser, Loader2 } from "lucide-react";
import { ShelfBrowser, type ShelfAction, type ShelfViewState } from "@pulsekit/shelf";
import { EmptyState } from "@pulsekit/core";
import { Badge, Button, Card } from "@pulsekit/ui";

interface LogEntry {
  id: number;
  time: string;
  type: string;
  payload: string;
}

/** 书架检索预览页：检索词与分类保持受控，动作全部回传到下方动作流 */
export function ShelfPreviewPage() {
  const [query, setQuery] = useState<string | undefined>(undefined);
  const [categoryId, setCategoryId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const sequenceRef = useRef(0);

  /** 接收模块动作：检索与分类写回受控状态，其余只记日志 */
  const handleAction = useCallback((action: ShelfAction) => {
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

    if (action.type === "query.change") setQuery(action.payload.query);
    if (action.type === "category.select") setCategoryId(action.payload.categoryId);
    if (action.type === "filter.reset") {
      setQuery("");
      setCategoryId("all");
    }
  }, []);

  const state: ShelfViewState = { query, categoryId, loading };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">@pulsekit/shelf</Badge>
          <span className="text-xs text-muted-foreground">
            检索与分类筛选在模块内本地兜底，动作同时回传，方便接服务端搜索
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

      <ShelfBrowser state={state} onAction={handleAction} />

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
              description="输入关键词、切换分类或点开条目，动作会实时出现在这里。"
              className="min-h-[140px]"
            />
          )}
        </div>
      </Card>
    </div>
  );
}
