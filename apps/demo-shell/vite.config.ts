import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Demo 壳：只负责把 packages/modules 下的模块拼成可访问的预览站 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    // dashboard 分包内含 ECharts（按需引入后仍有 ~505KB），阈值放宽到 600KB
    chunkSizeWarningLimit: 600,
  },
});
