import Image from "next/image";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { farmImages } from "@/lib/content/image-catalog";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Farm and livestock photo library — Farm Lift",
  "Browse the supplied Farm Lift agricultural photo collection with accurate descriptions of fields, soil, poultry, and swine."
, "/resources/photo-library");

const topics = [...new Set(farmImages.map((image) => image.topic))];

export default function PhotoLibrary() {
  return <div className="flex flex-1 flex-col">
    <Section bg="white" py="14"><Container>
      <p className="eyebrow mb-3 text-golddark">Farm Lift image collection</p>
      <h1 className="mb-3 text-4xl font-semibold tracking-tight text-forest">Farm and livestock photo library</h1>
      <p className="mb-10 max-w-3xl text-base leading-relaxed text-textmuted">A visual reference collection supplied with the Farm Lift project. Captions describe visible subjects only; the photographs do not identify a farm, location, person, or Farm Lift activity.</p>
      {topics.map((topic) => {
        const items = farmImages.filter((image) => image.topic === topic);
        return <section key={topic} aria-labelledby={`topic-${topic.replaceAll(" ", "-").toLowerCase()}`} className="mb-12">
          <h2 id={`topic-${topic.replaceAll(" ", "-").toLowerCase()}`} className="mb-5 text-2xl font-semibold text-forest">{topic}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => <figure key={item.id} className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
              <Image src={`/media/${item.id}.jpg`} alt={item.caption} width={480} height={320} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="aspect-[3/2] w-full object-cover" />
              <figcaption className="p-4 text-sm leading-relaxed text-textdark">{item.caption}</figcaption>
            </figure>)}
          </div>
        </section>;
      })}
    </Container></Section>
  </div>;
}
