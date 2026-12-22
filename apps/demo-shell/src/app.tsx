import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/app-shell";
import { AuthPreviewPage } from "./pages/auth-preview";
import { OverviewPage } from "./pages/overview";

/** Demo 应用根：路由只服务预览，模块本身不依赖路由 */
export function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/auth" element={<AuthPreviewPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
