import React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "outlineDark"
  | "ghost"
  | "danger"
  | "link";

export type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
  "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-[0.015em] transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 select-none whitespace-nowrap";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-forest text-ivory border border-forest hover:bg-forest-soft active:bg-forest-deep",
  secondary:
    "bg-transparent text-forest border border-forest/35 hover:border-forest hover:bg-forest/[0.04]",
  accent:
    "bg-terracotta-text text-ivory border border-terracotta-text hover:bg-[#82412b]",
  outlineDark:
    "bg-transparent text-ivory border border-ivory/40 hover:border-ivory hover:bg-ivory/10",
  ghost:
    "bg-transparent text-forest border border-transparent hover:bg-sage-soft/80",
  danger:
    "bg-status-danger text-ivory border border-status-danger hover:bg-[#73251d]",
  link: "bg-transparent border-0 p-0 text-forest editorial-link",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px] rounded-[2px]",
  md: "h-11 px-6 text-[13.5px] rounded-[2px]",
  lg: "h-[50px] px-8 text-[14px] rounded-[2px]",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={cn(
          baseStyles,
          variantStyles[variant],
          variant !== "link" && sizeStyles[size],
          className
        )}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export interface ButtonLinkProps
  extends React.ComponentPropsWithoutRef<typeof Link> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        baseStyles,
        variantStyles[variant],
        variant !== "link" && sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
