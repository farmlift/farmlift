/**
 * Notice — styled callout box used for integrity and pending states.
 * Props:
 * - variant: "info" | "integrity" | "pending"
 * - children: ReactNode
 * - title?: string — optional heading text
 */
export function Notice({
  variant = "integrity",
  children,
  title,
}: {
  variant?: "info" | "integrity" | "pending";
  children: React.ReactNode;
  title?: string;
}) {
  const variantClasses = {
    info: "bg-white border border-border text-textdark",
    integrity: "bg-forest text-white/90",
    pending: "bg-cream/70 border border-border text-textdark",
  }[variant];

  const titleClass = variant === "integrity" ? "text-white" : "text-forest";

  return (
    <aside className={`rounded-lg p-6 md:p-8 ${variantClasses}`}>
      {title && (
        <h2 className={`eyebrow mb-3 ${titleClass}`}>
          {title}
        </h2>
      )}
      <p className="text-sm leading-relaxed">{children}</p>
    </aside>
  );
}
