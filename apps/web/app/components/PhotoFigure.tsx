import Image from "next/image";
import { farmImages } from "@/lib/content/image-catalog";

export function PhotoFigure({ id, className = "", disclaimer }: { id: string; className?: string; disclaimer?: string }) {
  const image = farmImages.find((item) => item.id === id);
  if (!image) return null;
  const caption = image.caption;
  return (
    <figure className={`illustration-figure ${className}`}>
      <Image
        src={`/media/${id}.jpg`}
        alt={caption}
        width={1200}
        height={800}
        sizes="(max-width: 768px) 100vw, 50vw"
        className="illustration-figure__image"
      />
      <figcaption>{caption} {disclaimer ?? "Supplied photograph; illustrative reference image, not a documentary record of a specific Farm Lift project."}</figcaption>
    </figure>
  );
}
