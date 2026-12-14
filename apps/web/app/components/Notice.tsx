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
    info: "bg-warmcream border border-border text-textdark",
    integrity: "bg-forest text-warmcream/90",
    pending: "bg-warmcream border border-border text-textmuted",
  }[variant];

  return (
    <div className={`rounded-lg p-6 border-radius ${variantClasses}`}>
      {title && (
        <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
          {title}
        </h2>
      )}
      <p className="text-sm leading-relaxed">{children}</p>
    </div>
  );
}
