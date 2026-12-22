import { cn } from "./cn";

export interface SkeletonProps {
  className?: string;
}

/**
 * 骨架屏基础块：通过 className 控制宽高与圆角。
 * 仅负责视觉占位，不带业务语义。
 */
export function Skeleton({ className }: SkeletonProps) {
  return <div aria-hidden className={cn("animate-pulse rounded-lg bg-muted", className)} />;
}
