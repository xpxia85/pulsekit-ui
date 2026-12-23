#!/usr/bin/env node
/**
 * PulseKit · 模块抽离脚本
 *
 * 作用：把 packages/modules/<name> 连同它依赖的 tokens / core / ui 一起，
 * 导出成一个可直接 `npm install && npm run dev` 的独立目录（可选打包成 zip），
 * 用于单模块售卖与"拿出来就能跑"的自证。
 *
 * 用法：
 *   pnpm extract auth
 *   pnpm extract auth --out ./out/auth
 *   pnpm extract auth --zip
 *   pnpm extract auth --force   # 目标目录已存在时覆盖
 */

import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** 每个模块都需要一起带走的共享包 */
const SHARED_PACKAGES = ["tokens", "core", "ui"];

/**
 * 模块登记表：新模块要能抽离，必须在这里登记主组件名、mock 名与 action 类型名。
 * 这样 playground 才能自动生成一段真实可运行的示例代码。
 */
const REGISTRY = {
  auth: {
    entry: "AuthSplitView",
    mock: "authMockData",
    actionType: "AuthAction",
    title: "认证模块",
    wrapInCard: true,
  },
  dashboard: {
    entry: "DashboardOverview",
    mock: "dashboardMockData",
    actionType: "DashboardAction",
    title: "数据总览模块",
    wrapInCard: false,
  },
  shelf: {
    entry: "ShelfBrowser",
    mock: "shelfMockData",
    actionType: "ShelfAction",
    title: "书架检索模块",
    wrapInCard: false,
  },
  billing: {
    entry: "BillingPlans",
    mock: "billingMockData",
    actionType: "BillingAction",
    title: "订阅账单模块",
    wrapInCard: false,
  },
  landing: {
    entry: "LandingView",
    mock: "landingMockData",
    title: "SaaS 落地页模块",
    wrapInCard: true,
    // 落地页用的是语义回调而不是统一 onAction，这里直接把 playground 的接线写全
    props:
      'data={landingMockData} onSelectPlan={(tier, cycle) => handleAction({ type: "plan.select", tierId: tier.id, cycle })} onPrimaryCta={() => handleAction({ type: "cta.primary" })} onSecondaryCta={() => handleAction({ type: "cta.secondary" })}',
    propsDoc: [
      "| `data` | 落地页全部内容：品牌、导航、Hero、特性、定价档位、FAQ、CTA、页脚 |",
      "| `defaultCycle` | 初始计费周期，`monthly` 或 `yearly` |",
      "| `onSelectPlan` | 点击购买时回调，带回 `(tier, cycle)` |",
      "| `onPrimaryCta` | 主按钮点击（导航、Hero、底部 CTA 共用） |",
      "| `onSecondaryCta` | 次按钮点击 |",
    ],
  },
  "mobile-hub": {
    entry: "MobileHubView",
    mock: "mobileHubMockData",
    actionType: "MobileHubAction",
    title: "移动端首页模块",
    wrapInCard: false,
  },
  drawer: {
    entry: "DetailTimelineDrawer",
    mock: "drawerMockData",
    actionType: "DrawerAction",
    title: "详情抽屉模块",
    wrapInCard: false,
    // 抽屉默认关闭，playground 里需要初始展开才能看到效果
    extraProps: 'state={{ open: true }}',
  },
};

/** 解析命令行参数，返回模块名与输出选项 */
function parseArgs(argv) {
  const args = argv.slice(2);
  const name = args.find((item) => !item.startsWith("--"));
  const outIndex = args.indexOf("--out");
  return {
    name,
    out: outIndex >= 0 ? args[outIndex + 1] : undefined,
    zip: args.includes("--zip"),
    force: args.includes("--force"),
  };
}

/** 读取 JSON 文件 */
async function readJson(file) {
  return JSON.parse(await readFile(file, "utf8"));
}

