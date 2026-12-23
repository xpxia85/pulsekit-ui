/**
 * @pulsekit/shelf 对外唯一入口。
 * 外部只能从这里导入，禁止深层引用 ./components/*。
 */
export { ShelfBrowser } from "./shelf-browser";
export { shelfMockData } from "./mock";
export type {
  ShelfAction,
  ShelfBrowserProps,
  ShelfCategory,
  ShelfCopy,
  ShelfItem,
  ShelfThemeName,
  ShelfViewData,
  ShelfViewState,
} from "./types";
