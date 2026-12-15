/**
 * Container — max-width wrapper with responsive horizontal padding.
 * Props:
 * - children: ReactNode — content to wrap
 */
export function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">{children}</div>;
}
