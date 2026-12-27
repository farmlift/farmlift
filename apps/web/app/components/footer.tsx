import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

const exploreLinks = [
  ["About", "/about"], ["Programmes", "/programmes"], ["Regions", "/regions"], ["Impact", "/impact"],
] as const;
const connectLinks = [
  ["Get Involved", "/get-involved"], ["Careers", "/careers"], ["Partnerships", "/partnerships"], ["Training", "/training"], ["Resources", "/resources"], ["News", "/news"], ["Products", "/products"], ["Contact", "/contact"], ["Support Farm Lift", "/support"],
] as const;

function LinkGroup({ title, links }: { title: string; links: ReadonlyArray<readonly [string, string]> }) {
  return <div>
    <h2 className="eyebrow mb-4 text-white/65">{title}</h2>
    <ul className="grid grid-cols-2 gap-x-5 gap-y-2 text-sm text-white/75 sm:grid-cols-1">
      {links.map(([label, href]) => <li key={href}><Link href={href} className="inline-flex min-h-8 items-center transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest">{label}</Link></li>)}
    </ul>
  </div>;
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-deep-green text-white">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-12 sm:grid-cols-2 md:grid-cols-[1.25fr_.65fr_1fr_1.1fr] md:gap-12 md:py-14">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#143d2b]">
            <Image src="/farmlift-website/assets/badge.png" alt="Farm Lift International badge" width={338} height={338} className="h-16 w-16 rounded-full object-contain" />
          </Link>
          <p className="eyebrow mt-5 text-gold-light">Agriculture support</p>
          <p className="mt-4 max-w-sm text-[1.05rem] leading-relaxed text-white/80">{siteConfig.motto}</p>
          {/* TODO: confirm the address and phone number in site configuration before launch. */}
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/75">{siteConfig.address}</p>
        </div>
        <LinkGroup title="Explore" links={exploreLinks} />
        <LinkGroup title="Connect" links={connectLinks} />
        <div>
          <h2 className="eyebrow mb-4 text-white/65">Contact</h2>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a className="inline-flex min-h-8 items-center underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light" href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}>{siteConfig.phone}</a></li>
            <li><a className="inline-flex min-h-8 items-center underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light" href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a className="inline-flex min-h-8 items-center break-all underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li><a className="inline-flex min-h-8 items-center underline decoration-white/30 underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light" href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-5 py-5 text-xs leading-relaxed text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <span>{siteConfig.legalNote}</span>
        </div>
      </div>
    </footer>
  );
}
