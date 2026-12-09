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
  primary: "bg-forest text-white hover:bg-agri",
  secondary: "border-2 border-gold text-golddark hover:bg-cream",
  ghost: "border border-border text-textdark hover:bg-warmcream",
} as const;

const sizeClasses = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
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
    "rounded-md font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed";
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
