"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programmes", label: "Programmes" },
  { href: "/regions", label: "Regions" },
  { href: "/impact", label: "Impact" },
  { href: "/partnerships", label: "Partnerships" },
  { href: "/news", label: "News" },
  { href: "/resources", label: "Resources" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/donate", label: "Donate" },
  { href: "/training", label: "Training" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-border bg-white sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-forest text-white font-bold text-lg">
            FL
          </div>
          <div>
            <div className="text-lg font-bold text-forest tracking-tight">Farm Lift International</div>
            <div className="text-xs font-semibold text-golddark uppercase tracking-wider">Agricultural Development NGO</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "text-forest"
                  : "text-textdark hover:text-forest"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="md:hidden">
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
            className="border border-border rounded-md px-3 py-1.5 text-sm text-textdark hover:text-agri hover:border-agri transition-colors focus:outline-none focus:ring-2 focus:ring-forest"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="md:hidden border-t border-border bg-white">
          <ul className="container mx-auto px-6 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? "text-forest bg-warmcream"
                      : "text-textdark hover:text-forest hover:bg-warmcream"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
