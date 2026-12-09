/**
 * Card — white background, border, radius, padding, optional shadow.
 * Props:
 * - children: ReactNode
 * - bg?: "white" | "warmcream" — background color variant
 * - shadow?: boolean — apply card shadow
 * - padded?: boolean — apply standard padding
 * - className?: string — additional classes
 */
export function Card({
  children,
  bg = "white",
  shadow = true,
  padded = true,
  className,
}: {
  children: React.ReactNode;
  bg?: "white" | "warmcream";
  shadow?: boolean;
  padded?: boolean;
  className?: string;
}) {
  const bgClass = bg === "warmcream" ? "bg-warmcream" : "bg-white";
  return (
    <div
      className={`${bgClass} border border-border rounded-lg ${
        shadow ? "shadow-sm" : ""
      } ${padded ? "p-6" : ""} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
