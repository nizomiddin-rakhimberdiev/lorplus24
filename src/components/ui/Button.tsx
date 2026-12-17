import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "onDark" | "outlineOnDark";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800 shadow-sm",
  secondary: "bg-white text-ink border border-line hover:border-brand-300 hover:bg-brand-50",
  ghost: "text-brand-600 hover:bg-brand-50",
  onDark: "bg-white text-night hover:bg-brand-50",
  outlineOnDark: "border border-white/30 text-white hover:bg-white/10",
};
const sizes: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-[0.9375rem] gap-2",
  md: "min-h-12 px-5 text-base gap-2",
  lg: "min-h-14 px-6 text-[1.0625rem] gap-2.5",
};

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra?: string) {
  return cn(
    "inline-flex select-none items-center justify-center rounded-[var(--radius-btn)] font-semibold leading-tight transition-colors disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    extra,
  );
}

type LinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  external?: boolean;
};

/** Link styled as a button. Internal links use next/link; tel:/https: use <a>. */
export function ButtonLink({ href, variant, size, className, children, external, ...rest }: LinkProps) {
  const cls = buttonClass(variant, size, className);
  const isInternal = href.startsWith("/") && !external;
  if (isInternal) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  const ext = /^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={cls} {...ext} {...rest}>
      {children}
    </a>
  );
}
