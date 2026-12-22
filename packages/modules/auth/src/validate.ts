import type { AuthCopy, AuthFieldErrors } from "./types";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN_LENGTH = 8;

/** 邮箱基础校验，返回错误文案或 undefined */
function validateEmail(email: string, copy: AuthCopy): string | undefined {
  const value = email.trim();
  if (!value) return copy.errors.emailRequired;
  if (!EMAIL_PATTERN.test(value)) return copy.errors.emailInvalid;
  return undefined;
}

/** 登录表单校验：只做必有项与格式校验，业务规则交给服务端 */
export function validateLogin(
  values: { email: string; password: string },
  copy: AuthCopy,
): AuthFieldErrors {
  const errors: AuthFieldErrors = {};
  const emailError = validateEmail(values.email, copy);
  if (emailError) errors.email = emailError;
  if (!values.password) errors.password = copy.errors.passwordRequired;
  return errors;
}

/** 注册表单校验：在登录基础上增加姓名、密码长度与二次确认 */
export function validateRegister(
  values: { name: string; email: string; password: string; passwordConfirm: string; agree: boolean },
  copy: AuthCopy,
): AuthFieldErrors {
  const errors: AuthFieldErrors = {};
  if (!values.name.trim()) errors.name = copy.errors.nameRequired;
  const emailError = validateEmail(values.email, copy);
  if (emailError) errors.email = emailError;
  if (!values.password) {
    errors.password = copy.errors.passwordRequired;
  } else if (values.password.length < PASSWORD_MIN_LENGTH) {
    errors.password = copy.errors.passwordTooShort;
  }
  if (values.password !== values.passwordConfirm) {
    errors.passwordConfirm = copy.errors.passwordMismatch;
  }
  if (!values.agree) errors.agree = copy.errors.agreeRequired;
  return errors;
}

/** 找回密码校验：只需要合法邮箱 */
export function validateForgotPassword(values: { email: string }, copy: AuthCopy): AuthFieldErrors {
  const errors: AuthFieldErrors = {};
  const emailError = validateEmail(values.email, copy);
  if (emailError) errors.email = emailError;
  return errors;
}

/** 判断校验结果是否为空（无错误） */
export function hasErrors(errors: AuthFieldErrors): boolean {
  return Object.values(errors).some(Boolean);
}
