/** Demo 壳的导航与模块清单：只做展示，不参与模块内部逻辑 */
export interface NavItem {
  href: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "概览" },
  { href: "/auth", label: "认证模块" },
  { href: "/dashboard", label: "数据总览" },
  { href: "/shelf", label: "书架检索" },
  { href: "/drawer", label: "详情抽屉" },
  { href: "/billing", label: "订阅账单" },
  { href: "/landing", label: "落地页" },
  { href: "/mobile-hub", label: "移动端视图" },
];

export interface ModuleEntry {
  id: string;
  pkg: string;
  name: string;
  summary: string;
  status: "ready" | "planned";
  href?: string;
}

export const MODULES: ModuleEntry[] = [
  {
    id: "auth",
    pkg: "@pulsekit/auth",
    name: "认证",
    summary: "登录 / 注册 / 找回密码分屏布局，全文案数据化，可直接对接任意后端。",
    status: "ready",
    href: "/auth",
  },
  {
    id: "dashboard",
    pkg: "@pulsekit/dashboard",
    name: "数据总览",
    summary: "KPI 看板、趋势图与动态流，ECharts 按需引入，颜色跟随设计令牌。",
    status: "ready",
    href: "/dashboard",
  },
  {
    id: "shelf",
    pkg: "@pulsekit/shelf",
    name: "书架检索",
    summary: "书架式知识库与分类色块检索页，本地过滤兜底、动作回传，不依赖图表库。",
    status: "ready",
    href: "/shelf",
  },
  {
    id: "drawer",
    pkg: "@pulsekit/drawer",
    name: "详情抽屉",
    summary: "右侧详情抽屉与时间线，Esc / 遮罩 / 按钮三种关闭方式，可与任意列表组合。",
    status: "ready",
    href: "/drawer",
  },
  {
    id: "billing",
    pkg: "@pulsekit/billing",
    name: "订阅账单",
    summary: "套餐对比、月付/年付切换、当前订阅概要、账单列表与空状态。",
    status: "ready",
    href: "/billing",
  },
  {
    id: "landing",
    pkg: "@pulsekit/landing",
    name: "落地页",
    summary: "高转化 SaaS 落地页：导航、Hero、特性、数据、证言、CTA 与页脚，纯展示无依赖。",
    status: "ready",
    href: "/landing",
  },
  {
    id: "mobile-hub",
    pkg: "@pulsekit/mobile-hub",
    name: "移动端视图",
    summary: "限宽 420px 的 H5 首页：问候头部、快捷入口、工作卡片与吸底导航。",
    status: "ready",
    href: "/mobile-hub",
  },
];

/** 模块抽离的 4 条硬规则，作为买家的接入说明 */
export const MODULE_CONTRACT: Array<{ title: string; detail: string }> = [
  {
    title: "只认 Props",
    detail: "模块只接收 data / state / theme / onAction，不读 localStorage、不发请求。",
  },
  {
    title: "自带 mock 与类型",
    detail: "每个模块目录内都有 types.ts 与 mock.ts，复制进新项目即可渲染。",
  },
  {
    title: "样式只吃 Tokens",
    detail: "只用语义变量（primary / card / border），换主题整模块一起变。",
  },
  {
    title: "单向导出入口",
    detail: "外部只能从模块根 index.ts 导入，禁止跨模块深层引用。",
  },
];
