import type { LucideIcon } from "lucide-react";

/** 主题名，与 @pulsekit/tokens 的 data-theme 取值一致；允许业务方自定义扩展 */
export type LandingThemeName = "pulse" | "ocean" | "ember" | (string & {});

/** 计费周期 */
export type BillingCycle = "monthly" | "yearly";

/** 品牌标识 */
export interface LandingBrand {
  name: string;
  /** 角标字符，缺省取 name 首字符 */
  mark?: string;
}

/** 导航项 / 页脚链接 */
export interface LandingNavItem {
  label: string;
  href: string;
}

/** 一个 CTA 按钮 */
export interface LandingCtaButton {
  id: string;
  label: string;
}

/** Hero 区的产品预览框文案（图形本身由模块用纯 CSS 骨架绘制） */
export interface LandingHeroPreview {
  title: string;
  /** 三个指标格的标签 */
  metricLabels: string[];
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
  preview: LandingHeroPreview;
}

/** 特性卡片：图标必须是 lucide-react 组件，避免引入外部图片 */
export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

/** 定价档位 */
export interface PricingTier {
  id: string;
  name: string;
  description?: string;
  /** 已格式化好的价格文案，例如 "¥299" */
  monthlyPrice: string;
  yearlyPrice: string;
  /** 价格说明，例如 "每月 / 席" */
  priceNote?: string;
  features: string[];
  /** 推荐档位：强调边框 + 徽章 */
  recommended?: boolean;
  /** 当前已购档位：CTA 置灰 */
  current?: boolean;
  /** 自定义 CTA 文案，缺省用 copy.selectPlan */
  ctaLabel?: string;
  /** 年付优惠说明，例如 "年付省 20%" */
  yearlyHint?: string;
}

/** FAQ 条目 */
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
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
  featuresTitle: string;
  featuresSubtitle: string;
  pricingTitle: string;
  pricingSubtitle: string;
  monthlyLabel: string;
  yearlyLabel: string;
  yearlySaveLabel: string;
  recommendedTag: string;
  currentTag: string;
  selectPlan: string;
  faqTitle: string;
  faqSubtitle: string;
  footerNote: string;
}

/** 模块渲染所需的全部数据 */
export interface LandingViewData {
  brand: LandingBrand;
  nav: LandingNavItem[];
  navCta: LandingCtaButton;
  hero: LandingHero;
  features: FeatureItem[];
  tiers: PricingTier[];
  faq: FaqItem[];
  cta: LandingCtaBlock;
  footerGroups: LandingFooterGroup[];
  copy: LandingCopy;
}

/**
 * 主组件入参：只接收 data / defaultCycle / 三个语义回调。
 * 模块内部不读 localStorage、不发请求、不依赖路由。
 */
export interface LandingProps {
  data: LandingViewData;
  defaultCycle?: BillingCycle;
  theme?: LandingThemeName;
  className?: string;
  /** 点击某个档位的购买按钮，回调带回档位与当前计费周期 */
  onSelectPlan?: (tier: PricingTier, cycle: BillingCycle) => void;
  onPrimaryCta?: () => void;
  onSecondaryCta?: () => void;
}
