type StatusBadgeVariant = "default" | "info" | "notice" | "event";

export function StatusBadge({
  variant,
  children,
}: {
  variant: StatusBadgeVariant;
  children: React.ReactNode;
}) {
  const variantClasses = {
    default: "bg-neutral-100 text-textmuted border border-neutral-200",
    info: "bg-greenlight/20 text-forest border border-agri/30",
    notice: "bg-gold/10 text-golddark border border-gold/40",
    event: "bg-forest text-warmcream border border-forest",
  }[variant];

  return (
    <span
      className={`inline-flex items-center text-xs font-semibold uppercase tracking-[0.08em] px-3 py-1.5 rounded-full ${variantClasses}`}
    >
      {children}
    </span>
  );
}
