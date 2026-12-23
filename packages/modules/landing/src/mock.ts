import { Layers, Palette, Plug } from "lucide-react";
import type { LandingViewData } from "./types";

/** 默认数据：中文演示数据，商用交付时整份替换成品牌真实内容 */
export const landingMockData: LandingViewData = {
  brand: { name: "PulseKit", mark: "P" },
  nav: [
    { label: "功能", href: "#features" },
    { label: "定价", href: "#pricing" },
    { label: "常见问题", href: "#faq" },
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
    preview: {
      title: "数据总览",
      metricLabels: ["活跃用户", "本月收入", "转化率"],
    },
  },
  features: [
    {
      id: "extract",
      title: "模块可单抽",
      description: "每个模块独立成包，一条命令导出为可运行目录，买方只买一个也不会踩坑。",
      icon: Layers,
    },
    {
      id: "tokens",
      title: "设计令牌统一",
      description: "颜色、圆角、间距全部语义化，3 套主题与暗色模式随时切换。",
      icon: Palette,
    },
    {
      id: "contract",
      title: "契约式接口",
      description: "只接收 data 与回调，接任意后端与状态管理，不绑定你的技术栈。",
      icon: Plug,
    },
  ],
  tiers: [
    {
      id: "starter",
      name: "入门版",
      description: "个人与小型项目起步",
      monthlyPrice: "¥99",
      yearlyPrice: "¥950",
      priceNote: "每月 / 席",
      features: ["3 个成员席位", "基础模块全部可用", "社区支持"],
      yearlyHint: "年付省 20%",
    },
    {
      id: "team",
      name: "团队版",
      description: "成长期团队的主力选择",
      monthlyPrice: "¥299",
      yearlyPrice: "¥2,870",
      priceNote: "每月 / 席",
      features: ["20 个成员席位", "全部模块 + 自定义主题", "工单支持 4 小时内响应", "审计导出"],
      recommended: true,
      yearlyHint: "年付省 20%",
    },
    {
      id: "enterprise",
      name: "企业版",
      description: "多团队协作与私有化部署",
      monthlyPrice: "定制",
      yearlyPrice: "定制",
      priceNote: "按需报价",
      features: ["不限席位", "私有化 / 专属集群", "专属客户成功经理", "SLA 99.95%"],
      ctaLabel: "联系我们",
    },
  ],
  faq: [
    {
      id: "faq-1",
      question: "买单个模块能独立运行吗？",
      answer:
        "可以。每个模块导出时都会带上 tokens / core / ui 三个共享包与一份 playground，npm install 后直接启动，不需要原仓库。",
    },
    {
      id: "faq-2",
      question: "接入现有项目需要改多少代码？",
      answer:
        "只需要复制模块目录、在全局样式里引入一次令牌，然后传入你自己的 data 与回调。模块不读全局状态、不发请求。",
    },
    {
      id: "faq-3",
      question: "支持哪些主题和暗色模式？",
      answer:
        "内置 3 套主题（pulse / ocean / ember），每套都含浅色与暗色。主题通过 CSS 变量下发，组件内部不写死颜色。",
    },
    {
      id: "faq-4",
      question: "后续新增模块需要二次付费吗？",
      answer: "早鸟预售阶段锁定的授权包含后续全部模块更新，不需要二次付费。",
    },
  ],
  cta: {
    title: "下个项目，直接从这里开始",
    description: "先拿一个模块试，跑通了再买整套，不会有沉没成本。",
    primary: { id: "footer-trial", label: "免费试用" },
    secondary: { id: "footer-plans", label: "查看定价" },
  },
  footerGroups: [
    {
      title: "产品",
      links: [
        { label: "功能", href: "#features" },
        { label: "定价", href: "#pricing" },
        { label: "常见问题", href: "#faq" },
      ],
    },
    {
      title: "资源",
      links: [
        { label: "接入文档", href: "#docs" },
        { label: "示例代码", href: "#examples" },
        { label: "更新日志", href: "#changelog" },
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
    featuresTitle: "三件事做到位，交付自然快",
    featuresSubtitle: "不堆功能，只解决接入成本与视觉一致性两个问题。",
    pricingTitle: "按团队规模选择",
    pricingSubtitle: "价格随时可调，年付立省 20%。",
    monthlyLabel: "月付",
    yearlyLabel: "年付",
    yearlySaveLabel: "省 20%",
    recommendedTag: "推荐",
    currentTag: "当前套餐",
    selectPlan: "选择该套餐",
    faqTitle: "常见问题",
    faqSubtitle: "接入前最常被问到的四件事。",
    footerNote: "© 2026 PulseKit · 页面为演示数据",
  },
};
