import { cn } from "@pulsekit/core";
import type { AuthNotice } from "../types";

export interface NoticeBarProps {
  notice: AuthNotice;
  className?: string;
}

/** 顶部提示条：仅三种语义色，背景取同色 8% 透明度，不使用重阴影 */
export function NoticeBar({ notice, className }: NoticeBarProps) {
  const toneClass = {
    info: "bg-primary-soft text-primary-soft-foreground",
    success: "bg-[color-mix(in_oklab,var(--success)_12%,transparent)] text-[var(--success)]",
    danger: "bg-[color-mix(in_oklab,var(--danger)_12%,transparent)] text-[var(--danger)]",
  }[notice.tone];

  return (
    <div
      role="alert"
      className={cn("rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed", toneClass, className)}
    >
      {notice.message}
    </div>
  );
}
