export type SearchDocument = {
  href: string;
  title: string;
  summary: string;
  terms: string;
};

export const searchDocuments: SearchDocument[] = [
  {
    href: "/",
    title: "Farm Lift International",
    summary: "An agriculture support organisation working with small and family farms.",
    terms: "farms farmers technology resources training equipment support food security sustainable agriculture",
  },
  {
    href: "/about",
    title: "About Farm Lift",
    summary: "Organisation details, focus areas, and the farmers Farm Lift works with.",
    terms: "LLC Blaine Minnesota small family farms women agriculture knowledge technology tools seeds",
  },
  {
    href: "/programmes",
    title: "Programmes and areas of focus",
    summary: "Explore Farm Lift's published agricultural focus areas.",
    terms: "farmer empowerment training education innovation sustainable climate finance markets livelihoods crops livestock",
  },
  {
    href: "/training",
    title: "Training and learning",
    summary: "Information about Farm Lift's agricultural training focus.",
    terms: "farmer practical crops poultry livestock learning education courses",
  },
  {
    href: "/resources",
    title: "Agricultural resources",
    summary: "Current status of Farm Lift's developing agricultural knowledge library.",
    terms: "farm guides publications books knowledge library soil health tractor business planner",
  },
  {
    href: "/resources/cattle-diseases",
    title: "Cattle diseases: signs and prevention",
    summary: "An illustrated guide to cattle disease warning signs and prevention.",
    terms: "cattle livestock diseases animal health symptoms prevention veterinarian biosecurity",
  },
  {
    href: "/resources/healthy-soil",
    title: "Healthy soil: practical foundations",
    summary: "An illustrated guide to soil observation, assessment, and conservation.",
    terms: "soil health crops fields assessment compost erosion organic matter",
  },
  {
    href: "/resources/chicken-health",
    title: "Chicken health and flock care",
    summary: "An illustrated guide to poultry health and flock care.",
    terms: "chicken poultry flock disease vaccination biosecurity parasites hygiene",
  },
  {
    href: "/resources/photo-library",
    title: "Farm and livestock photo library",
    summary: "A captioned photo collection of fields, soil, poultry, and swine.",
    terms: "farm images photography fields soil chickens swine pigs visual library",
  },
  {
    href: "/impact",
    title: "Impact reporting",
    summary: "Status of Farm Lift's impact tracking and reporting framework.",
    terms: "results statistics outcomes measurement reporting verified",
  },
  {
    href: "/regions",
    title: "Where we work",
    summary: "Geographic scope and reference information.",
    terms: "United States East Africa Blaine Minnesota countries geography",
  },
  {
    href: "/products",
    title: "Mateera watermelon seeds",
    summary: "Product details and the current inquiry channel.",
    terms: "seeds product watermelon Mateera 8 oz 227 g Instagram",
  },
  {
    href: "/giveaway",
    title: "Holiday Tractor Giveaway",
    summary: "Farm Lift is reviewing information about the previously announced giveaway; the event date and current status are unconfirmed.",
    terms: "tractors small farms Blaine Minnesota giveaway",
  },
  {
    href: "/donate",
    title: "Support Farm Lift",
    summary: "View the available one-time USD contribution option.",
    terms: "donate donation support PayPal contribution",
  },
  {
    href: "/partnerships",
    title: "Partnership inquiries",
    summary: "Information about discussing collaboration with Farm Lift.",
    terms: "partners supplier collaboration equipment training agriculture",
  },
  {
    href: "/contact",
    title: "Contact Farm Lift",
    summary: "Find Farm Lift's public social contact channels.",
    terms: "contact Instagram Facebook get in touch",
  },
  {
    href: "/news",
    title: "News and updates",
    summary: "Farm Lift announcements and information.",
    terms: "news announcements updates product giveaway",
  },
  {
    href: "/get-involved",
    title: "Get involved",
    summary: "Explore current public ways to connect with Farm Lift.",
    terms: "products training partnerships social channels support",
  },
];

export function findSearchDocuments(query: string) {
  const words = query.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  return searchDocuments
    .map((document) => {
      const searchable = `${document.title} ${document.summary} ${document.terms}`.toLocaleLowerCase();
      const score = words.reduce((total, word) => total + (searchable.includes(word) ? 1 : 0), 0);
      return { document, score };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score || a.document.title.localeCompare(b.document.title))
    .map(({ document }) => document);
}
