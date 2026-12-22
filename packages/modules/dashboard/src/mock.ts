import type { DashboardViewData } from "./types";

/**
 * 默认数据：不传 data 也能直接渲染，方便买家先看效果再换真实数据。
 */
export const dashboardMockData: DashboardViewData = {
  updatedAt: "2026-12-22 21:40",
  defaultRangeId: "90d",
  ranges: [
    { id: "7d", label: "近 7 天" },
    { id: "30d", label: "近 30 天" },
    { id: "90d", label: "近 90 天" },
  ],
  kpis: [
    {
      id: "mrr",
      label: "月度经常性收入",
      value: "¥486,200",
      delta: { text: "+12.4%", tone: "positive" },
      hint: "较上一周期",
    },
    {
      id: "workspaces",
      label: "活跃工作区",
      value: "2,480",
      delta: { text: "+6.8%", tone: "positive" },
      hint: "含试用与付费",
    },
    {
      id: "conversion",
      label: "付费转化率",
      value: "4.7%",
      delta: { text: "-0.3pp", tone: "negative" },
      hint: "试用转付费",
    },
    {
      id: "latency",
      label: "平均响应时长",
      value: "218ms",
      delta: { text: "-8.2%", tone: "positive" },
      hint: "P95 已排除",
    },
  ],
  trend: {
    unit: "笔",
    categories: ["第 1 周", "第 2 周", "第 3 周", "第 4 周", "第 5 周", "第 6 周", "第 7 周", "第 8 周"],
    series: [
      {
        id: "current",
        name: "本期",
        points: [1280, 1420, 1365, 1580, 1740, 1685, 1920, 2140],
      },
      {
        id: "previous",
        name: "上期",
        points: [1120, 1180, 1240, 1215, 1320, 1405, 1380, 1460],
        dashed: true,
      },
    ],
  },
  sources: [
    { id: "search", label: "自然搜索", share: 42, value: "1,042" },
    { id: "community", label: "社区推荐", share: 28, value: "694" },
    { id: "direct", label: "官网直达", share: 18, value: "446" },
    { id: "ads", label: "广告投放", share: 12, value: "298" },
  ],
  activity: [
    {
      id: "act-1",
      title: "新工作区完成初始化",
      description: "轻舟设计 · 团队版（12 人）",
      time: "12 分钟前",
      tag: "订阅",
    },
    {
      id: "act-2",
      title: "订阅升级至团队版",
      description: "MRR 增加 ¥1,299",
      time: "48 分钟前",
      tag: "收入",
    },
    {
      id: "act-3",
      title: "试用到期提醒已发送",
      description: "共 36 个工作区将在 3 天内到期",
      time: "2 小时前",
      tag: "运营",
    },
    {
      id: "act-4",
      title: "接口响应超过阈值",
      description: "导出接口 P95 达到 1.8s，已自动降级",
      time: "5 小时前",
      tag: "告警",
    },
  ],
  copy: {
    title: "数据总览",
    subtitle: "核心指标、趋势与实时动态",
    refresh: "刷新",
    updatedAtPrefix: "数据更新于",
    trendTitle: "成交趋势",
    trendSubtitle: "本期与上期对比",
    sourceTitle: "来源分布",
    sourceSubtitle: "按新增工作区归因",
    activityTitle: "实时动态",
    activitySubtitle: "最近 24 小时",
    activityEmpty: "暂时没有新动态",
    activityEmptyDescription: "有新的订阅、告警或运营动作时会出现在这里。",
  },
};
