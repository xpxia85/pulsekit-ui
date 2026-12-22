import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@pulsekit/core";

/** 徽章变体：仅用于状态标识，全站统一 rounded-full。 */
const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium leading-none whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-primary-soft text-primary-soft-foreground",
        muted: "bg-muted text-muted-foreground",
        outline: "border border-border text-muted-foreground",
        success: "bg-[color-mix(in_oklab,var(--success)_14%,transparent)] text-[var(--success)]",
        danger: "bg-[color-mix(in_oklab,var(--danger)_14%,transparent)] text-[var(--danger)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

/** 状态徽章。 */
export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
