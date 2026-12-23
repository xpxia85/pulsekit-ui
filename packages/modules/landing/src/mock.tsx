import type { SVGProps } from "react";
import type { LandingViewData } from "./types";

/** 特性图标：线性、1.7 描边，尺寸由调用方控制 */
function LayersIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4l8 4.5-8 4.5L4 8.5 12 4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 13l8 4.5 8-4.5" />
    </svg>
  );
}

/** 调色板图标 */
function PaletteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 4a8 8 0 0 0 0 16c1.2 0 1.8-.8 1.8-1.8 0-1.6 1-2.2 2.4-2.2H18a2.5 2.5 0 0 0 2.5-2.5C20.5 8 16.7 4 12 4z"
      />
      <circle cx="8.5" cy="10" r="1" />
      <circle cx="12" cy="8" r="1" />
      <circle cx="15.5" cy="10" r="1" />
    </svg>
  );
}

/** 接口/连接图标 */
function PlugIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0V8zM12 18v3" />
    </svg>
  );
}

/** 默认数据：演示用文案，商用交付时整份替换成品牌真实内容 */
export const landingMockData: LandingViewData = {
  brand: { name: "PulseKit", mark: "P" },
  nav: [
    { label: "特性", href: "#features" },
    { label: "数据", href: "#metrics" },
    { label: "客户", href: "#testimonial" },
  ],
  navCta: { id: "nav-trial", label: "免费试用" },
  hero: {
    eyebrow: "模块化 UI 产品线",
    title: "把界面拆成模块，把交付周期砍一半",
    description:
      "每个页面都是可单独抽离的包，复制进现有项目就能跑。设计令牌统一，换肤不用改组件。",
    primaryCta: { id: "hero-trial", label: "免费试用" },
    secondaryCta: { id: "hero-docs", label: "查看文档" },
    note: "无需信用卡 · 核心模块 MIT 开源",
    highlights: ["7 个可抽离模块", "3 套主题 + 暗色模式", "只认 Props，不绑后端", "自带 mock 与类型"],
  },
  trustLogos: ["轻舟设计", "云栖数据", "南岸科技", "万象零售"],
  features: [
    {
      id: "extract",
      title: "模块可单抽",
      description: "每个模块独立成包，一条命令导出为可运行目录，买单个也不踩坑。",
      icon: <LayersIcon className="size-4" />,
    },
    {
      id: "tokens",
      title: "设计令牌统一",
      description: "颜色、圆角、间距全部语义化，换主题像换变量一样简单。",
      icon: <PaletteIcon className="size-4" />,
    },
    {
      id: "contract",
      title: "契约式接口",
      description: "只接收 data / state / onAction，接任意后端与状态管理都不打架。",
      icon: <PlugIcon className="size-4" />,
    },
  ],
  metrics: [
    { value: "7", label: "可抽离模块" },
    { value: "0.8s", label: "平均首屏" },
    { value: "3 套", label: "内置主题" },
  ],
  testimonial: {
    quote: "从选模块到上线只花了三天，最省心的是换主题不用动任何组件代码。",
    author: "李承泽",
    role: "南岸科技 · 前端负责人",
  },
  cta: {
    title: "下个项目，直接从这里开始",
    description: "先拿一个模块试，跑通了再买整套，不会有沉没成本。",
    primary: { id: "footer-trial", label: "免费试用" },
    secondary: { id: "footer-plans", label: "查看套餐" },
  },
  footerGroups: [
    {
      title: "产品",
      links: [
        { label: "模块清单", href: "#features" },
        { label: "主题定制", href: "#tokens" },
        { label: "更新日志", href: "#changelog" },
      ],
    },
    {
      title: "资源",
      links: [
        { label: "接入文档", href: "#docs" },
        { label: "示例代码", href: "#examples" },
        { label: "常见问题", href: "#faq" },
      ],
    },
    {
      title: "公司",
      links: [
        { label: "关于我们", href: "#about" },
        { label: "联系合作", href: "#contact" },
        { label: "授权说明", href: "#license" },
      ],
    },
  ],
  copy: {
    trustPrefix: "已被这些团队用于生产环境",
    featuresTitle: "三件事做到位，交付自然快",
    featuresSubtitle: "不堆功能，只解决接入成本和一致性两个问题。",
    metricsTitle: "一些可验证的数字",
    testimonialTitle: "客户怎么说",
    footerNote: "© 2026 PulseKit · 页面为演示数据",
  },
};
