/**
 * Shared page metadata helper.
 * All pages use the same Open Graph image (opengraph-image.tsx) and
 * reference the site URL from NEXT_PUBLIC_SITE_URL.
 * Honest content only: no invented metrics, no partner claims.
 */
import type { Metadata } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://farmlift.org";
// NOTE: https://farmlift.org is a placeholder until the organisation's domain is confirmed.

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: siteUrl,
      siteName: "Farm Lift International",
      images: [
        {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
