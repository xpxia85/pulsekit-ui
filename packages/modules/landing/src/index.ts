/**
 * @pulsekit/landing 对外唯一入口。
 * 外部只能从这里导入，禁止深层引用内部实现。
 */
export { LandingView } from "./LandingView";
export { landingMockData } from "./mock";
export type {
  BillingCycle,
  FaqItem,
  FeatureItem,
  LandingBrand,
  LandingCopy,
  LandingCtaBlock,
  LandingCtaButton,
  LandingFooterGroup,
  LandingHero,
  LandingHeroPreview,
  LandingNavItem,
  LandingProps,
  LandingThemeName,
  LandingViewData,
  PricingTier,
} from "./types";
