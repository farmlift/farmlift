export type Programme = {
  slug: string;
  title: string;
  tagline: string;
  status: "planned";
  shortDescription: string;
  intendedOutcomes: string[];
  intendedBeneficiaries: string[];
  focusAreas: string[];
};

export const programmes: Programme[] = [
  {
    slug: "farmer-empowerment",
    title: "Farmer Empowerment",
    tagline: "Practical resources, training, agricultural support and community development initiatives for smallholder farmers.",
    status: "planned",
    shortDescription:
      "This programme area focuses on supporting smallholder farmers and farming communities through practical resources, training, agricultural support and community development initiatives. No activities are currently underway.",
    intendedOutcomes: [
      "Provide practical farming resources to smallholder farmers",
      "Deliver agricultural training to farming communities",
      "Strengthen community development initiatives",
    ],
    intendedBeneficiaries: [
      "Smallholder farmers and farming communities across East Africa",
    ],
    focusAreas: [
      "Practical resources",
      "Training",
      "Agricultural support",
      "Community development initiatives",
    ],
  },
  {
    slug: "agricultural-education",
    title: "Agricultural Education",
    tagline: "Agricultural knowledge, practical training, research, skills development and modern farming education.",
    status: "planned",
    shortDescription:
      "This programme area promotes agricultural knowledge, practical training, research, skills development and modern farming education. No activities are currently underway.",
    intendedOutcomes: [
      "Promote agricultural knowledge among farming communities",
      "Deliver practical training in modern farming methods",
      "Support research partnerships in agricultural education",
      "Build skills development capacity",
    ],
    intendedBeneficiaries: [
      "Smallholder farmers and farming communities",
      "Youth participating in agriculture",
    ],
    focusAreas: [
      "Agricultural knowledge",
      "Practical training",
      "Research",
      "Skills development",
      "Modern farming education",
    ],
  },
  {
    slug: "agricultural-innovation",
    title: "Agricultural Innovation",
    tagline: "Appropriate technology, digital agriculture, research partnerships and modern agricultural solutions.",
    status: "planned",
    shortDescription:
      "This programme area encourages appropriate technology, digital agriculture, research partnerships and modern agricultural solutions. No activities are currently underway.",
    intendedOutcomes: [
      "Identify appropriate agricultural technology for East African smallholder contexts",
      "Explore digital agriculture applications",
      "Establish research partnerships for innovation",
      "Test modern agricultural solutions",
    ],
    intendedBeneficiaries: [
      "Smallholder farmers",
      "Agricultural cooperatives and community organisations",
    ],
    focusAreas: [
      "Appropriate technology",
      "Digital agriculture",
      "Research partnerships",
      "Modern agricultural solutions",
    ],
  },
  {
    slug: "sustainable-agriculture",
    title: "Sustainable Agriculture and Climate Resilience",
    tagline: "Climate-smart agriculture, soil conservation, water management, environmental sustainability and resilient farming practices.",
    status: "planned",
    shortDescription:
      "This programme area promotes climate-smart agriculture, soil conservation, water management, environmental sustainability and resilient farming practices. No activities are currently underway.",
    intendedOutcomes: [
      "Promote climate-smart agriculture practices",
      "Support soil conservation initiatives",
      "Improve water management for farming communities",
      "Build resilient farming practices",
    ],
    intendedBeneficiaries: [
      "Smallholder farmers",
      "Agricultural communities",
    ],
    focusAreas: [
      "Climate-smart agriculture",
      "Soil conservation",
      "Water management",
      "Environmental sustainability",
      "Resilient farming practices",
    ],
  },
  {
    slug: "agricultural-finance",
    title: "Agricultural Finance and Economic Empowerment",
    tagline: "Financial inclusion, agricultural enterprise development and improved access to appropriate financial services.",
    status: "planned",
    shortDescription:
      "This programme area encourages financial inclusion, agricultural enterprise development and improved access to appropriate financial services. No activities are currently underway.",
    intendedOutcomes: [
      "Promote financial inclusion for farming communities",
      "Support agricultural enterprise development",
      "Improve access to appropriate financial services",
    ],
    intendedBeneficiaries: [
      "Smallholder farmers",
      "Youth and women participating in agriculture",
    ],
    focusAreas: [
      "Financial inclusion",
      "Agricultural enterprise development",
      "Access to appropriate financial services",
    ],
  },
  {
    slug: "markets-value-addition",
    title: "Markets and Value Addition",
    tagline: "Stronger agricultural value chains, market access, post-harvest loss reduction and processing opportunities.",
    status: "planned",
    shortDescription:
      "This programme area supports stronger agricultural value chains, market access, post-harvest loss reduction and processing opportunities. No activities are currently underway.",
    intendedOutcomes: [
      "Strengthen agricultural value chains",
      "Improve market access for farmers",
      "Reduce post-harvest losses",
      "Identify processing opportunities",
    ],
    intendedBeneficiaries: [
      "Smallholder farmers",
      "Agricultural cooperatives",
    ],
    focusAreas: [
      "Agricultural value chains",
      "Market access",
      "Post-harvest loss reduction",
      "Processing opportunities",
    ],
  },
];
