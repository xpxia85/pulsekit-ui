import type { ComponentProps } from "react";
import { cn } from "@pulsekit/core";

export interface CheckboxProps extends Omit<ComponentProps<"input">, "type"> {}

/**
 * 原生复选框：不引入 Radix，保证模块抽走后零额外依赖。
 */
export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <input
      type="checkbox"
      className={cn(
        "size-4 shrink-0 cursor-pointer rounded-[6px] border border-input bg-card",
        "accent-[var(--primary)]",
        "transition-colors duration-[var(--pk-duration-fast)]",
        "focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
      {...props}
    />
  );
}
