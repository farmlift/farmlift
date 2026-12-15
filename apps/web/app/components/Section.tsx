/**
 * Section — vertical spacing wrapper with optional background and heading slot.
 * Props:
 * - children: ReactNode — content
 * - bg?: "warmcream" | "white" | "forest" — background color variant
 * - py?: string — padding-y override
 */
export function Section({
  children,
  bg = "white",
  py = "16",
  className = "",
}: {
  children: React.ReactNode;
  bg?: "warmcream" | "white" | "forest";
  py?: string;
  className?: string;
}) {
  const bgClasses = {
    warmcream: "bg-warmcream",
    white: "bg-white",
    forest: "bg-forest",
  }[bg];

  const spacingClasses = {
    "12": "py-10 md:py-16",
    "16": "py-14 md:py-24",
    "20": "py-20 md:py-28",
  }[py as "12" | "16" | "20"] ?? "py-14 md:py-24";

  return (
    <section className={`${spacingClasses} ${bgClasses} ${className}`}>
      {children}
    </section>
  );
}
