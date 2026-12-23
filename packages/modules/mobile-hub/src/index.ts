/**
 * @pulsekit/mobile-hub 对外唯一入口。
 * 外部只能从这里导入，禁止深层引用 ./components/*。
 */
export { MobileHubView } from "./mobile-hub-view";
export { mobileHubMockData } from "./mock";
export type {
  MobileHubAction,
  MobileHubCard,
  MobileHubCardTone,
  MobileHubCopy,
  MobileHubShortcut,
  MobileHubTab,
  MobileHubThemeName,
  MobileHubUser,
  MobileHubViewData,
  MobileHubViewProps,
  MobileHubViewState,
} from "./types";
