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
  process.env.NEXT_PUBLIC_SITE_URL || "https://farmlift.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Farm Lift International — Empowering Farmers. Transforming East Africa.",
  description: "Farm Lift International is an agriculture support organisation based in Blaine, Minnesota, working with small and family farms in the United States and across East Africa.",
  openGraph: {
    title: "Farm Lift International — Empowering Farmers. Transforming East Africa.",
    description: "Farm Lift International is an agriculture support organisation based in Blaine, Minnesota, working with small and family farms in the United States and across East Africa.",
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
    description: "Farm Lift International is an agriculture support organisation based in Blaine, Minnesota, working with small and family farms in the United States and across East Africa.",
    images: ["/opengraph-image"],
  },
};

// Public organisation facts supplied for Farm Lift International.
export const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Farm Lift International",
  legalForm: "Limited Liability Company",
  description: "Agriculture support organisation based in Blaine, Minnesota, working with small and family farms in the United States and across East Africa.",
  slogan: "Empowering Farmers. Transforming East Africa.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Blaine",
    addressRegion: "Minnesota",
    addressCountry: "United States",
  },
  areaServed: ["United States", "East Africa"],
  knowsAbout: ["Food security", "Sustainable farming", "Farm livelihoods"],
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
