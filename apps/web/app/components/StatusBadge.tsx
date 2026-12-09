/**
 * StatusBadge — variants consistent with prototype status tags.
 * Props:
 * - variant: "planned" | "notActive" | "preOperational" | "prospective" | "underAssessment"
 * - children: ReactNode — badge label text
 */
export function StatusBadge({
  variant,
  children,
}: {
  variant: "planned" | "notActive" | "preOperational" | "prospective" | "underAssessment";
  children: React.ReactNode;
}) {
  const variantClasses = {
    planned: "bg-cream text-golddark border border-gold",
    notActive: "bg-cream text-golddark border border-gold",
    preOperational: "bg-cream text-golddark border border-gold",
    prospective: "bg-cream text-golddark border border-gold",
    underAssessment: "bg-cream text-golddark border border-gold",
  }[variant];

  return (
    <span
      className={`inline-block text-[0.72rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded ${variantClasses}`}
    >
      {children}
    </span>
  );
}
