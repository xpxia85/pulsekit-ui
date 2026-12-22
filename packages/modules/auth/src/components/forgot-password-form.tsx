import { useState, type FormEvent } from "react";
import { Button, Input } from "@pulsekit/ui";
import type { AuthCopy, AuthFieldErrors } from "../types";
import { hasErrors, validateForgotPassword } from "../validate";
import { Field } from "./field";
import { SpinnerIcon } from "./icons";

export interface ForgotPasswordFormProps {
  copy: AuthCopy;
  loading: boolean;
  errors?: AuthFieldErrors;
  onSubmit: (payload: { email: string }) => void;
}

/** 找回密码表单：只负责收集邮箱，发送结果通过 notice 由外部回传 */
export function ForgotPasswordForm({ copy, loading, errors, onSubmit }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState("");
  const [localErrors, setLocalErrors] = useState<AuthFieldErrors>({});

  const emailError = localErrors.email ?? errors?.email;

  /** 校验邮箱格式后提交 */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForgotPassword({ email }, copy);
    setLocalErrors(nextErrors);
    if (hasErrors(nextErrors)) return;
    onSubmit({ email: email.trim() });
  };

  return (
    <form className="space-y-5" noValidate onSubmit={handleSubmit}>
      <Field id="pk-auth-forgot-email" label={copy.emailLabel} error={emailError}>
        <Input
          id="pk-auth-forgot-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={copy.emailPlaceholder}
          autoComplete="email"
          disabled={loading}
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? "pk-auth-forgot-email-error" : undefined}
        />
      </Field>

      <Button type="submit" block size="md" disabled={loading}>
        {loading ? <SpinnerIcon className="size-4 animate-spin" /> : null}
        {loading ? copy.loading : copy.submitForgot}
      </Button>
    </form>
  );
}
