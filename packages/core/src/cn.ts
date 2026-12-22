import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * 合并类名：clsx 处理条件拼接，tailwind-merge 消除 Tailwind 冲突类。
 * 所有模块与 ui 组件的 className 透传都必须经过它。
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
