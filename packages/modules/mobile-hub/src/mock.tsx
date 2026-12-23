import type { MobileHubViewData } from "./types";
import { BellIcon, HomeIcon, ListIcon, UserIcon } from "./components/icons";

/** 默认数据：移动端演示数据，商用交付时整份替换 */
export const mobileHubMockData: MobileHubViewData = {
  defaultTabId: "home",
  user: { name: "张启明", role: "产品经理", avatar: "张" },
  tabs: [
    { id: "home", label: "首页", icon: <HomeIcon className="size-5" /> },
    { id: "tasks", label: "待办", badge: 3, icon: <ListIcon className="size-5" /> },
    { id: "notice", label: "消息", badge: 12, icon: <BellIcon className="size-5" /> },
    { id: "me", label: "我的", icon: <UserIcon className="size-5" /> },
  ],
  shortcuts: [
    { id: "approval", label: "审批", badge: "3" },
    { id: "stock", label: "库存", badge: "2" },
    { id: "report", label: "报表" },
    { id: "customer", label: "客户" },
  ],
  cards: [
    {
      id: "card-1",
      title: "华东区 Q4 交付排期",
      subtitle: "12 个任务 · 4 位负责人",
      tag: "进行中",
      tone: "primary",
      value: "62%",
      valueLabel: "完成度",
    },
    {
      id: "card-2",
      title: "门店巡检报告",
      subtitle: "上次巡检 2 天前",
      tag: "待确认",
      tone: "default",
      value: "3",
      valueLabel: "待处理",
    },
    {
      id: "card-3",
      title: "供应商结算单",
      subtitle: "12 月账期 · 待对账",
      tag: "已逾期",
      tone: "danger",
      value: "¥48,600",
      valueLabel: "金额",
    },
  ],
  copy: {
    greeting: "上午好",
    subtitle: "今天有 3 个待办需要你处理",
    notice: "查看消息",
    shortcutsTitle: "快捷入口",
    sectionTitle: "我的工作",
    sectionAction: "全部",
    emptyTitle: "暂无进行中的事项",
    emptyDescription: "有新的任务或单据时，会出现在这里。",
  },
};
