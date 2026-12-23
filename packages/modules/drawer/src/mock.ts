import type { DrawerViewData } from "./types";

/** 默认数据：不传 data 也能直接渲染，买家可整份替换成自己的详情结构 */
export const drawerMockData: DrawerViewData = {
  title: "数据库迁移手册",
  subtitle: "工程实践 · 知识库条目",
  badge: { text: "已发布", tone: "success" },
  meta: [
    { label: "负责人", value: "张启明" },
    { label: "分类", value: "工程实践" },
    { label: "条目数", value: "31 篇" },
    { label: "最近更新", value: "3 天前" },
    { label: "可见范围", value: "全体成员" },
    { label: "版本", value: "v2.4" },
  ],
  timeline: [
    {
      id: "tl-1",
      title: "创建条目",
      description: "由 张启明 在 工程实践 分类下创建",
      time: "2026-11-02 10:24",
      tone: "default",
    },
    {
      id: "tl-2",
      title: "补充迁移脚本章节",
      description: "新增存储过程改造与触发器兼容说明",
      time: "2026-11-18 16:05",
      tone: "default",
    },
    {
      id: "tl-3",
      title: "评审通过",
      description: "2 位评审人通过，未发现阻断问题",
      time: "2026-12-09 09:41",
      tone: "success",
    },
    {
      id: "tl-4",
      title: "发布上线",
      description: "当前版本 v2.4，已对全体成员可见",
      time: "2026-12-19 14:30",
      tone: "primary",
      current: true,
    },
  ],
  footerActions: [
    { id: "archive", label: "归档", variant: "outline" },
    { id: "edit", label: "编辑条目", variant: "primary" },
  ],
  copy: {
    close: "关闭详情",
    metaTitle: "概要",
    timelineTitle: "操作记录",
    metaEmpty: "暂无概要信息",
    timelineEmpty: "暂无操作记录",
    currentTag: "当前",
  },
};
