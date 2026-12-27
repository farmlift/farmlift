import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/app/components/Container";
import { Section } from "@/app/components/Section";
import { Heading } from "@/app/components/Heading";
import { Card } from "@/app/components/Card";
import { Notice } from "@/app/components/Notice";
import { PhotoFigure } from "@/app/components/PhotoFigure";

export const metadata = pageMetadata(
  "Agricultural Resources — Farm Lift International",
  "A curated set of soil, poultry, and livestock learning resources from agricultural and veterinary authorities."
, "/resources");

const guides = [
  { topic: "Cattle health", title: "Cattle diseases: signs and prevention", publisher: "Farm Lift International · illustrated guide", description: "Learn to recognize warning signs, understand how serious diseases spread, and reduce risk through prevention and prompt veterinary support.", href: "/resources/cattle-diseases" },
  { topic: "Soil health", title: "Healthy soil: practical foundations", publisher: "Farm Lift International · illustrated guide", description: "Explore soil function, observation, assessment, and practical steps that support healthy productive soils.", href: "/resources/healthy-soil" },
  { topic: "Poultry health", title: "Chicken health and flock care", publisher: "Farm Lift International · illustrated guide", description: "A substantial visual guide to poultry health, common flock challenges, prevention, and everyday care.", href: "/resources/chicken-health" },
  { topic: "Pig keeping", title: "Raising healthy pigs", publisher: "Farm Lift International illustrated guide", description: "Practical guidance on pig housing, feeding, farrowing, piglet care, disease warnings and prevention.", href: "/resources/pig-keeping" },
];

const photoLibrary = {
  topic: "Farm imagery",
  title: "Farm and livestock photo library",
  publisher: "Farm Lift International · supplied image collection",
  description: "Browse the archive’s fields, soil, poultry, and swine photographs with captions grounded in what is visible.",
  href: "/resources/photo-library",
};

const resources = [
  {
    topic: "Soil health",
    title: "Soil Health",
    publisher: "USDA Natural Resources Conservation Service",
    description: "An introduction to soil function, assessment, and conservation practices, with links to further learning materials.",
    href: "https://www.nrcs.usda.gov/conservation-basics/soil/soil-health",
  },
  {
    topic: "Soil assessment",
    title: "Soil Health Assessment",
    publisher: "USDA Natural Resources Conservation Service",
    description: "Explains why soil health is assessed through multiple physical, chemical, and biological indicators rather than one measurement alone.",
    href: "https://www.nrcs.usda.gov/conservation-basics/soil/soil-health/soil-health-assessment",
  },
  {
    topic: "Poultry health",
    title: "Newcastle Disease in Poultry",
    publisher: "Merck Veterinary Manual",
    description: "Veterinary reference on disease signs, prevention, and biosecurity. Diagnosis and flock decisions need qualified local advice.",
    href: "https://www.merckvetmanual.com/poultry/newcastle-disease-and-other-avian-paramyxovirus-infections/newcastle-disease-in-poultry",
  },
  {
    topic: "Poultry health",
    title: "Coccidiosis in Poultry",
    publisher: "Merck Veterinary Manual",
    description: "Veterinary reference on coccidiosis and control options; treatment decisions depend on diagnosis and local veterinary guidance.",
    href: "https://www.merckvetmanual.com/poultry/coccidiosis-in-poultry/coccidiosis-in-poultry",
  },
  {
    topic: "Cattle health",
    title: "Contagious Bovine Pleuropneumonia",
    publisher: "World Organisation for Animal Health",
    description: "Disease information from the international animal-health authority, including prevention and control context.",
    href: "https://www.woah.org/en/disease/contagious-bovine-pleuropneumonia/",
  },
  {
    topic: "Cattle health",
    title: "Rift Valley Fever",
    publisher: "World Organisation for Animal Health",
    description: "Disease information covering animal and public-health context. Follow local reporting and control requirements.",
    href: "https://www.woah.org/en/disease/rift-valley-fever/",
  },
];

export default function Resources() {
  return <div className="flex flex-col flex-1"><Section bg="white" py="16"><Container>
    <div className="mb-10 max-w-3xl">
      <p className="eyebrow mb-3 text-golddark">Learning library</p>
      <Heading level={1} className="mb-3">Agricultural Resources</Heading>
      <p className="text-sm leading-relaxed text-textmuted">Explore Farm Lift International&apos;s cattle health, soil health, and poultry guides alongside selected references from agricultural and veterinary authorities. Additional resources will be published as they are developed and reviewed.</p>
    </div>
    <PhotoFigure id="19477f38429ba398844ef33f613ff38d" className="mb-8 max-w-4xl" />
    <h2 className="mb-5 text-2xl font-semibold text-forest">Farm Lift learning guides</h2>
    <div className="mb-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {guides.map((guide) => <Card key={guide.href}>
        <p className="eyebrow mb-3 text-golddark">{guide.topic}</p>
        <Heading level={3} className="mb-2 text-xl">{guide.title}</Heading>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-textmuted">{guide.publisher}</p>
        <p className="mb-5 text-sm leading-relaxed text-textmuted">{guide.description}</p>
        <Link className="font-semibold text-forest underline underline-offset-4" href={guide.href}>Read the guide <span aria-hidden="true">→</span></Link>
      </Card>)}
    </div>
    <h2 className="mb-5 text-2xl font-semibold text-forest">Further references</h2>
    <div className="mb-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      <Card>
        <p className="eyebrow mb-3 text-golddark">{photoLibrary.topic}</p>
        <Heading level={3} className="mb-2 text-xl">{photoLibrary.title}</Heading>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-textmuted">{photoLibrary.publisher}</p>
        <p className="mb-5 text-sm leading-relaxed text-textmuted">{photoLibrary.description}</p>
        <Link className="font-semibold text-forest underline underline-offset-4" href={photoLibrary.href}>Browse the collection <span aria-hidden="true">→</span></Link>
      </Card>
    </div>
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {resources.map((resource) => <Card key={resource.href}>
        <p className="eyebrow mb-3 text-golddark">{resource.topic}</p>
        <Heading level={2} className="mb-2 text-xl">{resource.title}</Heading>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-textmuted">{resource.publisher}</p>
        <p className="mb-5 text-sm leading-relaxed text-textmuted">{resource.description}</p>
        <a className="font-semibold text-forest underline underline-offset-4" href={resource.href} target="_blank" rel="noreferrer">Open resource <span aria-hidden="true">(opens in a new tab)</span></a>
      </Card>)}
    </div>
    <Notice variant="info" title="Use local professional guidance">These links are educational references, not Farm Lift field advice. Animal disease, medicines, vaccination, movement, and reporting decisions should be discussed with a qualified local veterinarian or animal-health authority. Soil and crop practices also need to fit local conditions.</Notice>
  </Container></Section></div>;
}
