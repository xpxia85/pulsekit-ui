import type { ComponentProps } from "react";
import { cn } from "@pulsekit/core";

export interface LabelProps extends ComponentProps<"label"> {}

/**
 * 表单标签：小字号、中等字重，与输入框保持 6px 间距由使用方控制。
 */
export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn(
        "text-[13px] font-medium leading-none text-foreground",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}
