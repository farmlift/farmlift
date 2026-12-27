import { MetadataRoute } from "next";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://farmlift.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/programmes`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/regions`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/careers`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/search`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${baseUrl}/donate`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/support`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/training`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/impact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/partnerships`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/news`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/resources`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/resources/cattle-diseases`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/resources/healthy-soil`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/resources/chicken-health`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/resources/pig-keeping`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/resources/photo-library`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/get-involved`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/programmes/farmer-empowerment`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/programmes/agricultural-education`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/programmes/agricultural-innovation`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/programmes/sustainable-agriculture`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/programmes/agricultural-finance`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/programmes/markets-value-addition`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/regions/kenya`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/regions/uganda`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/regions/tanzania`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/regions/rwanda`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/regions/burundi`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/regions/south-sudan`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/regions/democratic-republic-of-the-congo`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/regions/somalia`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];
}
