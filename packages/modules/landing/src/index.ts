/**
 * @pulsekit/landing 对外唯一入口。
 * 外部只能从这里导入，禁止深层引用内部实现。
 */
export { SaasLanding } from "./saas-landing";
export { landingMockData } from "./mock";
export type {
  LandingAction,
  LandingBrand,
  LandingCopy,
  LandingCtaBlock,
  LandingCtaButton,
  LandingFeature,
  LandingFooterGroup,
  LandingHero,
  LandingMetric,
  LandingNavItem,
  LandingTestimonial,
  LandingThemeName,
  LandingViewData,
  SaasLandingProps,
} from "./types";
