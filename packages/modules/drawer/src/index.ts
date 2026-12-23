/**
 * @pulsekit/drawer 对外唯一入口。
 * 外部只能从这里导入，禁止深层引用 ./components/*。
 */
export { DetailTimelineDrawer } from "./detail-timeline-drawer";
export { drawerMockData } from "./mock";
export type {
  DetailTimelineDrawerProps,
  DrawerAction,
  DrawerBadge,
  DrawerCopy,
  DrawerFooterAction,
  DrawerMetaField,
  DrawerThemeName,
  DrawerTimelineEntry,
  DrawerViewData,
  DrawerViewState,
} from "./types";
