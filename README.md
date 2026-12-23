# PulseKit UI

模块化、可单独抽走商用的 React UI 产品线。每个模块都是独立包，买家可以只买一个模块、只复制一个文件夹。

- **技术栈**：Vite 8 + React 19 + TypeScript + Tailwind CSS 4 + shadcn 风格原子组件（无 Radix 依赖）
- **视觉底座**：`@pulsekit/tokens` 定义 3 套主题（pulse / ocean / ember）+ 暗色模式，全部走 CSS 语义变量
- **商用方式**：单模块抽离售卖 / Pro 全家桶交付，两者共用同一套源码

## 🗺️ PulseKit Pro 路线图（早鸟预售中）

Free 版用于验证主题切换、暗色模式与认证 / 总览底座；**Pro 版按模块化推进**，全部采用「零耦合 Props + 自带 Mock + 主题令牌」设计，支持整套引入或单独抽走：

| 阶段 | 模块 | 核心交付 | 状态 |
| :--- | :--- | :--- | :---: |
| **Free** | `auth` + `dashboard` 基础版 | 登录/注册/找回密码、KPI 总览、基础主题切换 | ✅ 已上线 |
| **P0** | `@pulsekit/landing` | 高转化落地页、月/年付定价切换、FAQ 折叠面板 | ✅ 已交付 |
| **P0** | `@pulsekit/shelf` | 多维分类色块、搜索筛选、书架卡片网格 | ✅ 已交付 |
| **P1** | `@pulsekit/drawer` | 右侧详情抽屉、状态徽章、时间线日志 | ✅ 已交付 |
| **P1** | `@pulsekit/billing` | 套餐对比、账单列表、支付状态徽章与空状态 | ✅ 已交付 |
| **P2** | `@pulsekit/mobile-hub` | 420px 优先移动端视图、色块入口、吸底 TabBar | ✅ 已交付 |

> **早鸟锁定**：预售阶段锁定全部模块 + `themes` 3 套配色 + `AI_PROMPTS.md` + 商业授权协议（后续模块上线自动更新，无需二次付费）。

## 目录结构

```text
pulsekit-ui/
├── packages/
│   ├── tokens/              # 设计令牌（CSS 变量 + 主题 + Tailwind @theme 映射）
│   ├── core/                # cn()、空状态、骨架屏，无业务耦合
│   ├── ui/                  # Button / Input / Card / Badge / Checkbox / Separator / Label
│   └── modules/
│       ├── auth/            # ✅ 已交付：登录 / 注册 / 找回密码分屏模块
│       ├── dashboard/       # ✅ 已交付：KPI 看板 + 趋势图 + 来源分布 + 动态流
│       ├── shelf/           # ✅ 已交付：书架式知识库检索 + 分类色块
│       ├── drawer/          # ✅ 已交付：右侧详情抽屉 + 时间线
│       ├── billing/         # ✅ 已交付：套餐对比 + 订阅概要 + 账单列表
│       ├── landing/         # ✅ 已交付：落地页（Hero + 特性 + 定价切换 + FAQ 折叠）
│       └── mobile-hub/      # ✅ 已交付：移动端 H5 首页（卡片视图 + 吸底导航）
├── apps/
│   └── demo-shell/          # 模块拼装预览站（在线 Demo 用）
└── scripts/
    └── extract-module.mjs   # 一键把某个模块导出为独立可运行目录 / zip
```

## 快速开始

```bash
pnpm install
pnpm dev        # 打开 Demo 壳（http://localhost:5173）
pnpm typecheck  # 全仓类型检查
pnpm build      # Demo 壳生产构建
```

> 包管理器固定为 pnpm 12（见根 `package.json` 的 `packageManager` 字段）。

## 模块契约（4 条硬规则）

任何新模块都必须满足，否则无法"拿出来就能跑"：

1. **只认 Props**：主组件只接收 `data` / `state` / `theme` / `onAction`，模块内部不读 `localStorage`、不发请求、不引路由。营销页类模块（`landing`）允许改用语义回调（`onSelectPlan` / `onPrimaryCta` / `onSecondaryCta`），同样不碰全局状态。
2. **自带 mock 与类型**：每个模块目录内必须有 `types.ts` 与 `mock.ts`，复制进新项目即可渲染。
3. **样式只吃 Tokens**：只使用语义变量（`--primary` / `--card` / `--border`），禁止写死竞品色值，换主题整模块一起变。
4. **单向导出入口**：外部只能从模块根 `index.ts` 导入，禁止跨模块深层引用。

## 主题与暗色

```html
<html data-theme="pulse">      <!-- pulse | ocean | ember -->
<html data-theme="ocean" class="dark">
```

应用侧只需要一行样式引入：

```css
@import "@pulsekit/tokens";
```

模块内部不需要感知主题切换；单独抽走后也可以用 `<AuthSplitView theme="ember" />` 局部指定。

## 抽离单个模块

```bash
pnpm extract auth            # 导出到 dist-modules/auth
pnpm extract auth --zip      # 同时压缩成 zip
```

导出结果是一个独立工作区（npm workspaces），包含 `tokens` / `core` / `ui` / 目标模块 + 可直接启动的 `playground`：

```bash
cd dist-modules/auth
npm install
npm run dev
```

## 模块进度

| 模块 | 包名 | 状态 |
| :--- | :--- | :--- |
| 认证 | `@pulsekit/auth` | ✅ 已交付（可抽离） |
| 数据总览 | `@pulsekit/dashboard` | ✅ 已交付（可抽离） |
| 书架检索 | `@pulsekit/shelf` | ✅ 已交付（可抽离） |
| 详情抽屉 | `@pulsekit/drawer` | ✅ 已交付（可抽离） |
| 订阅账单 | `@pulsekit/billing` | ✅ 已交付（可抽离） |
| 落地页 | `@pulsekit/landing` | ✅ 已交付（可抽离） |
| 移动端视图 | `@pulsekit/mobile-hub` | ✅ 已交付（可抽离） |

## 授权

- **本仓库源码**：MIT（见 [LICENSE](./LICENSE)）。
- **Pro 完整版**：附商业授权，可用于自营产品与客户外包交付，禁止原样转售或重新开源。
