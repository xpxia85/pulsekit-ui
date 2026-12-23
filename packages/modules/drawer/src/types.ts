/** 主题名，与 @pulsekit/tokens 的 data-theme 取值一致；允许业务方自定义扩展 */
export type DrawerThemeName = "pulse" | "ocean" | "ember" | (string & {});

/** 概要区的一行键值 */
export interface DrawerMetaField {
  label: string;
  value: string;
}

/** 时间线节点 */
export interface DrawerTimelineEntry {
  id: string;
  title: string;
  description?: string;
  /** 已格式化好的时间文案，模块不猜时区 */
  time: string;
  /** 节点色，默认灰点；success / danger 用于结果类节点 */
  tone?: "default" | "primary" | "success" | "danger";
  /** 标记为当前节点，会额外显示徽章 */
  current?: boolean;
}

/** 底部操作按钮 */
export interface DrawerFooterAction {
  id: string;
  label: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
}

/** 标题右侧状态徽章 */
export interface DrawerBadge {
  text: string;
  tone?: "default" | "success" | "danger" | "muted";
}

/** 所有可见文案从数据进来，便于整体替换语言 */
export interface DrawerCopy {
  close: string;
  metaTitle: string;
  timelineTitle: string;
  metaEmpty: string;
  timelineEmpty: string;
  currentTag: string;
}

/** 模块渲染所需的全部数据 */
export interface DrawerViewData {
  copy: DrawerCopy;
  title: string;
  subtitle?: string;
  badge?: DrawerBadge;
  meta: DrawerMetaField[];
  timeline: DrawerTimelineEntry[];
  footerActions?: DrawerFooterAction[];
}

/** 受控状态：开关与加载态 */
export interface DrawerViewState {
  open?: boolean;
  loading?: boolean;
}

/** 模块对外发出的唯一动作通道 */
export type DrawerAction =
  | { type: "drawer.close" }
  | { type: "drawer.action"; payload: { actionId: string } }
  | { type: "drawer.timeline.select"; payload: { entryId: string } };

/** 主组件入参：只有 data / state / theme / onAction */
export interface DetailTimelineDrawerProps {
  data?: DrawerViewData;
  state?: DrawerViewState;
  theme?: DrawerThemeName;
  className?: string;
  onAction?: (action: DrawerAction) => void;
}
