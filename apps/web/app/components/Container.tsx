/**
 * Container — max-width wrapper with responsive horizontal padding.
 * Props:
 * - children: ReactNode — content to wrap
 */
export function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-3xl px-6">{children}</div>;
}
