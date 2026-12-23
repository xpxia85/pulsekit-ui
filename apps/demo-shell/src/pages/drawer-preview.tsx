import { useCallback, useRef, useState } from "react";
import { Eraser, Loader2, PanelRightOpen } from "lucide-react";
import {
  DetailTimelineDrawer,
  drawerMockData,
  type DrawerAction,
  type DrawerViewState,
} from "@pulsekit/drawer";
import { ShelfBrowser, shelfMockData, type ShelfAction, type ShelfViewState } from "@pulsekit/shelf";
import { EmptyState } from "@pulsekit/core";
import { Badge, Button, Card } from "@pulsekit/ui";

interface LogEntry {
  id: number;
  time: string;
  type: string;
  payload: string;
}

/**
 * 组合预览页：shelf 与 drawer 两个模块互不引用，
 * 页面层把 shelf 的 item.open 转成 drawer 的 data + open，这是模块化拼装的标准做法。
 */
export function DrawerPreviewPage() {
  const [open, setOpen] = useState(false);
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);
  const [query, setQuery] = useState<string | undefined>(undefined);
  const [categoryId, setCategoryId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const sequenceRef = useRef(0);

  /** 统一追加一条动作日志 */
  const pushLog = (type: string, payload: string) => {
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
  };

  /** shelf 的动作：同步筛选状态，点开条目时打开抽屉 */
  const handleShelfAction = useCallback((action: ShelfAction) => {
    pushLog(action.type, "payload" in action && action.payload ? JSON.stringify(action.payload) : "—");

    if (action.type === "query.change") setQuery(action.payload.query);
    if (action.type === "category.select") setCategoryId(action.payload.categoryId);
    if (action.type === "filter.reset") {
      setQuery("");
      setCategoryId("all");
    }
    if (action.type === "item.open") {
      const item = shelfMockData.items.find((entry) => entry.id === action.payload.itemId);
      setSelectedTitle(item?.title ?? null);
      setOpen(true);
    }
  }, []);

  /** drawer 的动作：关闭时收起面板 */
  const handleDrawerAction = useCallback((action: DrawerAction) => {
    pushLog(action.type, "payload" in action && action.payload ? JSON.stringify(action.payload) : "—");
    if (action.type === "drawer.close") setOpen(false);
  }, []);

  const shelfState: ShelfViewState = { query, categoryId };
  const drawerState: DrawerViewState = { open, loading };

  const drawerData = {
    ...drawerMockData,
    title: selectedTitle ?? drawerMockData.title,
    subtitle: selectedTitle ? "来自书架检索 · 详情预览" : drawerMockData.subtitle,
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">shelf + drawer</Badge>
          <span className="text-xs text-muted-foreground">
            两个模块零引用：点卡片由页面层把 item.open 转成抽屉的 data 与 open
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
            <PanelRightOpen />
            打开抽屉
          </Button>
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

      <ShelfBrowser state={shelfState} onAction={handleShelfAction} />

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
              description="点开书架卡片，抽屉会从右侧滑出，两个模块的动作都会记录在这里。"
              className="min-h-[140px]"
            />
          )}
        </div>
      </Card>

      <DetailTimelineDrawer
        data={drawerData}
        state={drawerState}
        onAction={handleDrawerAction}
      />
    </div>
  );
}
