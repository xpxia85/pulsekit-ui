import type { ReactNode } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@pulsekit/core";
import { Badge } from "@pulsekit/ui";
import { NAV_ITEMS } from "../site";
import { ThemeSwitcher } from "./theme-switcher";

/** Demo 外壳：固定侧栏 + 内部滚动的内容区，页面级滚动条不会跑到浏览器窗口上 */
export function AppShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const current = NAV_ITEMS.find((item) => item.href === location.pathname) ?? NAV_ITEMS[0];

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-border/60 bg-card px-4 py-5 lg:flex">
        <div className="space-y-8">
          <div className="flex items-center gap-2.5 px-1">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground">
              P
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight">PulseKit</p>
              <p className="truncate text-[11px] text-muted-foreground">模块化 UI 产品线</p>
            </div>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end
                className={({ isActive }) =>
                  cn(
                    "flex h-10 items-center rounded-xl px-3 text-sm transition-colors",
                    isActive
                      ? "bg-primary-soft font-medium text-primary-soft-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <ThemeSwitcher />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border/60 bg-card/60 px-4 backdrop-blur lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground lg:hidden">
              P
            </span>
            <h1 className="text-sm font-semibold tracking-tight">{current.label}</h1>
          </div>

          <div className="flex items-center gap-2">
            <nav className="flex items-center gap-1 lg:hidden">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end
                  className={({ isActive }) =>
                    cn(
                      "rounded-lg px-2.5 py-1.5 text-xs transition-colors",
                      isActive
                        ? "bg-primary-soft font-medium text-primary-soft-foreground"
                        : "text-muted-foreground hover:bg-muted/60",
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <Badge variant="outline" className="hidden sm:inline-flex">
              vite · react 19
            </Badge>
          </div>
        </header>

        <main className="pk-scroll min-h-0 flex-1 overflow-y-auto p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
