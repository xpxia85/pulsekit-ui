import type { SVGProps } from "react";

/** 通用线性图标属性 */
type IconProps = SVGProps<SVGSVGElement>;

/** 搜索 */
export function SearchIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path strokeLinecap="round" d="M16 16l4.5 4.5" />
    </svg>
  );
}

/** 清空 */
export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden {...props}>
      <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/** 空书架 */
export function ShelfIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 5.5h5v13H4zM11 5.5h4.5v13H11z" />
      <path strokeLinecap="round" d="M17.8 6.4l1.7 12.2" />
    </svg>
  );
}
