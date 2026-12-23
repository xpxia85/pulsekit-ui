import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Skeleton } from "@pulsekit/core";
import { AppShell } from "./components/app-shell";

// 路由级懒加载：ECharts 这类重依赖会被单独拆到 dashboard 分包，首屏不背它
const OverviewPage = lazy(() =>
  import("./pages/overview").then((module) => ({ default: module.OverviewPage })),
);
const AuthPreviewPage = lazy(() =>
  import("./pages/auth-preview").then((module) => ({ default: module.AuthPreviewPage })),
);
const DashboardPreviewPage = lazy(() =>
  import("./pages/dashboard-preview").then((module) => ({
    default: module.DashboardPreviewPage,
  })),
);
const ShelfPreviewPage = lazy(() =>
  import("./pages/shelf-preview").then((module) => ({
    default: module.ShelfPreviewPage,
  })),
);
const DrawerPreviewPage = lazy(() =>
  import("./pages/drawer-preview").then((module) => ({
    default: module.DrawerPreviewPage,
  })),
);
const BillingPreviewPage = lazy(() =>
  import("./pages/billing-preview").then((module) => ({
    default: module.BillingPreviewPage,
  })),
);
const LandingPreviewPage = lazy(() =>
  import("./pages/landing-preview").then((module) => ({
    default: module.LandingPreviewPage,
  })),
);
const MobileHubPreviewPage = lazy(() =>
  import("./pages/mobile-hub-preview").then((module) => ({
    default: module.MobileHubPreviewPage,
  })),
);

/** 分包加载中的占位，保持与页面同宽避免跳版 */
function PageFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-4">
      <Skeleton className="h-8 w-56" />
      <Skeleton className="h-4 w-80" />
      <Skeleton className="h-[320px] rounded-2xl" />
    </div>
  );
}

/** Demo 应用根：路由只服务预览，模块本身不依赖路由 */
export function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/auth" element={<AuthPreviewPage />} />
            <Route path="/dashboard" element={<DashboardPreviewPage />} />
            <Route path="/shelf" element={<ShelfPreviewPage />} />
            <Route path="/drawer" element={<DrawerPreviewPage />} />
            <Route path="/billing" element={<BillingPreviewPage />} />
            <Route path="/landing" element={<LandingPreviewPage />} />
            <Route path="/mobile-hub" element={<MobileHubPreviewPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AppShell>
    </BrowserRouter>
  );
}
