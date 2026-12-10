import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import MorphPortrait from "@/components/MorphPortrait";
import ProjectPreview from "@/components/ProjectPreview";
import { fallbackProjects, getProjects } from "@/lib/api";

const inPublic = (file: string) => existsSync(path.join(process.cwd(), "public", file));
async function SelectedWork() {
  await connection();
  const projects = (await getProjects()) ?? fallbackProjects;
  return <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects.slice(0, 3).map((p, index) => <article key={p.slug} className="project-card flex flex-col gap-3 rounded-xl border border-line bg-panel p-5 transition hover:-translate-y-1 hover:border-cyan sm:p-6"><ProjectPreview project={p} detailsHref={`/portfolio/projects#${p.slug}`} /><p className="font-mono text-[11px] uppercase tracking-wider text-cyan">0{index + 1} / {p.category}</p><h3 className="font-display text-xl font-bold"><Link href={`/portfolio/projects#${p.slug}`} className="transition hover:text-cyan">{p.title}</Link></h3><p className="text-[15px] leading-relaxed text-mist">{p.summary}</p><div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm"><Link href={`/portfolio/projects#${p.slug}`} className="text-cyan hover:underline">View project details -&gt;</Link>{p.url && <a href={p.url} target="_blank" rel="noreferrer" className="text-mist hover:text-cyan">Live website -&gt;</a>}{p.repository && <a href={p.repository} target="_blank" rel="noreferrer" className="text-mist hover:text-cyan">Source code -&gt;</a>}</div></article>)}</div>;
}

export default function Home() {
  return <>
    <section className="relative grid items-center gap-12 overflow-hidden py-16 lg:grid-cols-[1.05fr_.8fr] lg:gap-20 lg:py-24">
      <div className="flex min-w-0 flex-col items-start gap-6"><p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">Stackora Labs | Nairobi</p><h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.03] tracking-tight sm:text-5xl lg:text-7xl">I build practical digital products for businesses.</h1><p className="max-w-lg text-lg leading-relaxed text-mist">I'm Elizabeth Maina, a full-stack developer working with teams to design and build useful websites, online stores, and business systems.</p><div className="flex flex-wrap gap-3.5"><Link href="/contact" className="flex min-h-13 items-center rounded-lg bg-cyan px-6 font-semibold text-night">Contact me</Link><Link href="/portfolio" className="flex min-h-13 items-center rounded-lg border border-violet px-6 font-medium hover:border-cyan">View my work</Link></div></div>
      <div className="relative min-w-0 lg:pt-2"><p className="mb-5 text-center font-display text-3xl font-bold sm:text-4xl">Elizabeth Maina</p><MorphPortrait hasPhoto={inPublic("me.png")} hasRobot={inPublic("me-robot.png")} /></div>
    </section>
    <div className="signal-strip overflow-hidden py-4"><div className="signal-track flex gap-10 font-mono text-[11px] uppercase tracking-[0.22em] text-mist"><span>Websites</span><span className="text-cyan">*</span><span>Online stores</span><span className="text-cyan">*</span><span>Business systems</span><span className="text-cyan">*</span><span>Nairobi</span><span className="text-cyan">*</span><span>Websites</span><span className="text-cyan">*</span><span>Online stores</span><span className="text-cyan">*</span><span>Business systems</span><span className="text-cyan">*</span><span>Nairobi</span></div></div>
    <section className="border-t border-line py-16"><div className="flex items-end justify-between gap-4"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">02 / selected work</p><h2 className="mt-2 font-display text-3xl font-bold">Systems</h2></div><Link href="/portfolio/projects" className="text-sm text-mist hover:text-cyan">View all -&gt;</Link></div><Suspense fallback={<p className="mt-6 text-mist">Loading projects...</p>}><SelectedWork /></Suspense></section>
  </>;
}
