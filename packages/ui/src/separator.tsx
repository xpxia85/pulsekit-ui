import type { ComponentProps } from "react";
import { cn } from "@pulsekit/core";

export interface SeparatorProps extends Omit<ComponentProps<"div">, "children"> {
  /** 中线上的说明文字，例如"或使用邮箱登录" */
  label?: string;
}

/**
 * 分隔线：有 label 时渲染成"线 + 文字 + 线"，无 label 时是条极细实线。
 */
export function Separator({ label, className, ...props }: SeparatorProps) {
  if (!label) {
    return <div role="separator" className={cn("h-px w-full bg-border", className)} {...props} />;
  }

  return (
    <div
      role="separator"
      className={cn("flex items-center gap-3 text-xs text-muted-foreground", className)}
      {...props}
    >
      <span className="h-px flex-1 bg-border" />
      <span className="shrink-0">{label}</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
