"use client";

/**
 * Button — primary | secondary | ghost variants, sm | md | lg sizes.
 * Renders <Link> when href is provided, otherwise <button>.
 * Props:
 * - children: ReactNode
 * - variant?: "primary" | "secondary" | "ghost"
 * - size?: "sm" | "md" | "lg"
 * - disabled?: boolean
 * - href?: string — when set, renders as a next Link
 * - className?: string — additional classes
 */
import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  href?: string;
  className?: string;
};

const variantClasses = {
  primary: "bg-forest text-white hover:bg-[#10552a] shadow-sm",
  secondary: "border border-border bg-white/60 text-textdark hover:border-forest/40 hover:bg-white",
  ghost: "border border-transparent text-textdark hover:bg-cream",
} as const;

const sizeClasses = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-11 px-5 py-2.5 text-sm",
  lg: "min-h-12 px-7 py-3 text-base",
} as const;

export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  href,
  className,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-[background-color,color,border-color,box-shadow] duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2";
  const variantClass = variantClasses[variant];
  const sizeClass = sizeClasses[size];

  const common = `${base} ${variantClass} ${sizeClass} ${className ?? ""}`;

  // When disabled and href is set, render as a plain disabled button instead
  // of a Link, because Next.js Link does not support the disabled attribute.
  if (href && disabled) {
    return (
      <button className={common} disabled={true} type="button">
        {children}
      </button>
    );
  }

  if (href) {
    return (
      <Link
        href={href}
        className={`inline-flex items-center justify-center gap-2 ${common}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={common} disabled={disabled} type="button">
      {children}
    </button>
  );
}
