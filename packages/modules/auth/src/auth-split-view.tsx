import { useState } from "react";
import { cn } from "@pulsekit/core";
import { BrandPanel } from "./components/brand-panel";
import { ForgotPasswordForm } from "./components/forgot-password-form";
import { ArrowLeftIcon } from "./components/icons";
import { LoginForm } from "./components/login-form";
import { ModeTabs } from "./components/mode-tabs";
import { NoticeBar } from "./components/notice-bar";
import { RegisterForm } from "./components/register-form";
import { authMockData } from "./mock";
import type { AuthAction, AuthMode, AuthNotice, AuthSplitViewProps } from "./types";

/**
 * 认证模块主组件（唯一对外入口）。
 *
 * 契约：
 * - 只接收 data / state / theme / onAction，不读 localStorage、不发请求、不依赖路由；
 * - 所有交互通过 onAction 回传，业务侧决定如何处理；
 * - 视觉只吃 @pulsekit/tokens 的语义变量，换主题整块一起变。
 */
export function AuthSplitView({
  data = authMockData,
  state,
  theme,
  className,
  onAction,
}: AuthSplitViewProps) {
  const [internalMode, setInternalMode] = useState<AuthMode>(data.defaultMode ?? "login");
  const mode = state?.mode ?? internalMode;
  const loading = state?.loading ?? false;
  const errors = state?.errors;
  const copy = data.copy;

  /** 统一的动作出口，便于业务侧埋点、日志或接入状态机 */
  const emit = (action: AuthAction) => {
    onAction?.(action);
  };

  /** 切换视图：内部状态先变，再通知外部 */
  const changeMode = (next: AuthMode) => {
    if (next === mode) return;
    setInternalMode(next);
    emit({ type: "mode.change", payload: { mode: next } });
  };

  /** 提示条优先用外部 notice，其次把表单级错误降级成危险提示 */
  const notice: AuthNotice | null =
    state?.notice ?? (errors?.form ? { tone: "danger", message: errors.form } : null);

  const titleByMode: Record<AuthMode, string> = {
    login: copy.loginTab,
    register: copy.registerTab,
    "forgot-password": copy.forgotTitle,
  };

  const subtitleByMode: Record<AuthMode, string> = {
    login: copy.loginSubtitle,
    register: copy.registerSubtitle,
    "forgot-password": copy.forgotSubtitle,
  };

  const mark = data.brand.mark ?? data.brand.name.slice(0, 1).toUpperCase();

  return (
    <section
      data-theme={theme}
      className={cn(
        "grid min-h-0 w-full overflow-hidden bg-background text-foreground",
        "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)]",
        className,
      )}
    >
      <BrandPanel brand={data.brand} stats={data.stats} />

      <div className="flex items-center justify-center px-6 py-10 sm:px-10 lg:py-14">
        <div className="w-full max-w-[380px]">
          {/* 移动端：左侧品牌区隐藏，用一行角标替代 */}
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
              {mark}
            </span>
            <span className="text-sm font-semibold tracking-tight">{data.brand.name}</span>
          </div>

          <header className="mb-6 space-y-1.5">
            {mode === "forgot-password" ? (
              <button
                type="button"
                onClick={() => changeMode("login")}
                className="-ml-1 mb-2 flex items-center gap-1 rounded-md text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40"
              >
                <ArrowLeftIcon className="size-3.5" />
                {copy.backToLogin}
              </button>
            ) : null}
            <h2 className="text-2xl font-semibold tracking-tight">{titleByMode[mode]}</h2>
            <p className="text-sm text-muted-foreground">{subtitleByMode[mode]}</p>
          </header>

          {mode !== "forgot-password" ? (
            <ModeTabs
              mode={mode}
              loginLabel={copy.loginTab}
              registerLabel={copy.registerTab}
              onChange={changeMode}
            />
          ) : null}

          {notice ? <NoticeBar notice={notice} className="mt-5" /> : null}

          <div className="mt-6">
            {mode === "login" ? (
              <LoginForm
                copy={copy}
                loading={loading}
                errors={errors}
                providers={data.providers}
                onSubmit={(payload) => emit({ type: "login.submit", payload })}
                onForgotPassword={() => changeMode("forgot-password")}
                onProviderClick={(providerId) => emit({ type: "provider.click", payload: { providerId } })}
              />
            ) : null}

            {mode === "register" ? (
              <RegisterForm
                copy={copy}
                loading={loading}
                errors={errors}
                onSubmit={(payload) => emit({ type: "register.submit", payload })}
                onLegalClick={(document) => emit({ type: "legal.click", payload: { document } })}
              />
            ) : null}

            {mode === "forgot-password" ? (
              <ForgotPasswordForm
                copy={copy}
                loading={loading}
                errors={errors}
                onSubmit={(payload) => emit({ type: "forgot-password.submit", payload })}
              />
            ) : null}
          </div>

          <footer className="mt-8 space-y-4">
            {mode === "login" ? (
              <p className="text-[13px] text-muted-foreground">
                {copy.switchToRegisterPrefix}
                <button
                  type="button"
                  onClick={() => changeMode("register")}
                  className="ml-1 font-medium text-primary transition-colors hover:opacity-80"
                >
                  {copy.switchToRegisterAction}
                </button>
              </p>
            ) : null}

            {mode === "register" ? (
              <p className="text-[13px] text-muted-foreground">
                {copy.switchToLoginPrefix}
                <button
                  type="button"
                  onClick={() => changeMode("login")}
                  className="ml-1 font-medium text-primary transition-colors hover:opacity-80"
                >
                  {copy.switchToLoginAction}
                </button>
              </p>
            ) : null}

            <p className="text-[11px] leading-relaxed text-muted-foreground/80">
              {copy.agreePrefix}
              <button
                type="button"
                onClick={() => emit({ type: "legal.click", payload: { document: "terms" } })}
                className="mx-0.5 text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
              >
                {copy.termsLabel}
              </button>
              {copy.agreeAnd}
              <button
                type="button"
                onClick={() => emit({ type: "legal.click", payload: { document: "privacy" } })}
                className="ml-0.5 text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
              >
                {copy.privacyLabel}
              </button>
            </p>
          </footer>
        </div>
      </div>
    </section>
  );
}
