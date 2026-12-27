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
  shadow = false,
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
      className={`min-w-0 ${bgClass} border border-border rounded-lg transition-[border-color,box-shadow,transform] duration-200 hover:border-stone-300 ${
        shadow ? "shadow-card hover:shadow-md" : ""
      } ${padded ? "p-7 md:p-8" : ""} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
