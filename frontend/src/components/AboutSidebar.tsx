"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/about/why-work-with-me", label: "Why work with me" },
  { href: "/about/education", label: "Education" },
];

export default function AboutSidebar() {
  const pathname = usePathname();

  return (
    <nav aria-label="About sections" className="w-full shrink-0 border-b border-line pb-5 md:w-48 md:border-b-0 md:border-r md:pb-0 md:pr-6">
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">About</p>
      <div className="flex flex-col gap-1">
      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-10 items-center border-l-2 px-3 text-sm transition ${
              active
                ? "border-cyan bg-panel/60 font-medium text-cyan"
                : "border-transparent text-mist hover:border-line hover:bg-panel/40 hover:text-ink"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
      </div>
    </nav>
  );
}
