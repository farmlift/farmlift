/**
 * Heading — consistent typography for levels 1–4.
 * Props:
 * - level: 1 | 2 | 3 | 4 — heading level
 * - children: ReactNode — heading text
 * - className?: string — additional classes
 */
export function Heading({
  level = 2,
  children,
  className,
}: {
  level?: 1 | 2 | 3 | 4;
  children: React.ReactNode;
  className?: string;
}) {
  const Tag =
    level === 1 ? "h1" : level === 3 ? "h3" : level === 4 ? "h4" : "h2";

  const size =
    level === 1 ? "text-3xl" : level === 2 ? "text-2xl" : "text-lg";

  return (
    <Tag
      className={`font-bold text-forest mb-4 ${size} ${className ?? ""}`}
    >
      {children}
    </Tag>
  );
}
