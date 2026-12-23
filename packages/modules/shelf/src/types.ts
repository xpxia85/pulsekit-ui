/** 主题名，与 @pulsekit/tokens 的 data-theme 取值一致；允许业务方自定义扩展 */
export type ShelfThemeName = "pulse" | "ocean" | "ember" | (string & {});

/** 分类（书架层）：color 由数据侧提供，模块只负责把它转成色调，不硬编码品牌色 */
export interface ShelfCategory {
  id: string;
  label: string;
  /** 该分类下的条目数，由数据侧统计好后传入 */
  count: number;
  /** 分类主色，例如 "#0d9488"；缺省回落到 --primary */
  color?: string;
}

/** 书架上的一个条目（文档、合集、课程皆可） */
export interface ShelfItem {
  id: string;
  title: string;
  description?: string;
  categoryId: string;
  /** 元信息，例如 "32 篇 · 3 天前更新" */
  meta?: string;
  /** 右上角徽章文案，例如 "热门" */
  badge?: string;
  /** 封面字符，缺省取标题首字 */
  initials?: string;
}

/** 所有可见文案从数据进来，便于整体替换语言 */
export interface ShelfCopy {
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  searchAction: string;
  clearSearch: string;
  allCategories: string;
  resultPrefix: string;
  resultUnit: string;
  emptyTitle: string;
  emptyDescription: string;
  noResultTitle: string;
  noResultDescription: string;
  resetFilters: string;
}

/** 模块渲染所需的全部数据 */
export interface ShelfViewData {
  copy: ShelfCopy;
  categories: ShelfCategory[];
  items: ShelfItem[];
}

/** 受控状态：检索词、当前分类、加载态 */
export interface ShelfViewState {
  query?: string;
  categoryId?: string;
  loading?: boolean;
}

/** 模块对外发出的唯一动作通道 */
export type ShelfAction =
  | { type: "query.change"; payload: { query: string } }
  | { type: "category.select"; payload: { categoryId: string } }
  | { type: "item.open"; payload: { itemId: string } }
  | { type: "filter.reset" };

/** 主组件入参：只有 data / state / theme / onAction */
export interface ShelfBrowserProps {
  data?: ShelfViewData;
  state?: ShelfViewState;
  theme?: ShelfThemeName;
  className?: string;
  onAction?: (action: ShelfAction) => void;
}
