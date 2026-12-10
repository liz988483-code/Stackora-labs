"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BackLink() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);
  const parent = segments.length > 1 ? `/${segments[0]}` : "/";
  const destination = pathname === "/about/education"
    ? "/about/why-work-with-me"
    : pathname === "/about/why-work-with-me"
      ? "/"
      : parent;
  const label = destination === "/" ? "Home" : destination === "/portfolio" ? "Portfolio" : "About";

  return (
    <Link href={destination} className="mb-7 inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm text-mist transition hover:bg-panel hover:text-cyan">
      <span aria-hidden="true">&lt;-</span> Back to {label}
    </Link>
  );
}