/** 写 JSON 文件，统一 2 空格缩进并保留结尾换行 */
async function writeJson(file, data) {
  await writeFile(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

/**
 * 把复制后的 package.json 里的 workspace:* 依赖改写成具体版本号，
 * 这样买家用 npm workspaces 也能正确 link，无需 pnpm。
 */
async function normalizeManifest(pkgDir, sourceDir) {
  const manifestPath = path.join(pkgDir, "package.json");
  const manifest = await readJson(manifestPath);

  for (const field of ["dependencies", "peerDependencies", "devDependencies"]) {
    const deps = manifest[field];
    if (!deps) continue;
    for (const [key, value] of Object.entries(deps)) {
      if (!key.startsWith("@pulsekit/") || !String(value).startsWith("workspace:")) continue;
      const target = key.replace("@pulsekit/", "");
      const targetManifest = await readJson(path.join(ROOT, "packages", target, "package.json"));
      deps[key] = `^${targetManifest.version}`;
    }
  }

  await writeJson(manifestPath, manifest);
  return { manifest, sourceDir };
}

/** 抽离后各包使用的独立 TS 配置，不再依赖 Monorepo 的 tsconfig.base.json */
const STANDALONE_COMPILER_OPTIONS = {
  target: "ES2022",
  lib: ["ES2022", "DOM", "DOM.Iterable"],
  module: "ESNext",
  moduleResolution: "bundler",
  jsx: "react-jsx",
  strict: true,
  skipLibCheck: true,
  noEmit: true,
  isolatedModules: true,
};

/** 把复制过来的 tsconfig.json 改写为自包含配置，避免 extends 找不到 */
async function writeStandaloneTsconfig(pkgDir) {
  await writeJson(path.join(pkgDir, "tsconfig.json"), {
    compilerOptions: STANDALONE_COMPILER_OPTIONS,
    include: ["src"],
  });
}

/** 复制单个包目录，跳过 node_modules 与 dist */
async function copyPackage(sourceDir, targetDir) {
  await cp(sourceDir, targetDir, {
    recursive: true,
    filter: (source) => !/[\\/](node_modules|dist)([\\/]|$)/.test(source),
  });
  return targetDir;
}

/** 生成 playground 的 package.json，依赖版本与 demo-shell 保持同步 */
function buildPlaygroundManifest(moduleName, shellManifest, versions) {
  const pick = (name) => shellManifest.dependencies?.[name] ?? shellManifest.devDependencies?.[name];
  return {
    name: `pulsekit-${moduleName}-playground`,
    private: true,
    version: "0.1.0",
    type: "module",
    scripts: {
      dev: "vite",
      build: "vite build",
      preview: "vite preview",
    },
    dependencies: {
      // 版本取自实际包的 package.json，避免模块升版后 ^0.1.0 解析不到
      [`@pulsekit/${moduleName}`]: `^${versions[moduleName]}`,
      "@pulsekit/core": `^${versions.core}`,
      "@pulsekit/tokens": `^${versions.tokens}`,
      "@pulsekit/ui": `^${versions.ui}`,
      react: pick("react"),
      "react-dom": pick("react-dom"),
    },
    devDependencies: {
      "@tailwindcss/vite": pick("@tailwindcss/vite"),
      "@types/react": pick("@types/react"),
      "@types/react-dom": pick("@types/react-dom"),
      "@vitejs/plugin-react": pick("@vitejs/plugin-react"),
      tailwindcss: pick("tailwindcss"),
      typescript: "^5.9.0",
      vite: pick("vite"),
    },
  };
}

/** 生成 playground 入口文件内容，把模块真的渲染出来 */
function buildPlaygroundAppSource(moduleName, registry) {
  const extraProps = registry.extraProps ? ` ${registry.extraProps}` : "";
  // 有自定义 props 的模块（语义回调型）直接用它，其余模块走统一 onAction
  const attrs = registry.props
    ? ` ${registry.props}`
    : ` data={${registry.mock}}${extraProps} onAction={handleAction}`;

  const moduleNode = registry.wrapInCard
    ? [
        '      <Card className="overflow-hidden p-0">',
        `        <${registry.entry}${attrs} />`,
        "      </Card>",
      ]
    : ["      <div>", `        <${registry.entry}${attrs} />`, "      </div>"];

  const importLine = registry.actionType
    ? `import { ${registry.entry}, ${registry.mock}, type ${registry.actionType} } from "@pulsekit/${moduleName}";`
    : `import { ${registry.entry}, ${registry.mock} } from "@pulsekit/${moduleName}";`;

  const importLines = ['import { useState } from "react";', importLine];
  if (registry.wrapInCard) importLines.push('import { Card } from "@pulsekit/ui";');

  return [
    ...importLines,
    "",
    "export function App() {",
    "  const [events, setEvents] = useState<string[]>([]);",
    "",
    "  const handleAction = (action: " + (registry.actionType ?? "unknown") + ") => {",
    "    setEvents((previous) => [JSON.stringify(action, null, 2), ...previous].slice(0, 6));",
    "  };",
    "",
    "  return (",
    '    <div className="mx-auto w-full max-w-6xl space-y-6 p-4 lg:p-8">',
    '      <header className="space-y-2">',
    `        <h1 className="text-2xl font-semibold tracking-tight">@pulsekit/${moduleName} · 独立运行示例</h1>`,
    '        <p className="text-sm text-muted-foreground">这个页面完全来自被抽离的模块包，改 data 就能换成你自己的品牌。</p>',
    "      </header>",
    ...moduleNode,
    '      <Card className="p-5">',
    '        <p className="text-sm font-medium">事件输出</p>',
    '        {events.length ? (',
    '          <pre className="pk-scroll mt-3 max-h-64 overflow-auto rounded-xl bg-muted p-3.5 font-mono text-[11px] leading-relaxed">',
    '            {events.join("\\n\\n")}',
    "          </pre>",
    "        ) : (",
    '          <p className="mt-2 text-xs text-muted-foreground">在模块里做任意操作，事件会打印在这里。</p>',
    "        )}",
    "      </Card>",
    "    </div>",
    "  );",
    "}",
    "",
  ].join("\n");
}

/** 写出整个 playground 目录 */
async function writePlayground(outDir, moduleName, registry, shellManifest, versions) {
  const playgroundDir = path.join(outDir, "playground");
  await mkdir(path.join(playgroundDir, "src"), { recursive: true });

  await writeJson(
    path.join(playgroundDir, "package.json"),
    buildPlaygroundManifest(moduleName, shellManifest, versions),
  );

  await writeFile(
    path.join(playgroundDir, "vite.config.ts"),
    [
      'import { defineConfig } from "vite";',
      'import react from "@vitejs/plugin-react";',
      'import tailwindcss from "@tailwindcss/vite";',
      "",
      "export default defineConfig({",
      "  plugins: [react(), tailwindcss()],",
      "  server: { port: 5174 },",
      "});",
      "",
    ].join("\n"),
    "utf8",
  );

  await writeFile(
    path.join(playgroundDir, "tsconfig.json"),
    `${JSON.stringify(
      {
        compilerOptions: {
          target: "ES2022",
          lib: ["ES2022", "DOM", "DOM.Iterable"],
          module: "ESNext",
          moduleResolution: "bundler",
          jsx: "react-jsx",
          strict: true,
          skipLibCheck: true,
          noEmit: true,
          types: ["vite/client"],
        },
        include: ["src"],
      },
      null,
      2,
    )}\n`,
    "utf8",
  );

  await writeFile(
    path.join(playgroundDir, "index.html"),
    [
      "<!doctype html>",
      '<html lang="zh-CN" data-theme="pulse">',
      "  <head>",
      '    <meta charset="UTF-8" />',
      '    <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
      `    <title>@pulsekit/${moduleName} · playground</title>`,
      "  </head>",
      "  <body>",
      '    <div id="root"></div>',
      '    <script type="module" src="/src/main.tsx"></script>',
      "  </body>",
      "</html>",
      "",
    ].join("\n"),
    "utf8",
  );

  await writeFile(
    path.join(playgroundDir, "src", "styles.css"),
    ['@import "@pulsekit/tokens";', "", "/* 扫描 workspace 内模块源码，保证模块里的 Tailwind 类被生成 */", '@source "../../packages";', ""].join("\n"),
    "utf8",
  );

  await writeFile(
    path.join(playgroundDir, "src", "main.tsx"),
    [
      'import { StrictMode } from "react";',
      'import { createRoot } from "react-dom/client";',
      'import { App } from "./app";',
      'import "./styles.css";',
      "",
      'createRoot(document.getElementById("root")!).render(',
      "  <StrictMode>",
      "    <App />",
      "  </StrictMode>,",
      ");",
      "",
    ].join("\n"),
    "utf8",
  );

  await writeFile(
    path.join(playgroundDir, "src", "app.tsx"),
    buildPlaygroundAppSource(moduleName, registry),
    "utf8",
  );
}

/** 生成抽离包的说明文档 */
async function writeReadme(outDir, moduleName, registry, version) {
  // 语义回调型模块（有 registry.props）与统一 onAction 型模块的接入示例不同
  const usageSnippet = registry.props
    ? [
        `import { ${registry.entry}, ${registry.mock} } from "@pulsekit/${moduleName}";`,
        "",
        `<${registry.entry}`,
        `  data={${registry.mock}}`,
        "  onSelectPlan={(tier, cycle) => console.log(tier.id, cycle)}",
        '  onPrimaryCta={() => console.log("primary cta")}',
        '  onSecondaryCta={() => console.log("secondary cta")}',
        "/>",
      ]
    : [
        `import { ${registry.entry}, ${registry.mock}, type ${registry.actionType} } from "@pulsekit/${moduleName}";`,
        "",
        `<${registry.entry}`,
        `  data={${registry.mock}}`,
        "  onAction={(action) => {",
        "    // 在这里接你的状态管理或接口",
        "    console.log(action);",
        "  }}",
        "/>",
      ];

  const propsRows = registry.propsDoc ?? [
    "| `data` | 结构与全部文案，缺省使用内置 mock，可直接替换成品牌数据 |",
    "| `state` | 受控状态：`mode` / `loading` / `errors` / `notice` |",
    "| `theme` | `pulse` / `ocean` / `ember`，抽走后单独指定主题 |",
    "| `onAction` | 统一交互出口，模块不读 localStorage、不发请求 |",
  ];

  const content = [
    `# @pulsekit/${moduleName} · ${registry.title}（独立包）`,
    "",
    `版本：\`${version}\`　主组件：\`${registry.entry}\``,
    "",
    "本目录由 `pulsekit-ui/scripts/extract-module.mjs` 导出，已包含运行该模块所需的全部视觉与基础依赖，**不依赖原 Monorepo**。",
    "",
    "## 目录",
    "",
    "```text",
    ".",
    "├── packages/",
    "│   ├── tokens/       # 设计令牌：3 套主题 + 暗色",
    "│   ├── core/         # cn()、空状态、骨架屏",
    "│   ├── ui/           # 按钮 / 输入框 / 卡片等原子组件",
    `│   └── ${moduleName}/        # 本模块源码（types.ts + mock.ts + 主组件）`,
    "└── playground/       # 可直接启动的运行示例",
    "```",
    "",
    "## 启动",
    "",
    "```bash",
    "npm install",
    "npm run dev --workspace playground",
    "```",
    "",
    "## 接入到已有项目",
    "",
    "1. 把 `packages/tokens`、`packages/core`、`packages/ui`、`packages/" + moduleName + "` 复制进你的仓库（或发布到私有 registry）；",
    "2. 在全局样式里加一行 `@import \"@pulsekit/tokens\";`（使用 Tailwind CSS 4）；",
    "3. 按下面的方式渲染，数据与交互全部由你控制。",
    "",
    "```tsx",
    ...usageSnippet,
    "```",
    "",
    "## Props 契约",
    "",
    "| Prop | 说明 |",
    "| :--- | :--- |",
    ...propsRows,
    "",
    "## 授权",
    "",
    "商业授权范围内可用于自营产品与客户交付，禁止原样转售或重新开源。详见原仓库 LICENSE 与授权说明。",
    "",
  ].join("\n");

  await writeFile(path.join(outDir, "README.md"), content, "utf8");
}

/** 按平台打包 zip */
function zipDirectory(outDir) {
  const zipPath = `${outDir}.zip`;
  if (process.platform === "win32") {
    execFileSync(
      "powershell",
      [
        "-NoProfile",
        "-Command",
        `Compress-Archive -Path '${path.join(outDir, "*")}' -DestinationPath '${zipPath}' -Force`,
      ],
      { stdio: "inherit" },
    );
  } else {
    execFileSync("zip", ["-qr", `${path.basename(outDir)}.zip`, "."], {
      cwd: outDir,
      stdio: "inherit",
    });
  }
  return zipPath;
}

/** 主流程 */
async function main() {
  const { name, out, zip, force } = parseArgs(process.argv);

  if (!name) {
    console.error("用法：pnpm extract <module> [--out <dir>] [--zip] [--force]");
    console.error(`已登记模块：${Object.keys(REGISTRY).join(", ")}`);
    process.exit(1);
  }

  const registry = REGISTRY[name];
  if (!registry) {
    console.error(`模块 "${name}" 尚未在 scripts/extract-module.mjs 的 REGISTRY 中登记。`);
    process.exit(1);
  }

  const moduleDir = path.join(ROOT, "packages", "modules", name);
  if (!existsSync(moduleDir)) {
    console.error(`找不到模块目录：${moduleDir}`);
    process.exit(1);
  }

  const outDir = path.resolve(out ?? path.join(ROOT, "dist-modules", name));
  if (existsSync(outDir)) {
    if (!force) {
      console.error(`输出目录已存在：${outDir}\n如需覆盖请追加 --force，或换一个 --out 目录。`);
      process.exit(1);
    }
    await rm(outDir, { recursive: true, force: true });
  }

  const moduleManifest = await readJson(path.join(moduleDir, "package.json"));
  const shellManifest = await readJson(path.join(ROOT, "apps", "demo-shell", "package.json"));

  await mkdir(path.join(outDir, "packages"), { recursive: true });

  // 1. 共享包
  for (const shared of SHARED_PACKAGES) {
    const sourceDir = path.join(ROOT, "packages", shared);
    const targetDir = path.join(outDir, "packages", shared);
    await copyPackage(sourceDir, targetDir);
    await normalizeManifest(targetDir, sourceDir);
    await writeStandaloneTsconfig(targetDir);
  }

  // 2. 模块本体
  const moduleTargetDir = path.join(outDir, "packages", name);
  await copyPackage(moduleDir, moduleTargetDir);
  await normalizeManifest(moduleTargetDir, moduleDir);
  await writeStandaloneTsconfig(moduleTargetDir);

  // 3. 根工作区（用 npm workspaces，买家零额外工具）
  await writeJson(path.join(outDir, "package.json"), {
    name: `pulsekit-${name}-standalone`,
    private: true,
    version: "0.1.0",
    type: "module",
    workspaces: ["packages/*", "playground"],
    scripts: {
      dev: "npm run dev --workspace playground",
      build: "npm run build --workspace playground",
    },
  });

  // 4. 运行示例与说明
  const versions = { [name]: moduleManifest.version };
  for (const shared of SHARED_PACKAGES) {
    versions[shared] = (await readJson(path.join(ROOT, "packages", shared, "package.json"))).version;
  }
  await writePlayground(outDir, name, registry, shellManifest, versions);
  await writeReadme(outDir, name, registry, moduleManifest.version);

  console.log(`\n✅ 已导出 @pulsekit/${name} → ${outDir}`);
  console.log("下一步：");
  console.log(`  cd "${outDir}"`);
  console.log("  npm install");
  console.log("  npm run dev");

  if (zip) {
    const zipPath = zipDirectory(outDir);
    console.log(`\n📦 已打包：${zipPath}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
