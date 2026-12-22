/** 主题名，与 @pulsekit/tokens 的 data-theme 取值一致；允许业务方自定义扩展 */
export type DashboardThemeName = "pulse" | "ocean" | "ember" | (string & {});

/** 时间范围切换项 */
export interface DashboardRange {
  id: string;
  label: string;
}

/** 单个 KPI 卡片 */
export interface DashboardKpi {
  id: string;
  label: string;
  /** 已格式化好的展示值，模块不猜业务单位 */
  value: string;
  /** 变化值：tone 决定颜色，文本由数据侧决定（+12.4% / -8.2%） */
  delta?: { text: string; tone: "positive" | "negative" | "neutral" };
  /** 补充说明，最多一行 */
  hint?: string;
}

/** 趋势图的一条序列 */
export interface DashboardSeries {
  id: string;
  name: string;
  points: number[];
  /** 虚线弱化，用于"上期"对照 */
  dashed?: boolean;
}

/** 趋势图数据 */
export interface DashboardTrend {
  categories: string[];
  series: DashboardSeries[];
  /** 数值单位，用于坐标轴与 tooltip，例如"万元" */
  unit?: string;
}

/** 来源分布一项，share 为 0~100 的占比 */
export interface DashboardSource {
  id: string;
  label: string;
  share: number;
  /** 绝对值展示文案 */
  value?: string;
}

/** 动态流一条记录 */
export interface DashboardActivity {
  id: string;
  title: string;
  description?: string;
  time: string;
  tag?: string;
}

/** 所有可见文案从数据进来，便于整体替换语言 */
export interface DashboardCopy {
  title: string;
  subtitle: string;
  refresh: string;
  updatedAtPrefix: string;
  trendTitle: string;
  trendSubtitle: string;
  sourceTitle: string;
  sourceSubtitle: string;
  activityTitle: string;
  activitySubtitle: string;
  activityEmpty: string;
  activityEmptyDescription: string;
}

/** 模块渲染所需的全部数据 */
export interface DashboardViewData {
  copy: DashboardCopy;
  ranges: DashboardRange[];
  defaultRangeId?: string;
  kpis: DashboardKpi[];
  trend: DashboardTrend;
  sources: DashboardSource[];
  activity: DashboardActivity[];
  updatedAt: string;
}

/** 受控状态：加载、当前范围、错误提示 */
export interface DashboardViewState {
  loading?: boolean;
  rangeId?: string;
  error?: string | null;
}

/** 模块对外发出的唯一动作通道 */
export type DashboardAction =
  | { type: "range.change"; payload: { rangeId: string } }
  | { type: "kpi.select"; payload: { kpiId: string } }
  | { type: "activity.select"; payload: { activityId: string } }
  | { type: "refresh" };

/** 主组件入参：只有 data / state / theme / onAction */
export interface DashboardOverviewProps {
  data?: DashboardViewData;
  state?: DashboardViewState;
  theme?: DashboardThemeName;
  className?: string;
  onAction?: (action: DashboardAction) => void;
}
