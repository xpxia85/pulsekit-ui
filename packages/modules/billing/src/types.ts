/** 主题名，与 @pulsekit/tokens 的 data-theme 取值一致；允许业务方自定义扩展 */
export type BillingThemeName = "pulse" | "ocean" | "ember" | (string & {});

/** 计费周期 */
export type BillingCycle = "monthly" | "yearly";

/** 套餐 */
export interface BillingPlan {
  id: string;
  name: string;
  description?: string;
  /** 已格式化好的价格文案，例如 "¥299" */
  monthlyPrice: string;
  yearlyPrice: string;
  /** 价格说明，例如 "每月 / 席" */
  priceNote?: string;
  /** 功能点，展示时逐条打勾 */
  features: string[];
  /** 是否推荐，推荐项用主色描边并加徽章 */
  recommended?: boolean;
  /** 是否为当前订阅，当前套餐的 CTA 变成"当前套餐"并禁用 */
  current?: boolean;
  /** CTA 文案，缺省用 copy.selectPlan */
  ctaLabel?: string;
  /** 年付优惠说明，例如 "年付省 20%" */
  yearlyHint?: string;
}

/** 当前订阅概要 */
export interface BillingSubscription {
  planName: string;
  /** 状态文案，例如 "自动续费中" */
  status: string;
  /** 下次扣费日期，已格式化 */
  nextChargeDate: string;
  /** 席位数文案，例如 "12 / 20 席" */
  seats: string;
  /** 下期金额文案 */
  amount: string;
}

/** 账单状态 */
export type BillingInvoiceStatus = "paid" | "pending" | "failed";

/** 一条账单 */
export interface BillingInvoice {
  id: string;
  /** 发生日期，已格式化 */
  date: string;
  planName: string;
  amount: string;
  status: BillingInvoiceStatus;
  /** 状态文案，由数据侧给出，避免模块内置多语言 */
  statusLabel: string;
}

/** 所有可见文案从数据进来，便于整体替换语言 */
export interface BillingCopy {
  title: string;
  subtitle: string;
  cycleMonthly: string;
  cycleYearly: string;
  recommendedTag: string;
  currentTag: string;
  selectPlan: string;
  subscriptionTitle: string;
  nextChargePrefix: string;
  seatsLabel: string;
  amountLabel: string;
  managePayment: string;
  invoiceTitle: string;
  invoiceSubtitle: string;
  invoiceDownload: string;
  invoiceEmpty: string;
  invoiceEmptyDescription: string;
}

/** 模块渲染所需的全部数据 */
export interface BillingViewData {
  copy: BillingCopy;
  plans: BillingPlan[];
  defaultCycle?: BillingCycle;
  subscription: BillingSubscription;
  invoices: BillingInvoice[];
}

/** 受控状态：计费周期、加载、错误 */
export interface BillingViewState {
  cycle?: BillingCycle;
  loading?: boolean;
  error?: string | null;
}

/** 模块对外发出的唯一动作通道 */
export type BillingAction =
  | { type: "cycle.change"; payload: { cycle: BillingCycle } }
  | { type: "plan.select"; payload: { planId: string } }
  | { type: "invoice.download"; payload: { invoiceId: string } }
  | { type: "payment.manage" };

/** 主组件入参：只有 data / state / theme / onAction */
export interface BillingPlansProps {
  data?: BillingViewData;
  state?: BillingViewState;
  theme?: BillingThemeName;
  className?: string;
  onAction?: (action: BillingAction) => void;
}
