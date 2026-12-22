/**
 * @pulsekit/dashboard 对外唯一入口。
 * 外部只能从这里导入，禁止深层引用 ./components/*。
 */
export { DashboardOverview } from "./dashboard-overview";
export { dashboardMockData } from "./mock";
export type {
  DashboardAction,
  DashboardActivity,
  DashboardCopy,
  DashboardKpi,
  DashboardOverviewProps,
  DashboardRange,
  DashboardSeries,
  DashboardSource,
  DashboardThemeName,
  DashboardTrend,
  DashboardViewData,
  DashboardViewState,
} from "./types";
