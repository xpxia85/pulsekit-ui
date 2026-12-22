import type { ReactNode } from "react";
import { cn } from "./cn";

export interface EmptyStateProps {
  /** 主标题，说明当前为什么是空的 */
  title: string;
  /** 补充说明，告诉用户可以做什么 */
  description?: string;
  /** 图标或插画，建议传 20~24px 的线性图标 */
  icon?: ReactNode;
  /** 主操作区域，例如"新建"按钮 */
  action?: ReactNode;
  className?: string;
}

/**
 * 通用空状态：所有数据区无数据时都必须渲染它，禁止直接留白。
 * 只做展示，不包含任何业务判断。
 */
export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-xl px-6 py-12 text-center",
        className,
      )}
    >
      {icon ? (
        <div className="flex size-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
          {icon}
        </div>
      ) : null}
      <div className="space-y-1">
        <p className="text-sm font-medium text-foreground">{title}</p>
        {description ? (
          <p className="mx-auto max-w-xs text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}
