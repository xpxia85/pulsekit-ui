import type { AuthViewData } from "./types";

/**
 * 默认数据：单独复制本模块到新项目时，不传 data 也能直接渲染。
 * 商用交付时建议整份替换成品牌真实数据，而不是在组件里改文案。
 */
export const authMockData: AuthViewData = {
  defaultMode: "login",
  brand: {
    name: "PulseKit",
    mark: "P",
    headline: "把界面交给 PulseKit，把时间留给业务",
    description: "模块化前端产品线，每个模块都能单独抽走、直接上线收钱。",
    highlights: [
      "3 套主题 + 暗色模式，全部交给设计令牌",
      "组件只认 Props，不依赖全局状态",
      "带 mock 与类型，复制即渲染",
    ],
  },
  stats: [
    { label: "活跃工作区", value: "2,480" },
    { label: "本月构建", value: "18.6K" },
    { label: "平均首屏", value: "0.8s" },
  ],
  providers: [
    { id: "github", label: "GitHub" },
    { id: "google", label: "Google" },
  ],
  copy: {
    loginTab: "登录",
    registerTab: "注册",
    loginSubtitle: "使用邮箱登录你的工作区",
    registerSubtitle: "创建账号，30 秒完成初始化",
    forgotTitle: "找回密码",
    forgotSubtitle: "输入注册邮箱，我们会发送重置链接",
    backToLogin: "返回登录",
    emailLabel: "邮箱",
    emailPlaceholder: "you@company.com",
    passwordLabel: "密码",
    passwordPlaceholder: "至少 8 位字符",
    nameLabel: "姓名",
    namePlaceholder: "你的称呼",
    confirmPasswordLabel: "确认密码",
    confirmPasswordPlaceholder: "再次输入密码",
    remember: "记住我",
    forgotLink: "忘记密码？",
    submitLogin: "登录",
    submitRegister: "创建账号",
    submitForgot: "发送重置链接",
    loading: "处理中…",
    separatorLabel: "或使用以下方式继续",
    switchToRegisterPrefix: "还没有账号？",
    switchToRegisterAction: "立即注册",
    switchToLoginPrefix: "已有账号？",
    switchToLoginAction: "返回登录",
    agreePrefix: "我已阅读并同意",
    agreeAnd: "与",
    termsLabel: "服务条款",
    privacyLabel: "隐私政策",
    showPassword: "显示密码",
    hidePassword: "隐藏密码",
    errors: {
      emailRequired: "请输入邮箱",
      emailInvalid: "邮箱格式不正确",
      passwordRequired: "请输入密码",
      passwordTooShort: "密码至少 8 位字符",
      passwordMismatch: "两次输入的密码不一致",
      nameRequired: "请输入姓名",
      agreeRequired: "请先同意服务条款与隐私政策",
    },
  },
};
