import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/app/components/header";
import { Footer } from "@/app/components/footer";

const geistSans = localFont({
  src: "./fonts/Geist-Sans.woff2",
  variable: "--font-geist-sans",
  display: "swap",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/Geist-Mono.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://farmlift.org";
// NOTE: https://farmlift.org is a placeholder until the organisation's domain is confirmed.

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Farm Lift International — Empowering Farmers. Transforming East Africa.",
  description: "Farm Lift International is an international agricultural development NGO focused on empowering farmers and strengthening farming communities across East Africa.",
  openGraph: {
    title: "Farm Lift International — Empowering Farmers. Transforming East Africa.",
    description: "Farm Lift International is an international agricultural development NGO focused on empowering farmers and strengthening farming communities across East Africa.",
    type: "website",
    url: siteUrl,
    siteName: "Farm Lift International",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Farm Lift International — Empowering Farmers. Transforming East Africa.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Farm Lift International — Empowering Farmers. Transforming East Africa.",
    description: "Farm Lift International is an international agricultural development NGO focused on empowering farmers and strengthening farming communities across East Africa.",
    images: ["/opengraph-image"],
  },
};

// JSON-LD structured data for the organisation.
// Honest content only: no address (HQ is proposed only), no telephone,
// no email, no foundingDate, no numberOfEmployees, no taxID, no sameAs
// (no social accounts exist), and no achievement metrics. All of those
// would imply an established organisation that does not yet exist.
export const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Farm Lift International",
  description:
    "Proposed international agricultural development NGO focused on East Africa. Pre-operational.",
  slogan: "Empowering Farmers. Transforming East Africa.",
  areaServed: [
    "Kenya",
    "Uganda",
    "Tanzania",
    "Rwanda",
    "Burundi",
    "South Sudan",
    "Democratic Republic of the Congo",
    "Somalia",
  ],
  url: siteUrl,
};

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col text-textdark bg-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
