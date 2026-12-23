import type { ReactNode } from "react";

/** 主题名，与 @pulsekit/tokens 的 data-theme 取值一致；允许业务方自定义扩展 */
export type MobileHubThemeName = "pulse" | "ocean" | "ember" | (string & {});

/** 底部导航项 */
export interface MobileHubTab {
  id: string;
  label: string;
  /** 角标数字，0 或缺省不显示 */
  badge?: number;
  /** 图标由数据侧提供，模块只负责排版 */
  icon?: ReactNode;
}

/** 快捷入口 */
export interface MobileHubShortcut {
  id: string;
  label: string;
  /** 右上角角标，例如 "3" 或 "新" */
  badge?: string;
  icon?: ReactNode;
}

/** 卡片状态色 */
export type MobileHubCardTone = "default" | "primary" | "success" | "danger";

/** 内容卡片 */
export interface MobileHubCard {
  id: string;
  title: string;
  subtitle?: string;
  tag?: string;
  tone?: MobileHubCardTone;
  /** 右侧主数值，例如 "62%" */
  value?: string;
  /** 数值下方说明，例如 "完成度" */
  valueLabel?: string;
}

/** 当前用户 */
export interface MobileHubUser {
  name: string;
  role?: string;
  /** 头像字符，缺省取姓名首字 */
  avatar?: string;
}

/** 所有可见文案从数据进来，便于整体替换语言 */
export interface MobileHubCopy {
  greeting: string;
  subtitle: string;
  notice: string;
  shortcutsTitle: string;
  sectionTitle: string;
  sectionAction: string;
  emptyTitle: string;
  emptyDescription: string;
}

/** 模块渲染所需的全部数据 */
export interface MobileHubViewData {
  copy: MobileHubCopy;
  user: MobileHubUser;
  tabs: MobileHubTab[];
  shortcuts: MobileHubShortcut[];
  cards: MobileHubCard[];
  defaultTabId?: string;
}

/** 受控状态：当前 Tab 与加载态 */
export interface MobileHubViewState {
  activeTabId?: string;
  loading?: boolean;
}

/** 模块对外发出的唯一动作通道 */
export type MobileHubAction =
  | { type: "tab.change"; payload: { tabId: string } }
  | { type: "shortcut.click"; payload: { shortcutId: string } }
  | { type: "card.open"; payload: { cardId: string } }
  | { type: "notice.click" }
  | { type: "section.more" };

/** 主组件入参：只有 data / state / theme / onAction */
export interface MobileHubViewProps {
  data?: MobileHubViewData;
  state?: MobileHubViewState;
  theme?: MobileHubThemeName;
  className?: string;
  onAction?: (action: MobileHubAction) => void;
}
