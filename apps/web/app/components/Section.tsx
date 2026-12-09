/**
 * Section — vertical spacing wrapper with optional background and heading slot.
 * Props:
 * - children: ReactNode — content
 * - bg?: "warmcream" | "white" | "forest" — background color variant
 * - py?: string — padding-y override
 */
import { Container } from "./Container";

export function Section({
  children,
  bg = "white",
  py = "16",
}: {
  children: React.ReactNode;
  bg?: "warmcream" | "white" | "forest";
  py?: string;
}) {
  const bgClasses = {
    warmcream: "bg-warmcream",
    white: "bg-white",
    forest: "bg-forest",
  }[bg];

  return (
    <section className={`py-${py} px-6 ${bgClasses}`}>
      <Container>{children}</Container>
    </section>
  );
}
