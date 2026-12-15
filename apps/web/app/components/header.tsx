"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const primaryItems = [
  { href: "/about", label: "About" },
  { href: "/programmes", label: "Programmes" },
  { href: "/regions", label: "Regions" },
  { href: "/resources", label: "Resources" },
];

const secondaryItems = [
  { href: "/impact", label: "Impact" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/news", label: "News" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/training", label: "Training" },
  { href: "/contact", label: "Contact" },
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

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-3 sm:px-8 lg:px-12">
        <Link href="/" className="group flex shrink-0 items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">
          <span className="grid h-11 w-11 place-items-center rounded-md bg-forest text-base font-semibold tracking-[-0.08em] text-white transition-colors duration-200 group-hover:bg-agri" aria-hidden="true">FL</span>
          <span className="leading-tight">
            <span className="block text-[1.02rem] font-semibold tracking-[-0.03em] text-forest sm:text-lg">Farm Lift International</span>
            <span className="mt-1 hidden text-[.68rem] font-semibold uppercase tracking-[.12em] text-golddark sm:block">Agriculture Support</span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {primaryItems.map((item) => <NavLink key={item.href} {...item} />)}
          <details className="group relative">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md px-3 text-sm font-medium text-textmuted transition-colors hover:bg-cream/60 hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
              More <span aria-hidden="true" className="text-[.65rem] transition-transform group-open:rotate-180">▼</span>
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-lg border border-border bg-white p-2 shadow-lg">
              {secondaryItems.map((item) => <NavLink key={item.href} {...item} />)}
            </div>
          </details>
          <Link href="/donate" aria-current={pathname === "/donate" ? "page" : undefined} className="ml-2 inline-flex min-h-11 items-center justify-center rounded-md bg-forest px-5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#10552a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2">Donate</Link>
        </nav>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-border bg-white px-4 text-sm font-semibold text-forest transition-colors hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 lg:hidden"
        >{mobileOpen ? "Close" : "Menu"}</button>
      </div>

      {mobileOpen && <nav id="mobile-menu" aria-label="Mobile navigation" className="border-t border-border bg-white lg:hidden">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-1 px-6 py-4 sm:px-8">
          {[...primaryItems, ...secondaryItems, { href: "/donate", label: "Donate" }].map((item) => <li key={item.href}>
            <NavLink {...item} onClick={() => setMobileOpen(false)} />
          </li>)}
        </ul>
      </nav>}
    </header>
  );
}
