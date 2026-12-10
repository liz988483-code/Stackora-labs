"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 mt-3 flex min-h-16 flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl border border-line bg-panel/95 px-4 py-3 shadow-[0_14px_44px_rgba(27,20,16,0.28)] backdrop-blur-xl sm:top-4 sm:mt-4 sm:px-5 sm:py-4">
      <Link href="/" className="group flex min-h-11 items-center gap-3 font-display text-xl font-bold tracking-tight">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" className="text-cyan" aria-hidden="true">
          <path d="M14 3l11 6-11 6L3 9z" className="transition group-hover:fill-cyan/20" />
          <path d="M3 14.5l11 6 11-6" />
          <path d="M3 20l11 6 11-6" opacity="0.5" />
        </svg>
        <span>Stackora Labs</span>
      </Link>
      <button type="button" className="flex min-h-10 items-center rounded-lg border border-line px-3 text-sm text-ink md:hidden" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "Close" : "Menu"}
      </button>
      <nav id="primary-navigation" className={`${menuOpen ? "flex" : "hidden md:flex"} w-full flex-col gap-1 border-t border-line/70 pt-2 text-sm md:w-auto md:flex-row md:items-center md:gap-1.5 md:border-0 md:pt-0 md:text-[15px]`}>
        {links.map((link) => {
          const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={`flex min-h-10 items-center rounded-lg px-3 transition hover:bg-night hover:text-cyan md:min-h-11 md:rounded-xl md:px-4 ${active ? "bg-night text-cyan shadow-sm" : "text-mist"}`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
