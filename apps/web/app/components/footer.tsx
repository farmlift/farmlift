import Link from "next/link";
import Image from "next/image";

const exploreLinks = [
  ["About", "/about"], ["Programmes", "/programmes"], ["Regions", "/regions"], ["Impact", "/impact"],
] as const;
const connectLinks = [
  ["Get Involved", "/get-involved"], ["Partnerships", "/partnerships"], ["Training", "/training"], ["Resources", "/resources"], ["News", "/news"], ["Products", "/products"], ["Giveaway", "/giveaway"], ["Contact", "/contact"], ["Donate", "/donate"],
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
    <footer className="mt-auto border-t border-white/10 bg-[#143d2b] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-14 sm:px-8 md:grid-cols-[1.4fr_.7fr_1fr] md:gap-16 md:px-12 md:py-16">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#143d2b]">
            <Image src="/farm-lift-logo-lockup.jpg" alt="Farm Lift International" width={4800} height={1800} className="h-12 w-auto max-w-[min(13rem,70vw)] rounded bg-white object-contain p-1" />
          </Link>
          <p className="eyebrow mt-5 text-[#f4d787]">Agriculture Support</p>
          <p className="mt-4 max-w-sm text-[1.05rem] leading-relaxed text-white/80">Farms feed us. We lift them.</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">Farm Lift International is a corporate LLC based in Blaine, Minnesota.</p>
        </div>
        <LinkGroup title="Explore" links={exploreLinks} />
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-1">
            <LinkGroup title="Connect" links={connectLinks} />
            <p className="max-w-sm text-sm leading-relaxed text-white/75">Farm Lift International focuses on small and family farms. East African countries listed on this website are geographic areas of interest.</p>
          </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 text-xs leading-relaxed text-white/60 sm:px-8 md:px-12">
          Farm Lift International LLC · Blaine, Minnesota, United States
        </div>
      </div>
    </footer>
  );
}
