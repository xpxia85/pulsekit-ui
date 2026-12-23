import { useEffect, useMemo, useState, type FormEvent } from "react";
import { cn, EmptyState, Skeleton } from "@pulsekit/core";
import { Button, Input } from "@pulsekit/ui";
import { shelfMockData } from "./mock";
import { CategoryList } from "./components/category-list";
import { ShelfCard } from "./components/shelf-card";
import { CloseIcon, SearchIcon, ShelfIcon } from "./icons";
import type { ShelfAction, ShelfBrowserProps } from "./types";

/** 加载骨架：与真实布局同尺寸，避免数据回来时跳版 */
function ShelfSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[208px_minmax(0,1fr)]">
      <div className="space-y-2">
        {[0, 1, 2, 3, 4].map((key) => (
          <Skeleton key={key} className="h-9 rounded-xl" />
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((key) => (
          <Skeleton key={key} className="h-[172px] rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

/**
 * 书架检索模块主组件（唯一对外入口）。
 *
 * 契约：
 * - 只接收 data / state / theme / onAction，不读 localStorage、不发请求、不依赖路由；
 * - 检索与分类筛选在模块内做本地兜底过滤，同时把 query.change / category.select / item.open 回传，
 *   需要服务端检索时，把已过滤结果放进 data.items 并受控传入 state.query 即可；
 * - 分类色块来自数据侧 color，其余视觉全部走设计令牌。
 */
export function ShelfBrowser({
  data = shelfMockData,
  state,
  theme,
  className,
  onAction,
}: ShelfBrowserProps) {
  const copy = data.copy;
  const loading = state?.loading ?? false;
  // 输入框始终由本地状态驱动，外部 state 变化时再同步进来，避免受控/非受控互相打架
  const [query, setQuery] = useState(state?.query ?? "");
  const [categoryId, setCategoryId] = useState(state?.categoryId ?? "all");

  useEffect(() => {
    if (state?.query !== undefined) setQuery(state.query);
  }, [state?.query]);

  useEffect(() => {
    if (state?.categoryId !== undefined) setCategoryId(state.categoryId);
  }, [state?.categoryId]);

  /** 统一的动作出口 */
  const emit = (action: ShelfAction) => {
    onAction?.(action);
  };

  /** 提交检索词：写入内部状态并上报 */
  const submitQuery = (nextQuery: string) => {
    setQuery(nextQuery);
    emit({ type: "query.change", payload: { query: nextQuery } });
  };

  /** 切换分类：写入内部状态并上报 */
  const selectCategory = (nextCategoryId: string) => {
    setCategoryId(nextCategoryId);
    emit({ type: "category.select", payload: { categoryId: nextCategoryId } });
  };

  /** 清空全部筛选条件 */
  const resetFilters = () => {
    setQuery("");
    setCategoryId("all");
    emit({ type: "filter.reset" });
  };

  /** 本地兜底过滤：分类 + 关键字（标题 / 描述 / 元信息） */
  const filteredItems = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return data.items.filter((item) => {
      if (categoryId !== "all" && item.categoryId !== categoryId) return false;
      if (!keyword) return true;
      return [item.title, item.description ?? "", item.meta ?? ""].some((field) =>
        field.toLowerCase().includes(keyword),
      );
    });
  }, [data.items, query, categoryId]);

  const categoryMap = useMemo(
    () => new Map(data.categories.map((category) => [category.id, category])),
    [data.categories],
  );

  /** 提交表单时只上报，不阻止浏览器默认行为以外的动作 */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitQuery(query);
  };

  return (
    <section
      data-theme={theme}
      className={cn("space-y-6 bg-background text-foreground", className)}
    >
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-semibold tracking-tight">{copy.title}</h2>
          <p className="text-sm text-muted-foreground">{copy.subtitle}</p>
        </div>

        <form className="flex w-full items-center gap-2 sm:w-auto" onSubmit={handleSubmit}>
          <div className="relative flex-1 sm:w-72">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="pk-shelf-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              disabled={loading}
              className="pr-9 pl-10"
            />
            {query ? (
              <button
                type="button"
                aria-label={copy.clearSearch}
                onClick={() => submitQuery("")}
                className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
              >
                <CloseIcon className="size-3.5" />
              </button>
            ) : null}
          </div>
          <Button type="submit" size="md" disabled={loading}>
            {copy.searchAction}
          </Button>
        </form>
      </header>

      {loading ? (
        <ShelfSkeleton />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[208px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-0 lg:self-start">
            <CategoryList
              categories={data.categories}
              allLabel={copy.allCategories}
              total={data.items.length}
              activeId={categoryId}
              onSelect={selectCategory}
            />
          </aside>

          <div className="min-w-0 space-y-4">
            <p className="text-xs text-muted-foreground">
              {copy.resultPrefix}{" "}
              <span className="tabular-nums text-foreground">{filteredItems.length}</span>{" "}
              {copy.resultUnit}
            </p>

            {filteredItems.length ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredItems.map((item) => (
                  <ShelfCard
                    key={item.id}
                    item={item}
                    category={categoryMap.get(item.categoryId)}
                    onOpen={() => emit({ type: "item.open", payload: { itemId: item.id } })}
                  />
                ))}
              </div>
            ) : data.items.length ? (
              <EmptyState
                title={copy.noResultTitle}
                description={copy.noResultDescription}
                icon={<SearchIcon className="size-5" />}
                className="rounded-2xl border border-dashed border-border/70"
                action={
                  <Button variant="outline" size="sm" onClick={resetFilters}>
                    {copy.resetFilters}
                  </Button>
                }
              />
            ) : (
              <EmptyState
                title={copy.emptyTitle}
                description={copy.emptyDescription}
                icon={<ShelfIcon className="size-5" />}
                className="rounded-2xl border border-dashed border-border/70"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
}
