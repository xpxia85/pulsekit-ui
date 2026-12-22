import { useCallback, useRef, useState } from "react";
import { Eraser, Loader2, ShieldAlert } from "lucide-react";
import {
  AuthSplitView,
  type AuthAction,
  type AuthFieldErrors,
  type AuthViewState,
} from "@pulsekit/auth";
import { EmptyState } from "@pulsekit/core";
import { Badge, Button, Card } from "@pulsekit/ui";

interface LogEntry {
  id: number;
  time: string;
  type: string;
  payload: string;
}

/** 日志里屏蔽密码类字段，避免演示时把明文凭据打出来 */
function maskSensitive(payload: unknown): unknown {
  if (!payload || typeof payload !== "object") return payload;
  return Object.fromEntries(
    Object.entries(payload as Record<string, unknown>).map(([key, value]) =>
      /password/i.test(key) ? [key, "••••••"] : [key, value],
    ),
  );
}

/** 认证模块预览页：左侧真实模块，右侧是它发出的 action 流，用于验证 Props 契约 */
export function AuthPreviewPage() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<AuthFieldErrors | undefined>(undefined);
  const timerRef = useRef<number | null>(null);
  const sequenceRef = useRef(0);

  /** 接收模块动作：写日志，并在表单提交时模拟一次异步请求 */
  const handleAction = useCallback((action: AuthAction) => {
    sequenceRef.current += 1;
    const entry: LogEntry = {
      id: sequenceRef.current,
      time: new Date().toLocaleTimeString("zh-CN", { hour12: false }),
      type: action.type,
      payload: JSON.stringify(maskSensitive(action.payload)),
    };
    setLogs((previous) => [entry, ...previous].slice(0, 20));

    if (action.type.endsWith(".submit")) {
      setErrors(undefined);
      setLoading(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setLoading(false), 1200);
    }
  }, []);

  /** 注入一条服务端表单级错误，演示 state.errors 通道 */
  const injectError = () => {
    setErrors({ form: "邮箱或密码错误（演示数据，未发起真实请求）" });
  };

  const state: AuthViewState = { loading, errors };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">认证模块 · 实时预览</h2>
          <p className="text-sm text-muted-foreground">
            模块不持有业务状态：加载态与错误都从外部注入，所有交互以 action 形式回传。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setLoading((current) => !current)}>
            <Loader2 />
            {loading ? "结束加载" : "模拟加载"}
          </Button>
          <Button variant="outline" size="sm" onClick={injectError}>
            <ShieldAlert />
            注入错误
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setLogs([])} disabled={!logs.length}>
            <Eraser />
            清空日志
          </Button>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="overflow-hidden p-0">
          <AuthSplitView className="min-h-[680px]" state={state} onAction={handleAction} />
        </Card>

        <Card className="flex max-h-[680px] min-h-[420px] flex-col overflow-hidden p-0">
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
                      <span className="truncate font-mono text-[11px] font-medium text-foreground">
                        {log.type}
                      </span>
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
                description="在左侧表单里切换视图或提交，动作会实时出现在这里。"
                className="min-h-[320px]"
              />
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
