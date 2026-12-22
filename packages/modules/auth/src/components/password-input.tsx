import { useState } from "react";
import { cn } from "@pulsekit/core";
import { Input } from "@pulsekit/ui";
import { EyeIcon, EyeOffIcon } from "./icons";

export interface PasswordInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  autoComplete: string;
  showLabel: string;
  hideLabel: string;
}

/** 带显示/隐藏切换的密码输入框，切换状态只在本组件内，不外泄 */
export function PasswordInput({
  id,
  value,
  onChange,
  placeholder,
  error,
  disabled,
  autoComplete,
  showLabel,
  hideLabel,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOffIcon : EyeIcon;

  return (
    <div className="relative">
      <Input
        id={id}
        type={visible ? "text" : "password"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="pr-11"
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? hideLabel : showLabel}
        className={cn(
          "absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center",
          "rounded-lg text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground",
          "outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        )}
        tabIndex={disabled ? -1 : 0}
      >
        <Icon className="size-4" />
      </button>
    </div>
  );
}
