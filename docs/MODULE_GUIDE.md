# 通用模块开发规范

适用于 `packages/modules/` 下所有模块（含 Free 与 Pro）。新增模块、改模块、给 AI 下指令时都以本文为准。

## 1. 四条硬规则

| 规则 | 要求 |
| :--- | :--- |
| 只认 Props | 模块不读 `localStorage`、不发 `fetch`、不引路由、不引全局状态，数据全部由 `data` 传入 |
| 自带 mock 与类型 | 模块目录内必须有 `types.ts` 与 `mock.ts`，复制进新项目即可直接渲染 |
| 样式只吃 Tokens | 只用语义变量与 Tailwind 语义类，禁止写死色值，换主题整模块一起变 |
| 单向导出 | 外部只能从模块根 `index.ts` 导入，禁止跨模块深层引用 |

## 2. 目录与文件

```text
packages/modules/<name>/
├── package.json        # name: @pulsekit/<name>，依赖 tokens / core / ui
├── tsconfig.json       # extends ../../../tsconfig.base.json
└── src/
    ├── index.ts        # 唯一出口：导出主组件、mock、全部类型
    ├── types.ts        # 数据模型 + Props + 动作联合类型
    ├── mock.ts         # 默认数据（含全部中文文案）
    ├── <main>.tsx      # 主组件，文件名用 PascalCase，如 LandingView.tsx
    └── components/     # 私有子组件，外部不可导入
```

约定：

- 主组件文件名 PascalCase，内部子组件用 kebab-case（`plan-card.tsx`）
- `types.ts` 里 Props 统一以模块名结尾，如 `ShelfBrowserProps`、`LandingProps`
- 图标优先用 `lucide-react`；需要线性自绘图标时放 `components/icons.tsx`，不要散落在各处

## 3. Props 契约

标准形态（绝大多数模块）：

```ts
export interface XxxProps {
  data?: XxxViewData;          // 缺省用内置 mock
  state?: XxxViewState;        // 受控状态：loading / error / 当前选中项
  theme?: XxxThemeName;        // 局部指定主题，缺省跟随全局
  className?: string;
  onAction?: (action: XxxAction) => void;  // 统一动作出口
}
```

例外：营销页类模块（如落地页）允许使用语义回调，但同样不碰全局状态：

```ts
export interface LandingProps {
  data: LandingViewData;
  defaultCycle?: BillingCycle;
  onSelectPlan?: (tier: PricingTier, cycle: BillingCycle) => void;
  onPrimaryCta?: () => void;
  onSecondaryCta?: () => void;
}
```

动作设计规则：

- 动作必须是可判别的联合类型：`{ type: "xxx.yyy"; payload: {...} }`
- 一个模块的动作控制在 5 个以内，命名用 `名词.动词`（`item.open`、`cycle.change`）
- 模块内部完成纯展示逻辑（如本地过滤、展开收起），业务决策一律交回调用方

受控状态同步写法（避免受控/非受控互相打架）：

```tsx
const [query, setQuery] = useState(state?.query ?? "");
useEffect(() => {
  if (state?.query !== undefined) setQuery(state.query);
}, [state?.query]);
```

## 4. 数据与文案

- 所有面向用户的文案（含按钮、空状态、错误提示）都从 `data.copy` 传入，组件内不写中文
- 金额、日期、状态文案由数据侧格式化好传入，模块不猜币种、时区和语言
- 列表类数据必须有空态：`EmptyState` 至少给出标题 + 说明，禁止留白
- 异步展示必须有加载态：骨架屏尺寸要与真实布局一致，避免数据回来时跳版
- 分类色、封面色等随数据变化的颜色由 `data` 提供（如 `color?: string`），模块只负责用 `color-mix` 与令牌混合

## 5. 视觉规范

- 颜色：`bg-background` / `bg-card` / `text-foreground` / `text-muted-foreground` / `border-border/60` / `bg-primary-soft`
- 圆角：卡片 `rounded-2xl`，按钮与输入框 `rounded-xl`，徽章 `rounded-full`
- 间距：区块 `py-16 lg:py-24`，栅格 `gap-6`，容器 `px-5 lg:px-8`
- 数字：一律加 `tabular-nums`，KPI 用 `text-3xl font-bold`
- 交互：可点元素必须有 `transition-colors` 悬停反馈与 `focus-visible:ring-2` 焦点环
- 主色占比控制在 10% 以内，不使用浓重阴影（最多 `shadow-sm`）
- 禁止外链图片、禁止手绘大 SVG 插图；需要示意界面时用纯 CSS 骨架绘制

## 6. 接入 Demo 壳

仅在需要对外预览时登记（Pro 模块不登记到公共仓库）：

1. `apps/demo-shell/package.json` 增加 `"@pulsekit/<name>": "workspace:*"`
2. `apps/demo-shell/src/site.ts` 的 `MODULES` 增加条目
3. `apps/demo-shell/src/app.tsx` 用 `lazy` 引入预览页并注册路由

预览页要求：顶部展示包名徽章与一句契约说明、渲染模块、底部一张动作流卡片（记录动作类型、payload、时间）。

## 7. 抽离与验收

```bash
pnpm typecheck                      # 全仓类型检查必须零报错
pnpm build                          # Demo 构建必须通过
pnpm extract <name> --zip           # 抽离为独立可运行目录 + zip
cd dist-modules/<name>
npm install && npm run build        # 独立构建必须通过
```

抽离前必须在 `scripts/extract-module.mjs` 的 `REGISTRY` 登记 `entry` / `mock`，否则脚本会报"尚未登记"。

浏览器实测清单：

- 浅色 / 暗色 × `pulse` / `ocean` / `ember` 至少各验一组
- 正常态、加载态、空态、错误态
- 每个动作都能在动作流里看到正确 payload

## 8. 禁止事项

- 禁止模块之间互相 `import`（组合放在页面层：A 的 action → 页面状态 → B 的 data）
- 禁止在模块内直接读 `window`、`document.querySelector` 取业务数据（读 CSS 变量做图表配色除外）
- 禁止为了"以后可能用到"增加配置项、开关、兼容分支
- 禁止把 ECharts 等重依赖做到首屏分包，接入时用路由级 `lazy` + `Suspense`
- 禁止改公共包（`tokens` / `core` / `ui`）来迁就单个模块的特殊样式

## 9. 已知坑

- 新增 workspace 依赖、或把 `mock.ts` 改名为 `mock.tsx` 后，**必须重启 dev server**；HMR 不会重建依赖优化与模块解析表，表现为页面白屏或 `Failed to fetch dynamically imported module`
- 抽离脚本的 playground 依赖版本读取各包真实 `package.json`，模块升版（如 `0.1.0 → 0.2.0`）后不要手写 `^0.1.0`，否则独立安装会 404
- 模块内 `data-theme` 要用在模块根节点上，否则局部主题不生效
