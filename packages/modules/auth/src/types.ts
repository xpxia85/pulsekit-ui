import type { ReactNode } from "react";

/** 模块内支持的三种认证视图 */
export type AuthMode = "login" | "register" | "forgot-password";

/** 主题名，与 @pulsekit/tokens 的 data-theme 取值一致；允许业务方自定义扩展 */
export type AuthThemeName = "pulse" | "ocean" | "ember" | (string & {});

/** 左侧品牌区的数据 */
export interface AuthBrand {
  /** 品牌名，同时决定移动端角标 */
  name: string;
  /** 品牌角标字母，缺省取 name 首字符 */
  mark?: string;
  /** 主标语 */
  headline: string;
  /** 副标语 */
  description?: string;
  /** 3 条核心卖点，建议每条不超过 14 个汉字 */
  highlights?: string[];
}

/** 品牌区底部数据条 */
export interface AuthStat {
  label: string;
  value: string;
}

/** 第三方登录入口，图标由数据侧提供，模块不内置品牌图标 */
export interface AuthProvider {
  id: string;
  label: string;
  icon?: ReactNode;
}

/** 所有可见文案都从数据进来，便于整体替换成其它语言 */
export interface AuthCopy {
  loginTab: string;
  registerTab: string;
  loginSubtitle: string;
  registerSubtitle: string;
  forgotTitle: string;
  forgotSubtitle: string;
  backToLogin: string;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  nameLabel: string;
  namePlaceholder: string;
  confirmPasswordLabel: string;
  confirmPasswordPlaceholder: string;
  remember: string;
  forgotLink: string;
  submitLogin: string;
  submitRegister: string;
  submitForgot: string;
  loading: string;
  separatorLabel: string;
  switchToRegisterPrefix: string;
  switchToRegisterAction: string;
  switchToLoginPrefix: string;
  switchToLoginAction: string;
  agreePrefix: string;
  agreeAnd: string;
  termsLabel: string;
  privacyLabel: string;
  showPassword: string;
  hidePassword: string;
  errors: {
    emailRequired: string;
    emailInvalid: string;
    passwordRequired: string;
    passwordTooShort: string;
    passwordMismatch: string;
    nameRequired: string;
    agreeRequired: string;
  };
}

/** 模块渲染所需的全部数据（含默认文案） */
export interface AuthViewData {
  brand: AuthBrand;
  copy: AuthCopy;
  stats?: AuthStat[];
  providers?: AuthProvider[];
  /** 首次渲染时的视图，缺省 login */
  defaultMode?: AuthMode;
}

/** 字段级错误，键名与表单字段一致 */
export interface AuthFieldErrors {
  email?: string;
  password?: string;
  name?: string;
  passwordConfirm?: string;
  agree?: string;
  /** 表单级错误，例如"邮箱或密码错误" */
  form?: string;
}

/** 顶部提示条 */
export interface AuthNotice {
  tone: "info" | "success" | "danger";
  message: string;
}

/** 受控状态：异步结果、加载态、外部错误都从这里注入 */
export interface AuthViewState {
  mode?: AuthMode;
  loading?: boolean;
  errors?: AuthFieldErrors;
  notice?: AuthNotice | null;
}

/** 模块对外发出的唯一动作通道 */
export type AuthAction =
  | { type: "mode.change"; payload: { mode: AuthMode } }
  | { type: "login.submit"; payload: { email: string; password: string; remember: boolean } }
  | { type: "register.submit"; payload: { name: string; email: string; password: string } }
  | { type: "forgot-password.submit"; payload: { email: string } }
  | { type: "provider.click"; payload: { providerId: string } }
  | { type: "legal.click"; payload: { document: "terms" | "privacy" } };

/** 模块主组件入参：只有 data / state / theme / onAction，不读全局上下文 */
export interface AuthSplitViewProps {
  /** 结构与文案数据，缺省使用内置 mock */
  data?: AuthViewData;
  /** 受控状态（加载、错误、提示、当前视图） */
  state?: AuthViewState;
  /** 作用在模块根节点的主题名，抽走单独使用时可直接指定 */
  theme?: AuthThemeName;
  className?: string;
  /** 所有交互统一从这里回传，业务侧自行接状态管理或接口 */
  onAction?: (action: AuthAction) => void;
}
