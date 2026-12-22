import type { ReactNode } from "react";
import { cn } from "@pulsekit/core";
import { Label } from "@pulsekit/ui";

export interface FieldProps {
  id: string;
  label: string;
  /** 字段级错误文案，存在时渲染红色提示 */
  error?: string;
  children: ReactNode;
  className?: string;
}

/** 表单字段外壳：标签 + 控件 + 错误文案，保证模块内所有字段间距一致 */
export function Field({ id, label, error, children, className }: FieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
