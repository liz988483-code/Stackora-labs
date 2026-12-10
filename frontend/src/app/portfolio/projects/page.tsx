import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import ProjectPreview from "@/components/ProjectPreview";
import { fallbackProjects, getProjects } from "@/lib/api";

async function ProjectGrid() {
  await connection();
  const projects = (await getProjects()) ?? fallbackProjects;

  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <article id={project.slug} key={project.slug} className="project-card scroll-mt-28 flex flex-col gap-3 rounded-xl border border-line bg-panel p-5 sm:p-6">
          <ProjectPreview project={project} />
          <p className="font-mono text-[11px] uppercase tracking-wider text-cyan">{String(index + 1).padStart(2, "0")} / {project.category}</p>
          <h2 className="font-display text-xl font-bold">{project.title}</h2>
          <p className="text-[15px] leading-relaxed text-mist">{project.summary}</p>
          {project.role && <p className="text-sm text-mist">{project.role}</p>}
          {project.stack.length > 0 && <p className="mt-auto pt-2 font-mono text-xs text-mist">{project.stack.join(" / ")}</p>}
          <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm">
            {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="text-cyan hover:underline">Live website -&gt;</a>}
            {project.repository && <a href={project.repository} target="_blank" rel="noreferrer" className="text-mist hover:text-cyan">Source code -&gt;</a>}
          </div>
        </article>
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <section className="py-10 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">Selected work</p>
      <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Systems</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">Web and software projects built by Elizabeth Maina.</p>
      <Suspense fallback={<p className="mt-10 text-mist">Loading projects...</p>}><ProjectGrid /></Suspense>
      <Link href="/contact" className="mt-10 inline-flex rounded-lg bg-cyan px-5 py-3 font-semibold text-night">Discuss a project</Link>
    </section>
  );
}
