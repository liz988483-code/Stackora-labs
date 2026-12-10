import Link from "next/link";
import type { Project } from "@/lib/api";

export default function ProjectPreview({ project, detailsHref }: { project: Project; detailsHref?: string }) {
  const repository = project.repository ?? "/portfolio/projects";

  return (
    <div className="relative mb-3 aspect-video overflow-hidden rounded-lg border border-line bg-gradient-to-br from-panel via-night to-panel">
      {project.url ? (
        <>
          <iframe
            src={project.url}
            title={`Live preview of ${project.title}`}
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[145%] w-full border-0 bg-white"
          />
          {detailsHref ? (
            <Link href={detailsHref} aria-label={`View ${project.title} project details`} className="absolute inset-0 z-10" />
          ) : (
            <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} website`} className="absolute inset-0 z-10" />
          )}
          <span className="pointer-events-none absolute bottom-2 left-2 z-20 rounded bg-night/90 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan">Live website preview</span>
        </>
      ) : (
        detailsHref ? (
          <Link href={detailsHref} className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">Project details</span>
            <span className="font-display text-xl font-bold text-ink">{project.title}</span>
            <span className="text-xs text-mist">Open project details -&gt;</span>
          </Link>
        ) : (
          <a href={repository} target="_blank" rel="noreferrer" className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">Source repository</span>
            <span className="font-display text-xl font-bold text-ink">{project.title}</span>
            <span className="text-xs text-mist">Open project on GitHub -&gt;</span>
          </a>
        )
      )}
    </div>
  );
}
