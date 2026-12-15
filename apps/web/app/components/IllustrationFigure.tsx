import Image from "next/image";
import { illustrativeMedia, type IllustrativeMediaId } from "@/lib/content/media";

export function IllustrationFigure({
  id,
  className = "",
}: {
  id: IllustrativeMediaId;
  className?: string;
}) {
  const media = illustrativeMedia[id];
  return (
    <figure className={`illustration-figure ${className}`}>
      <Image
        src={media.src}
        alt={media.alt}
        title={media.title}
        width={900}
        height={620}
        className="illustration-figure__image"
        unoptimized
      />
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}
