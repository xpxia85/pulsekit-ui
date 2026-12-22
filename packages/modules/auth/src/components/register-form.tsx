import { useState, type FormEvent } from "react";
import { Button, Checkbox, Input } from "@pulsekit/ui";
import type { AuthCopy, AuthFieldErrors } from "../types";
import { hasErrors, validateRegister } from "../validate";
import { Field } from "./field";
import { SpinnerIcon } from "./icons";
import { PasswordInput } from "./password-input";

export interface RegisterFormProps {
  copy: AuthCopy;
  loading: boolean;
  errors?: AuthFieldErrors;
  onSubmit: (payload: { name: string; email: string; password: string }) => void;
  onLegalClick: (document: "terms" | "privacy") => void;
}

/** 注册表单：字段较多，仍然只做本地格式校验，业务规则交给服务端 */
export function RegisterForm({
  copy,
  loading,
  errors,
  onSubmit,
  onLegalClick,
}: RegisterFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [agree, setAgree] = useState(false);
  const [localErrors, setLocalErrors] = useState<AuthFieldErrors>({});

  /** 本地校验优先，其次才是外部传入的错误 */
  const fieldError = (key: keyof AuthFieldErrors) => localErrors[key] ?? errors?.[key];

  /** 校验通过后只回传业务需要的三个字段，确认密码不外传 */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateRegister({ name, email, password, passwordConfirm, agree }, copy);
    setLocalErrors(nextErrors);
    if (hasErrors(nextErrors)) return;
    onSubmit({ name: name.trim(), email: email.trim(), password });
  };

  return (
    <form className="space-y-5" noValidate onSubmit={handleSubmit}>
      <Field id="pk-auth-name" label={copy.nameLabel} error={fieldError("name")}>
        <Input
          id="pk-auth-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={copy.namePlaceholder}
          autoComplete="name"
          disabled={loading}
          aria-invalid={Boolean(fieldError("name"))}
          aria-describedby={fieldError("name") ? "pk-auth-name-error" : undefined}
        />
      </Field>

      <Field id="pk-auth-register-email" label={copy.emailLabel} error={fieldError("email")}>
        <Input
          id="pk-auth-register-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={copy.emailPlaceholder}
          autoComplete="email"
          disabled={loading}
          aria-invalid={Boolean(fieldError("email"))}
          aria-describedby={fieldError("email") ? "pk-auth-register-email-error" : undefined}
        />
      </Field>

      <Field id="pk-auth-register-password" label={copy.passwordLabel} error={fieldError("password")}>
        <PasswordInput
          id="pk-auth-register-password"
          value={password}
          onChange={setPassword}
          placeholder={copy.passwordPlaceholder}
          autoComplete="new-password"
          disabled={loading}
          error={fieldError("password")}
          showLabel={copy.showPassword}
          hideLabel={copy.hidePassword}
        />
      </Field>

      <Field
        id="pk-auth-password-confirm"
        label={copy.confirmPasswordLabel}
        error={fieldError("passwordConfirm")}
      >
        <PasswordInput
          id="pk-auth-password-confirm"
          value={passwordConfirm}
          onChange={setPasswordConfirm}
          placeholder={copy.confirmPasswordPlaceholder}
          autoComplete="new-password"
          disabled={loading}
          error={fieldError("passwordConfirm")}
          showLabel={copy.showPassword}
          hideLabel={copy.hidePassword}
        />
      </Field>

      <div className="space-y-1.5">
        <label
          htmlFor="pk-auth-agree"
          className="flex cursor-pointer items-start gap-2 text-[13px] leading-relaxed text-muted-foreground"
        >
          <Checkbox
            id="pk-auth-agree"
            className="mt-0.5"
            checked={agree}
            onChange={(event) => setAgree(event.target.checked)}
            disabled={loading}
            aria-invalid={Boolean(fieldError("agree"))}
          />
          <span>
            {copy.agreePrefix}
            <button
              type="button"
              onClick={() => onLegalClick("terms")}
              className="mx-1 text-primary transition-colors hover:opacity-80"
            >
              {copy.termsLabel}
            </button>
            {copy.agreeAnd}
            <button
              type="button"
              onClick={() => onLegalClick("privacy")}
              className="ml-1 text-primary transition-colors hover:opacity-80"
            >
              {copy.privacyLabel}
            </button>
          </span>
        </label>
        {fieldError("agree") ? (
          <p role="alert" className="text-xs text-danger">
            {fieldError("agree")}
          </p>
        ) : null}
      </div>

      <Button type="submit" block size="md" disabled={loading}>
        {loading ? <SpinnerIcon className="size-4 animate-spin" /> : null}
        {loading ? copy.loading : copy.submitRegister}
      </Button>
    </form>
  );
}
