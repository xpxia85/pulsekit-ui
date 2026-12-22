import { useState, type FormEvent } from "react";
import { Button, Checkbox, Input, Label, Separator } from "@pulsekit/ui";
import type { AuthCopy, AuthFieldErrors, AuthProvider } from "../types";
import { hasErrors, validateLogin } from "../validate";
import { Field } from "./field";
import { SpinnerIcon } from "./icons";
import { PasswordInput } from "./password-input";
import { ProviderRow } from "./provider-row";

export interface LoginFormProps {
  copy: AuthCopy;
  loading: boolean;
  /** 服务端回传的字段错误，优先级低于本地校验 */
  errors?: AuthFieldErrors;
  providers?: AuthProvider[];
  onSubmit: (payload: { email: string; password: string; remember: boolean }) => void;
  onForgotPassword: () => void;
  onProviderClick: (providerId: string) => void;
}

/** 登录表单：只维护输入态，提交结果一律交给 onAction 处理 */
export function LoginForm({
  copy,
  loading,
  errors,
  providers,
  onSubmit,
  onForgotPassword,
  onProviderClick,
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [localErrors, setLocalErrors] = useState<AuthFieldErrors>({});

  /** 本地校验优先，其次才是外部传入的错误 */
  const fieldError = (key: keyof AuthFieldErrors) => localErrors[key] ?? errors?.[key];

  /** 提交前先跑一遍本地校验，通过后再把数据交给业务侧 */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateLogin({ email, password }, copy);
    setLocalErrors(nextErrors);
    if (hasErrors(nextErrors)) return;
    onSubmit({ email: email.trim(), password, remember });
  };

  return (
    <form className="space-y-5" noValidate onSubmit={handleSubmit}>
      <Field id="pk-auth-email" label={copy.emailLabel} error={fieldError("email")}>
        <Input
          id="pk-auth-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={copy.emailPlaceholder}
          autoComplete="email"
          disabled={loading}
          aria-invalid={Boolean(fieldError("email"))}
          aria-describedby={fieldError("email") ? "pk-auth-email-error" : undefined}
        />
      </Field>

      <Field id="pk-auth-password" label={copy.passwordLabel} error={fieldError("password")}>
        <PasswordInput
          id="pk-auth-password"
          value={password}
          onChange={setPassword}
          placeholder={copy.passwordPlaceholder}
          autoComplete="current-password"
          disabled={loading}
          error={fieldError("password")}
          showLabel={copy.showPassword}
          hideLabel={copy.hidePassword}
        />
      </Field>

      <div className="flex items-center justify-between">
        <Label
          htmlFor="pk-auth-remember"
          className="flex cursor-pointer items-center gap-2 font-normal text-muted-foreground"
        >
          <Checkbox
            id="pk-auth-remember"
            checked={remember}
            onChange={(event) => setRemember(event.target.checked)}
            disabled={loading}
          />
          {copy.remember}
        </Label>
        <button
          type="button"
          onClick={onForgotPassword}
          className="rounded-md text-[13px] font-medium text-primary outline-none transition-colors hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring/40"
        >
          {copy.forgotLink}
        </button>
      </div>

      <Button type="submit" block size="md" disabled={loading}>
        {loading ? <SpinnerIcon className="size-4 animate-spin" /> : null}
        {loading ? copy.loading : copy.submitLogin}
      </Button>

      {providers?.length ? (
        <>
          <Separator label={copy.separatorLabel} className="py-0.5" />
          <ProviderRow providers={providers} onSelect={onProviderClick} disabled={loading} />
        </>
      ) : null}
    </form>
  );
}
