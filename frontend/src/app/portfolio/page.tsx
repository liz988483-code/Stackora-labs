import Link from "next/link";

const sections = [
  { href: "/portfolio/projects", number: "01", label: "Systems", detail: "Websites, online stores, and business software." },
  { href: "/portfolio/tech-stack", number: "02", label: "Technology", detail: "Tools I use across the product stack." },
];

export default function PortfolioPage() {
  return (
    <div className="py-10 sm:py-14">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">Selected work</p>
      <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Portfolio</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">Browse project work and the technologies I use to build it.</p>
      <div className="mt-10 grid gap-10 md:grid-cols-[220px_1fr]">
        <nav aria-label="Portfolio sections" className="border-b border-line pb-5 md:border-b-0 md:border-r md:pb-0 md:pr-6">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">Explore</p>
          <div className="flex flex-col gap-1">
            {sections.map((section) => (
              <Link key={section.href} href={section.href} className="flex min-h-10 items-center gap-3 border-l-2 border-transparent px-3 text-sm text-ink transition hover:border-cyan hover:bg-panel/60 hover:text-cyan">
                <span className="font-mono text-[10px] text-cyan">{section.number}</span>{section.label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="divide-y divide-line">
          {sections.map((section) => (
            <article key={section.href} className="py-5 first:pt-0 last:pb-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-cyan">{section.number} / {section.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-mist">{section.detail}</p>
              <Link href={section.href} className="mt-3 inline-block text-sm font-medium text-ink hover:text-cyan">View {section.label.toLowerCase()} -&gt;</Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
