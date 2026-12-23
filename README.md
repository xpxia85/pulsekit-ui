# PulseKit UI

模块化、可单独抽走商用的 React UI 产品线。每个模块都是独立包，支持按需抽离或整套接入。

<!-- TODO: 拿到在线 Demo 地址后把 # 换成真实链接 -->
[![Live Demo](https://img.shields.io/badge/Live_Demo-在线预览-111827?style=for-the-badge)](#)
<!-- TODO: 拿到购买页地址后把 # 换成真实链接 -->
[![Pro 版](https://img.shields.io/badge/Pro_完整版-早鸟获取-2563EB?style=for-the-badge)](#)

- **技术栈**：Vite 8 + React 19 + TypeScript + Tailwind CSS 4 + shadcn 风格原子组件（无 Radix 依赖）
- **视觉底座**：`@pulsekit/tokens` 提供 `pulse` / `ocean` / `ember` 3 套主题与暗色模式（CSS 语义变量）
- **模块契约**：只认 Props、自带 `types.ts` / `mock.ts`、样式只吃 Tokens、单向 `index.ts` 导出

## 模块清单与 Free / Pro 边界

| 模块 | 包名 | 核心交付 | 仓库范围 |
| :--- | :--- | :--- | :---: |
| 认证 | `@pulsekit/auth` | 登录 / 注册 / 找回密码分屏模块 | Free |
| 数据总览 | `@pulsekit/dashboard` | KPI 看板、趋势图、来源分布、动态流 | Free |
| 落地页 | `@pulsekit/landing` | Hero、特性、月/年付定价切换、FAQ 折叠 | Pro |
| 书架检索 | `@pulsekit/shelf` | 多维分类色块、搜索筛选、书架卡片网格 | Pro |
| 详情抽屉 | `@pulsekit/drawer` | 右侧详情抽屉、状态徽章、时间线日志 | Pro |
| 订阅账单 | `@pulsekit/billing` | 套餐对比、订阅概要、账单与空状态 | Pro |
| 移动端视图 | `@pulsekit/mobile-hub` | 420px 优先 H5 首页、色块入口、吸底 TabBar | Pro |

> **Pro 交付说明**：含全量模块源码、3 套主题配置、`AI_PROMPTS.md` 二开提示词包与商业授权协议（早鸟阶段享后续更新权益，详见购买页说明）。
>
> **仓库范围**：本仓库只包含 Free 模块源码（`auth` / `dashboard`）。表中标注 Pro 的 5 个模块不在本仓库，随 Pro 包交付，因此 `pnpm extract` 在本仓库仅支持 `auth` 与 `dashboard`。

## 目录结构

pulsekit-ui/
├── packages/
│   ├── tokens/          # CSS 语义变量、主题与 Tailwind @theme 映射
│   ├── core/            # cn()、空状态、骨架屏
│   ├── ui/              # Button / Input / Card / Badge / Checkbox / Separator / Label
│   └── modules/         # Free 模块：auth / dashboard（Pro 模块随 Pro 包交付，不在本仓库）
├── apps/demo-shell/     # 在线预览壳
└── scripts/extract-module.mjs

## 快速开始

pnpm install
pnpm dev        # http://localhost:5173
pnpm typecheck
pnpm build

# 抽离单个模块（导出至 dist-modules/<name>，附带独立 playground）
pnpm extract auth
pnpm extract auth --zip

## 主题切换

<html data-theme="pulse">
<html data-theme="ocean" class="dark">

@import "@pulsekit/tokens";
<!-- 也可局部指定：<AuthSplitView theme="ember" /> -->

## 授权

- **开源部分**：MIT（见 [LICENSE](./LICENSE)）。
- **Pro 商业授权**：可用于自营产品与客户外包交付；禁止原样转售、二次打包售卖或重新开源。
