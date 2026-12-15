export type IllustrativeMedia = {
  id: string;
  src: `/media/${string}.svg`;
  title: string;
  alt: string;
  caption: string;
  source: "original vector illustration";
  status: "illustrative draft";
  showsActualFarmLiftActivity: false;
  use: string;
};

export const illustrativeMedia = {
  farmLandscape: {
    id: "farm-landscape-illustration",
    src: "/media/farm-landscape-illustration.svg",
    title: "Small-farm landscape illustration",
    alt: "Illustration of generic farmers working among crop rows and irrigation lines.",
    caption: "Illustrative artwork; not documentary Farm Lift photography or a verified activity.",
    source: "original vector illustration",
    status: "illustrative draft",
    showsActualFarmLiftActivity: false,
    use: "Homepage hero; replace or label alongside documentary imagery only after media rights and activity are verified.",
  },
  irrigationTechnology: {
    id: "irrigation-technology-illustration",
    src: "/media/irrigation-technology-illustration.svg",
    title: "Small-farm irrigation illustration",
    alt: "Illustration of a small-farm water tank and drip irrigation system.",
    caption: "Schematic illustration; no specific Farm Lift installation is shown.",
    source: "original vector illustration",
    status: "illustrative draft",
    showsActualFarmLiftActivity: false,
    use: "About and technology/resource content; not evidence of a deployed system.",
  },
  soilAndCrops: {
    id: "soil-and-crops-illustration",
    src: "/media/soil-and-crops-illustration.svg",
    title: "Soil and crop roots illustration",
    alt: "Teaching illustration of crop roots and layered soil.",
    caption: "Educational illustration; not soil-sample or Farm Lift field measurement data.",
    source: "original vector illustration",
    status: "illustrative draft",
    showsActualFarmLiftActivity: false,
    use: "Sustainable agriculture/soil topic only; do not present as measured results.",
  },
  collaborativeLearning: {
    id: "farm-learning-illustration",
    src: "/media/farm-learning-illustration.svg",
    title: "Collaborative farm learning illustration",
    alt: "Illustration of two fictional farmers discussing a crop plan.",
    caption: "Fictional illustrative scene; the people do not represent Farm Lift participants.",
    source: "original vector illustration",
    status: "illustrative draft",
    showsActualFarmLiftActivity: false,
    use: "Farmer learning and collaboration topics; not a beneficiary story or event record.",
  },
} satisfies Record<string, IllustrativeMedia>;

export type IllustrativeMediaId = keyof typeof illustrativeMedia;
