import type { ReactNode } from "react";

/** 主题名，与 @pulsekit/tokens 的 data-theme 取值一致；允许业务方自定义扩展 */
export type LandingThemeName = "pulse" | "ocean" | "ember" | (string & {});

/** 品牌标识 */
export interface LandingBrand {
  name: string;
  /** 角标字符，缺省取 name 首字符 */
  mark?: string;
}

/** 顶部导航项 */
export interface LandingNavItem {
  label: string;
  href: string;
}

/** 一个 CTA 按钮 */
export interface LandingCtaButton {
  id: string;
  label: string;
}

/** Hero 区 */
export interface LandingHero {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta: LandingCtaButton;
  secondaryCta?: LandingCtaButton;
  /** CTA 下方的小字说明 */
  note?: string;
  /** 右侧能力清单 */
  highlights: string[];
}

/** 特性卡片，icon 由数据侧提供，模块不内置图标库 */
export interface LandingFeature {
  id: string;
  title: string;
  description: string;
  icon?: ReactNode;
}

/** 数据条 */
export interface LandingMetric {
  value: string;
  label: string;
}

/** 客户证言 */
export interface LandingTestimonial {
  quote: string;
  author: string;
  role: string;
}

/** 底部 CTA 区 */
export interface LandingCtaBlock {
  title: string;
  description: string;
  primary: LandingCtaButton;
  secondary?: LandingCtaButton;
}

/** 页脚分组 */
export interface LandingFooterGroup {
  title: string;
  links: LandingNavItem[];
}

/** 所有可见文案从数据进来，便于整体替换语言 */
export interface LandingCopy {
  trustPrefix: string;
  featuresTitle: string;
  featuresSubtitle: string;
  metricsTitle: string;
  testimonialTitle: string;
  footerNote: string;
}

/** 模块渲染所需的全部数据 */
export interface LandingViewData {
  copy: LandingCopy;
  brand: LandingBrand;
  nav: LandingNavItem[];
  navCta: LandingCtaButton;
  hero: LandingHero;
  trustLogos: string[];
  features: LandingFeature[];
  metrics: LandingMetric[];
  testimonial: LandingTestimonial;
  cta: LandingCtaBlock;
  footerGroups: LandingFooterGroup[];
}

/** 模块对外发出的唯一动作通道 */
export type LandingAction =
  | { type: "nav.click"; payload: { href: string } }
  | { type: "cta.click"; payload: { ctaId: string } }
  | { type: "footer.click"; payload: { label: string } };

/** 主组件入参：只有 data / theme / onAction，落地页无异步状态 */
export interface SaasLandingProps {
  data?: LandingViewData;
  theme?: LandingThemeName;
  className?: string;
  onAction?: (action: LandingAction) => void;
}
