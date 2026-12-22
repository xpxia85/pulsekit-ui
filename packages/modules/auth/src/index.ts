/**
 * @pulsekit/auth 对外唯一入口。
 * 外部只能从这里导入，禁止深层引用 ./components/* —— 保证模块可整体抽离与替换。
 */
export { AuthSplitView } from "./auth-split-view";
export { authMockData } from "./mock";
export { hasErrors, validateForgotPassword, validateLogin, validateRegister } from "./validate";
export type {
  AuthAction,
  AuthBrand,
  AuthCopy,
  AuthFieldErrors,
  AuthMode,
  AuthNotice,
  AuthProvider,
  AuthSplitViewProps,
  AuthStat,
  AuthThemeName,
  AuthViewData,
  AuthViewState,
} from "./types";
