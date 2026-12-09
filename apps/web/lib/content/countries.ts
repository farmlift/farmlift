export type Country = {
  slug: string;
  name: string;
  status: "prospective" | "planned" | "under-assessment";
  regionalContext: string;
  intendedFocus: string[];
};

export const countries: Country[] = [
  {
    slug: "kenya",
    name: "Kenya",
    status: "prospective",
    regionalContext:
      "Agriculture is a significant sector of the Kenyan economy, with smallholder farmers producing much of the country's food. Kenya is listed as a prospective programme area.",
    intendedFocus: [
      "Farmer empowerment and training",
      "Agricultural education",
      "Market access and value addition",
    ],
  },
  {
    slug: "uganda",
    name: "Uganda",
    status: "prospective",
    regionalContext:
      "Agriculture employs a large share of Uganda's workforce, dominated by smallholder farming systems. Uganda is listed as a prospective programme area.",
    intendedFocus: [
      "Sustainable agriculture and climate resilience",
      "Agricultural finance",
      "Community development initiatives",
    ],
  },
  {
    slug: "tanzania",
    name: "Tanzania",
    status: "prospective",
    regionalContext:
      "Agriculture is central to Tanzania's economy, with most farming carried out by smallholders. Tanzania is listed as a prospective programme area.",
    intendedFocus: [
      "Market access",
      "Post-harvest loss reduction",
      "Agricultural innovation",
    ],
  },
  {
    slug: "rwanda",
    name: "Rwanda",
    status: "prospective",
    regionalContext:
      "Agriculture is a major part of Rwanda's economy, with smallholder farmers cultivating most farmland. Rwanda is listed as a prospective programme area.",
    intendedFocus: [
      "Soil conservation",
      "Water management",
      "Agricultural education",
    ],
  },
  {
    slug: "burundi",
    name: "Burundi",
    status: "prospective",
    regionalContext:
      "Agriculture is the mainstay of Burundi's economy, with most of the population engaged in smallholder farming. Burundi is listed as a prospective programme area.",
    intendedFocus: [
      "Farmer empowerment",
      "Food security initiatives",
      "Community development",
    ],
  },
  {
    slug: "south-sudan",
    name: "South Sudan",
    status: "prospective",
    regionalContext:
      "Agriculture and livestock are central to South Sudan's economy and livelihoods. South Sudan is listed as a prospective programme area.",
    intendedFocus: [
      "Climate-resilient farming practices",
      "Water management",
      "Agricultural support",
    ],
  },
  {
    slug: "democratic-republic-of-the-congo",
    name: "Democratic Republic of the Congo",
    status: "prospective",
    regionalContext:
      "Agriculture is a primary economic activity in the Democratic Republic of the Congo, with smallholder farming widespread. The DRC is listed as a prospective programme area.",
    intendedFocus: [
      "Sustainable agriculture",
      "Value chain development",
      "Market access",
    ],
  },
  {
    slug: "somalia",
    name: "Somalia",
    status: "prospective",
    regionalContext:
      "Agriculture and livestock form the backbone of Somalia's economy. Somalia is listed as a prospective programme area.",
    intendedFocus: [
      "Climate-smart agriculture",
      "Water management",
      "Resilient farming practices",
    ],
  },
];
