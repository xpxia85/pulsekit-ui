import type { ComponentProps } from "react";
import { cn } from "@pulsekit/core";

export interface InputProps extends ComponentProps<"input"> {}

/**
 * 基础输入框：高度与按钮 md 尺寸对齐（44px），圆角 rounded-xl。
 * 校验失败时由外部传入 aria-invalid，边框自动转为危险色。
 */
export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "flex h-11 w-full rounded-xl border border-input bg-card px-3.5 text-sm text-foreground",
        "transition-colors duration-[var(--pk-duration-fast)]",
        "placeholder:text-muted-foreground/70",
        "outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20",
        "aria-[invalid=true]:border-danger aria-[invalid=true]:ring-danger/15",
        "disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}
