import type { SVGProps } from "react";

/** 通用线性图标属性 */
type IconProps = SVGProps<SVGSVGElement>;

/** 上升箭头 */
export function ArrowUpIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H9M17 7v8" />
    </svg>
  );
}

/** 下降箭头 */
export function ArrowDownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7l10 10M17 17H9M17 17V9" />
    </svg>
  );
}

/** 横线（用于持平的指标） */
export function DashIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden {...props}>
      <path strokeLinecap="round" d="M6 12h12" />
    </svg>
  );
}

/** 刷新 */
export function RefreshIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 11a8 8 0 1 0-2.3 5.6M20 5v6h-6"
      />
    </svg>
  );
}

/** 空状态用的收件图标 */
export function InboxIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.5 13.5 6 5.5h12l2.5 8M3.5 13.5V18a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1v-4.5M3.5 13.5h4l1 2h7l1-2h4"
      />
    </svg>
  );
}
