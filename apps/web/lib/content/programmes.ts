export type Programme = {
  slug: string;
  title: string;
  shortDescription: string;
  focusAreas: string[];
  aim: string;
  possibleApproaches: string[];
  intendedParticipants: string;
  availability: string;
};

const focusStatus = "This is an area of focus, not a confirmation that a service is currently operating in a particular location.";

export const programmes: Programme[] = [
  {
    slug: "farmer-empowerment",
    title: "Farmer Empowerment & Training",
    shortDescription: "A focus on practical knowledge, farmer voice, and access to support for small and family farms. Learning priorities should reflect questions farmers raise, including the perspectives of women in agriculture.",
    focusAreas: ["Farmer voice", "Practical learning", "Small and family farms", "Women in agriculture"],
    aim: "Support farmers to identify their priorities, strengthen practical skills, and make informed choices for their farms and livelihoods.",
    possibleApproaches: ["Listening to farmers about local needs", "Practical learning shaped around farm tasks", "Sharing clear, accessible learning materials"],
    intendedParticipants: "Small-scale and family farmers, including women in agriculture.",
    availability: focusStatus,
  },
  {
    slug: "agricultural-education",
    title: "Agricultural Education",
    shortDescription: "A focus on accessible agricultural learning across crops, poultry, livestock, and farm management. Learning materials and demonstrations should use plain language and draw on reviewed guidance where available.",
    focusAreas: ["Crop production", "Poultry and livestock", "Farm management", "Learning resources"],
    aim: "Make practical agricultural knowledge easier to understand and apply in decisions made on a farm.",
    possibleApproaches: ["Topic-based learning materials", "Demonstrations where locally available", "Links to reviewed guidance from specialist institutions"],
    intendedParticipants: "Farmers and people seeking practical agricultural knowledge.",
    availability: focusStatus,
  },
  {
    slug: "agricultural-innovation",
    title: "Agricultural Innovation",
    shortDescription: "A focus on useful tools and technology that respond to real farm constraints. Cost, safety, repair, training, and local availability matter when considering whether an option fits a farm task.",
    focusAreas: ["Appropriate technology", "Farm tools and equipment", "Water and energy use", "Digital access"],
    aim: "Explore whether practical tools or technology can help farmers address a clearly identified need.",
    possibleApproaches: ["Start with the farmer's task and constraints", "Consider cost, repair, training, and local availability", "Review safety and suitability before recommending equipment"],
    intendedParticipants: "Small and family farms and organizations supporting them.",
    availability: focusStatus,
  },
  {
    slug: "sustainable-agriculture",
    title: "Sustainable Agriculture & Climate Resilience",
    shortDescription: "A focus on stewardship of soil, water, crops, livestock, and farm resources under changing conditions. Practices should be considered in light of local conditions and qualified guidance rather than treated as universal recommendations.",
    focusAreas: ["Soil care", "Water management", "Climate risk", "Biodiversity"],
    aim: "Encourage careful, locally appropriate decisions that protect farm resources and support long-term production.",
    possibleApproaches: ["Understand local soil and water conditions", "Compare practices with qualified local guidance", "Track changes over time rather than promise outcomes"],
    intendedParticipants: "Farmers and agricultural groups interested in sustainable farm practices.",
    availability: focusStatus,
  },
  {
    slug: "agricultural-finance",
    title: "Agricultural Finance & Economic Empowerment",
    shortDescription: "A focus on farm planning, financial knowledge, and stronger agricultural livelihoods. Topics include costs, income, seasonal decisions, and risk; Farm Lift is not presented as a lender or financial adviser.",
    focusAreas: ["Farm business planning", "Financial literacy", "Enterprise development", "Risk awareness"],
    aim: "Help farmers and farm enterprises consider costs, income, risks, and growth plans more clearly.",
    possibleApproaches: ["Use simple budgeting and record-keeping tools", "Explain costs and risks in plain language", "Refer people to qualified finance providers where appropriate"],
    intendedParticipants: "Farmers and agricultural enterprises seeking to strengthen planning and decision-making.",
    availability: "Farm Lift is not presented here as a lender or financial adviser. Ask about current activities and referrals before relying on any service.",
  },
  {
    slug: "markets-value-addition",
    title: "Markets & Value Addition",
    shortDescription: "A focus on market readiness, product quality, processing, and value-chain opportunities. Market information, storage, handling, and processing can be considered without promising a buyer or sale.",
    focusAreas: ["Market information", "Product quality", "Storage and handling", "Value addition"],
    aim: "Explore ways farmers can understand buyers' requirements and reduce avoidable losses between harvest and sale.",
    possibleApproaches: ["Learn about quality and handling requirements", "Compare storage and processing options", "Discuss distribution opportunities without promising a buyer or sale"],
    intendedParticipants: "Farmers, producer groups, and organizations exploring market access.",
    availability: "No buyer, purchase agreement, or market outcome is promised by this description. Confirm current opportunities directly with Farm Lift.",
  },
];
