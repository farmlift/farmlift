export type Programme = {
  slug: string;
  title: string;
  shortDescription: string;
  focusAreas: string[];
};

export const programmes: Programme[] = [
  { slug: "farmer-empowerment", title: "Farmer Empowerment & Training", shortDescription: "Farm Lift provides farmer support and training to small and family farms, including women in agriculture.", focusAreas: ["Farmer support", "Practical training", "Small and family farms"] },
  { slug: "agricultural-education", title: "Agricultural Education", shortDescription: "Farm Lift provides practical training on sustainable farming, crops, poultry, and livestock.", focusAreas: ["Sustainable farming", "Crops", "Poultry and livestock"] },
  { slug: "agricultural-innovation", title: "Agricultural Innovation", shortDescription: "Farm Lift focuses on appropriate technology and modern agricultural approaches.", focusAreas: ["Appropriate technology", "Modern agricultural approaches"] },
  { slug: "sustainable-agriculture", title: "Sustainable Agriculture & Climate Resilience", shortDescription: "Farm Lift promotes sustainable farming practices, including soil health, water management, and climate resilience.", focusAreas: ["Soil health", "Water management", "Climate resilience"] },
  { slug: "agricultural-finance", title: "Agricultural Finance & Economic Empowerment", shortDescription: "Farm Lift focuses on financial inclusion and enterprise development.", focusAreas: ["Financial inclusion", "Enterprise development"] },
  { slug: "markets-value-addition", title: "Markets & Value Addition", shortDescription: "Farm Lift helps farmers access markets and value-addition opportunities; product sales fund small-farm support.", focusAreas: ["Market access", "Value-addition opportunities", "Product sales supporting small farms"] },
];
