import type { ComponentProps } from "react";
import { cn } from "@pulsekit/core";

/**
 * 卡片容器：rounded-2xl + 极细边框，不加重阴影（视觉分隔靠色块与描边）。
 */
export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-2xl border border-border/60 bg-card text-card-foreground", className)}
      {...props}
    />
  );
}

/** 卡片头部：统一内边距，标题与描述上下排布。 */
export function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1.5 p-6", className)} {...props} />;
}

/** 卡片标题：与页面主标题拉开层级，保持 15px / 600。 */
export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn("text-[15px] font-semibold tracking-tight text-foreground", className)}
      {...props}
    />
  );
}

/** 卡片描述：辅助说明文字统一 text-sm + muted。 */
export function CardDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

/** 卡片内容区：左右内边距与头部对齐，底部补足间距。 */
export function CardContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("px-6 pb-6", className)} {...props} />;
}

/** 卡片底部：常用于放置操作按钮，与内容区之间加一条极细分隔线。 */
export function CardFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex items-center gap-3 border-t border-border/60 px-6 py-4", className)}
      {...props}
    />
  );
}
