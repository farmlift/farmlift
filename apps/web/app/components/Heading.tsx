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
  id,
}: {
  level?: 1 | 2 | 3 | 4;
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const Tag =
    level === 1 ? "h1" : level === 3 ? "h3" : level === 4 ? "h4" : "h2";

  const size = level === 1
    ? "text-[clamp(2.5rem,5.5vw,4rem)] leading-[1.04] tracking-[-0.045em]"
    : level === 2
      ? "text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.12] tracking-[-0.035em]"
      : level === 3
        ? "text-[1.375rem] leading-snug tracking-[-0.02em]"
        : "text-lg leading-snug tracking-tight";

  return (
    <Tag
      id={id}
      className={`font-semibold text-forest mb-4 ${size} ${className ?? ""}`}
    >
      {children}
    </Tag>
  );
}
