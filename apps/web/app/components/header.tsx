"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const navGroups = [
  {
    title: "Our work",
    description: "Learn about Farm Lift and its areas of focus.",
    links: [
      { href: "/about", label: "About Farm Lift" },
      { href: "/programmes", label: "Programmes" },
      { href: "/impact", label: "Impact reporting" },
      { href: "/regions", label: "Regions" },
    ],
  },
  {
    title: "Knowledge",
    description: "Explore resources and updates currently available.",
    links: [
      { href: "/resources", label: "Agricultural resources" },
      { href: "/training", label: "Training" },
      { href: "/news", label: "News" },
    ],
  },
  {
    title: "Connect",
    description: "Find ways to contact or support Farm Lift.",
    links: [
      { href: "/get-involved", label: "Get involved" },
      { href: "/careers", label: "Careers" },
      { href: "/partnerships", label: "Partnerships" },
      { href: "/products", label: "Products" },
      { href: "/support", label: "Support Farm Lift" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

function NavLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  const pathname = usePathname();
  const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  return <Link
    href={href}
    onClick={onClick}
    aria-current={active ? "page" : undefined}
    className={`inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 ${active ? "text-forest bg-cream/70" : "text-textmuted hover:bg-cream/60 hover:text-forest"}`}
  >{label}</Link>;
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background" onKeyDown={(event) => {
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    }}>
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-5 py-3 sm:gap-5">
        <Link href="/" className="group flex shrink-0 items-center gap-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 sm:gap-3">
          <Image src="/farmlift-website/assets/logo.png" alt="Farm Lift International" width={1233} height={361} priority className="h-11 w-auto max-w-[min(12rem,55vw)] object-contain sm:h-12 sm:max-w-[16rem]" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <Link href="/search" aria-current={pathname === "/search" ? "page" : undefined} aria-label="Search Farm Lift website" className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-textmuted transition-colors hover:bg-cream/60 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Search</Link>
          <details className="group relative">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md px-3 text-sm font-medium text-textmuted transition-colors hover:bg-cream/60 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
              Explore <span aria-hidden="true" className="text-[.7rem] transition-transform group-open:rotate-180">⌄</span>
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 grid w-[min(48rem,calc(100vw-3rem))] grid-cols-3 gap-6 rounded-xl border border-border bg-white p-6 shadow-xl">
              {navGroups.map((group) => <section key={group.title} aria-labelledby={`desktop-${group.title.toLowerCase().replaceAll(" ", "-")}`}>
                <h2 id={`desktop-${group.title.toLowerCase().replaceAll(" ", "-")}`} className="text-sm font-semibold text-forest">{group.title}</h2>
                <p className="mt-1 mb-3 text-xs leading-relaxed text-textmuted">{group.description}</p>
                <ul className="space-y-1">
                  {group.links.map((item) => <li key={item.href}><NavLink {...item} /></li>)}
                </ul>
              </section>)}
            </div>
          </details>
          <Link href="/support" aria-current={pathname === "/support" || pathname.startsWith("/donate") ? "page" : undefined} className="ml-2 inline-flex min-h-11 items-center justify-center rounded-md bg-forest px-5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-deep-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Support</Link>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-white px-4 text-sm font-semibold text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 lg:hidden"
        >{mobileOpen ? "Close" : "Menu"}</button>
      </div>

      <nav id="mobile-menu" aria-label="Mobile navigation" hidden={!mobileOpen} className="border-t border-border bg-white lg:hidden">
        <div className="mx-auto grid max-w-[1120px] gap-5 px-5 py-5 sm:grid-cols-2">
          <section aria-labelledby="mobile-search">
            <h2 id="mobile-search" className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-golddark">Search</h2>
            <ul><li><NavLink href="/search" label="Search the website" onClick={() => setMobileOpen(false)} /></li></ul>
          </section>
          {navGroups.map((group) => <section key={group.title} aria-labelledby={`mobile-${group.title.toLowerCase().replaceAll(" ", "-")}`}>
            <h2 id={`mobile-${group.title.toLowerCase().replaceAll(" ", "-")}`} className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-golddark">{group.title}</h2>
            <ul className="grid grid-cols-2 gap-1">
              {group.links.map((item) => <li key={item.href}><NavLink {...item} onClick={() => setMobileOpen(false)} /></li>)}
            </ul>
          </section>)}
          <div className="sm:col-span-2"><Link href="/support" aria-current={pathname === "/support" || pathname.startsWith("/donate") ? "page" : undefined} onClick={() => setMobileOpen(false)} className="inline-flex min-h-11 items-center justify-center rounded-md bg-forest px-5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Support Farm Lift</Link></div>
        </div>
      </nav>
    </header>
  );
}
